import { COURSE_INDEX } from '#/data/courses.generated'
import { MODEL_QUESTIONS } from '#/features/courses/data/model-questions'
import { OLD_QUESTIONS } from '#/features/courses/data/old-questions'
import { STUDY_RESOURCES } from '#/features/courses/data/study-resources'
import { PROGRAMS } from '#/features/programs/data/programs'
import type { ComponentType } from 'react'
import type { MDXComponents } from 'mdx/types'
import type {
  CourseMeta,
  OldQuestionSet,
  StudyResource,
} from '#/features/courses/types'
import type { Curriculum } from '#/features/programs/types'

type MdxModule = { default: ComponentType<{ components?: MDXComponents }> }

const COURSE_MODULES = import.meta.glob<MdxModule>(
  '../../../content/courses/*.mdx',
)

/** Where a course appears inside a program curriculum. */
export interface CourseOffering {
  programCode: string
  programName: string
  year: number
  part: 1 | 2
  elective: boolean
}

function offeringsInCurriculum(
  curriculum: Curriculum,
  slug: string,
  programCode: string,
  programName: string,
): Array<CourseOffering> {
  const offerings: Array<CourseOffering> = []
  for (const year of curriculum.years) {
    for (const part of year.parts) {
      for (const subject of part.subjects) {
        if (subject.slug === slug) {
          offerings.push({
            programCode,
            programName,
            year: year.year,
            part: part.part,
            elective: false,
          })
        }
      }
    }
  }
  for (const group of curriculum.electiveGroups ?? []) {
    if (group.choices.some((choice) => choice.slug === slug)) {
      offerings.push({
        programCode,
        programName,
        year: 0,
        part: 1,
        elective: true,
      })
    }
  }
  return offerings
}

/** Read-side queries over the course catalogue. */
export class CourseHelper {
  /** All courses, alphabetical by slug. */
  static all(): Array<CourseMeta> {
    return COURSE_INDEX
  }

  /** Finds a course by its URL slug. */
  static bySlug(slug: string): CourseMeta | undefined {
    return COURSE_INDEX.find((course) => course.slug === slug)
  }

  /**
   * Returns a loader for the course's compiled MDX body, suitable for
   * `React.lazy`. Undefined when no syllabus file exists for the slug.
   */
  static mdxLoader(slug: string): (() => Promise<MdxModule>) | undefined {
    return COURSE_MODULES[`../../../content/courses/${slug}.mdx`]
  }

  /**
   * Credits and total marks for the course, taken from the first program
   * curriculum that lists it (values match across programs at IOE).
   */
  static details(slug: string): { credits?: number; marks?: number } {
    for (const program of PROGRAMS) {
      for (const year of program.curriculum?.years ?? []) {
        for (const part of year.parts) {
          for (const subject of part.subjects) {
            if (subject.slug === slug) {
              return { credits: subject.credits, marks: subject.marks }
            }
          }
        }
      }
    }
    return {}
  }

  /** Placements of the course across program curricula. */
  static offerings(slug: string): Array<CourseOffering> {
    const offerings: Array<CourseOffering> = []
    for (const program of PROGRAMS) {
      if (!program.curriculum) continue
      offerings.push(
        ...offeringsInCurriculum(
          program.curriculum,
          slug,
          program.code,
          program.name,
        ),
      )
    }
    return offerings
  }

  /**
   * Other courses in the same semester (or elective group) of the first
   * program that offers this one.
   */
  static sameSemester(slug: string): Array<CourseMeta> {
    for (const { curriculum } of PROGRAMS) {
      const groups = [
        ...(curriculum?.years ?? []).flatMap((year) =>
          year.parts.map((part) => part.subjects.map((s) => s.slug)),
        ),
        ...(curriculum?.electiveGroups ?? []).map((group) =>
          group.choices.map((choice) => choice.slug),
        ),
      ]
      const group = groups.find((slugs) => slugs.includes(slug))
      if (group) {
        return COURSE_INDEX.filter(
          (course) => course.slug !== slug && group.includes(course.slug),
        )
      }
    }
    return []
  }

  /**
   * Whether the course has an offering matching every given filter: program
   * code and/or curriculum year. Omitted filters match anything.
   */
  static offeredWhere(
    slug: string,
    filter: { program?: string; year?: number },
  ): boolean {
    return CourseHelper.offerings(slug).some(
      (offering) =>
        (filter.program == null || offering.programCode === filter.program) &&
        (filter.year == null ||
          (!offering.elective && offering.year === filter.year)),
    )
  }

  /** Past board-exam question collections for the course, newest curriculum first. */
  static oldQuestions(slug: string): Array<OldQuestionSet> {
    return OLD_QUESTIONS[slug] ?? []
  }

  /** Links to IOE's official model questions for the course. */
  static modelQuestions(slug: string): Array<string> {
    return MODEL_QUESTIONS[slug] ?? []
  }

  /** Openly licensed courses and textbooks for the subject. */
  static studyResources(slug: string): Array<StudyResource> {
    return STUDY_RESOURCES[slug] ?? []
  }

  /** Overall exam-year span covered by a course's question collections. */
  static oldQuestionYears(
    slug: string,
  ): { from: number; to: number } | undefined {
    const spans = CourseHelper.oldQuestions(slug).flatMap((set) =>
      set.years ? [set.years] : [],
    )
    if (spans.length === 0) return undefined
    return {
      from: Math.min(...spans.map((span) => span.from)),
      to: Math.max(...spans.map((span) => span.to)),
    }
  }
}
