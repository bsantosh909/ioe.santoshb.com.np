import { ExternalButtonLink } from '#/components/ui/ExternalButtonLink'
import { m } from '#/paraglide/messages.js'

/** Links to IOE's official model questions for a course. */
export function ModelQuestionsCard({ urls }: { urls: Array<string> }) {
  return (
    <div className="flex flex-col gap-4 rounded-3xl bg-pastel-mint p-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h3 className="text-lg font-semibold text-pastel-mint-ink">
          {m.modelq_title()}
        </h3>
        <p className="mt-1 text-sm text-pastel-mint-ink">{m.modelq_desc()}</p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-2">
        {urls.map((url, index) => (
          <ExternalButtonLink key={url} href={url} variant="accent">
            {urls.length > 1
              ? m.modelq_open_set({ set: index + 1 })
              : m.oldq_open()}
          </ExternalButtonLink>
        ))}
      </div>
    </div>
  )
}
