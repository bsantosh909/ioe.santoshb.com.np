import type { StudyResource } from '#/features/courses/types'

/**
 * Free, openly licensed courses and textbooks per course slug. Only works whose
 * own site states a Creative Commons licence are listed (checked 2026-12-28);
 * they cover the subject, not the IOE syllabus unit by unit.
 */
export const STUDY_RESOURCES: Record<string, Array<StudyResource>> = {
  'advanced-electronics': [
    {
      title:
        'Operational Amplifiers and Linear Integrated Circuits - Theory and Application',
      by: 'Fiore, LibreTexts',
      licence: 'CC BY-NC-SA',
      url: 'https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/Operational_Amplifiers_and_Linear_Integrated_Circuits_-_Theory_and_Application_(Fiore)',
    },
  ],
  aerodynamics: [
    {
      title: 'Introduction to Aerodynamics',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/101105059',
    },
    {
      title: 'Aerodynamics and Aircraft Performance',
      by: 'James Marchman, Virginia Tech',
      licence: 'CC BY',
      url: 'https://pressbooks.lib.vt.edu/aerodynamics/',
    },
    {
      title: 'Introduction to Aerospace Flight Vehicles',
      by: 'J. Gordon Leishman',
      licence: 'CC BY-NC-ND',
      url: 'https://eaglepubs.erau.edu/introductiontoaerospaceflightvehicles/',
    },
    {
      title: 'Aerodynamics',
      by: 'MIT OpenCourseWare',
      licence: 'CC BY-NC-SA',
      url: 'https://ocw.mit.edu/courses/16-100-aerodynamics-fall-2005/',
    },
  ],
  'applied-mechanics': [
    {
      title: 'Engineering Mechanics',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/112106286',
    },
    {
      title: 'Mechanics Map',
      by: 'Moore et al., LibreTexts',
      licence: 'CC BY-SA',
      url: 'https://eng.libretexts.org/Bookshelves/Mechanical_Engineering/Mechanics_Map_(Moore_et_al.)',
    },
  ],
  'applied-thermodynamics-and-heat-transfer': [
    {
      title: 'Applied Thermodynamics',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/112103307',
    },
    {
      title: 'Introduction to Heat Transfer',
      by: 'MIT OpenCourseWare',
      licence: 'CC BY-NC-SA',
      url: 'https://ocw.mit.edu/courses/2-051-introduction-to-heat-transfer-fall-2015/',
    },
  ],
  'artificial-intelligence': [
    {
      title: 'Artificial Intelligence',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/106105077',
    },
    {
      title: 'Artificial Intelligence: Foundations of Computational Agents',
      by: 'Poole & Mackworth',
      licence: 'CC BY-NC-ND',
      url: 'https://artint.info/3e/html/ArtInt3e.html',
    },
    {
      title: 'Artificial Intelligence',
      by: 'MIT OpenCourseWare',
      licence: 'CC BY-NC-SA',
      url: 'https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/',
    },
  ],
  'automotive-technology': [
    {
      title: 'Fundamentals of Automotive Systems',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/107106088',
    },
    {
      title: 'Internal Combustion Engines',
      by: 'MIT OpenCourseWare',
      licence: 'CC BY-NC-SA',
      url: 'https://ocw.mit.edu/courses/2-61-internal-combustion-engines-spring-2017/',
    },
  ],
  'building-science-i': [
    {
      title: 'Principles and Applications of Building Science',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/105107156',
    },
    {
      title: 'Environmental Technologies in Buildings',
      by: 'MIT OpenCourseWare',
      licence: 'CC BY-NC-SA',
      url: 'https://ocw.mit.edu/courses/4-401-environmental-technologies-in-buildings-fall-2018/',
    },
  ],
  'building-science-ii': [
    {
      title: 'Energy Efficiency, Acoustics and Daylighting in Building',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/105102175',
    },
    {
      title: 'Architectural Acoustics',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/124105004',
    },
    {
      title: 'Daylighting',
      by: 'MIT OpenCourseWare',
      licence: 'CC BY-NC-SA',
      url: 'https://ocw.mit.edu/courses/4-430-daylighting-spring-2012/',
    },
  ],
  'computer-graphics-and-visualization': [
    {
      title: 'Computer Graphics',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/106106090',
    },
    {
      title: 'Introduction to Computer Graphics',
      by: 'David Eck',
      licence: 'CC BY-NC-SA',
      url: 'https://math.hws.edu/graphicsbook/',
    },
    {
      title: 'Computer Graphics',
      by: 'MIT OpenCourseWare',
      licence: 'CC BY-NC-SA',
      url: 'https://ocw.mit.edu/courses/6-837-computer-graphics-fall-2012/',
    },
  ],
  'computer-network': [
    {
      title: 'Computer Networks And Internet Protocol',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/106105183',
    },
    {
      title: 'Computer Networks: A Systems Approach',
      by: 'Peterson & Davie',
      licence: 'CC BY',
      url: 'https://book.systemsapproach.org/',
    },
    {
      title: 'An Introduction to Computer Networks',
      by: 'Peter Dordal',
      licence: 'CC BY-NC-ND',
      url: 'https://intronetworks.cs.luc.edu/',
    },
  ],
  'control-system': [
    {
      title: 'Control systems',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/107106081',
    },
    {
      title: 'Introduction to Control Systems',
      by: 'Iqbal, LibreTexts',
      licence: 'CC BY-NC-SA',
      url: 'https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Introduction_to_Control_Systems_(Iqbal)',
    },
    {
      title: 'Analysis and Design of Feedback Control Systems',
      by: 'MIT OpenCourseWare',
      licence: 'CC BY-NC-SA',
      url: 'https://ocw.mit.edu/courses/2-14-analysis-and-design-of-feedback-control-systems-spring-2014/',
    },
  ],
  'data-mining': [
    {
      title: 'Data Mining',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/106105174',
    },
    {
      title: 'Data Mining',
      by: 'MIT OpenCourseWare',
      licence: 'CC BY-NC-SA',
      url: 'https://ocw.mit.edu/courses/15-062-data-mining-spring-2003/',
    },
  ],
  'database-management-system': [
    {
      title: 'Data Base Management System',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/106105175',
    },
    {
      title: 'Database Design 2e',
      by: 'Watt, LibreTexts',
      licence: 'CC BY',
      url: 'https://eng.libretexts.org/Bookshelves/Computer_Science/Databases_and_Data_Structures/Database_Design_2e_(Watt)',
    },
    {
      title: 'Database Systems',
      by: 'MIT OpenCourseWare',
      licence: 'CC BY-NC-SA',
      url: 'https://ocw.mit.edu/courses/6-830-database-systems-fall-2010/',
    },
  ],
  'design-of-steel-structures': [
    {
      title: 'Design of Steel Structures',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/105105162',
    },
  ],
  'electric-circuit-i': [
    {
      title: 'Basic Electrical Circuits',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/108106172',
    },
    {
      title: 'DC Electrical Circuit Analysis - A Practical Approach',
      by: 'Fiore, LibreTexts',
      licence: 'CC BY-NC-SA',
      url: 'https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/DC_Electrical_Circuit_Analysis_-_A_Practical_Approach_(Fiore)',
    },
  ],
  'engineering-geology-ii': [
    {
      title: 'Engineering Geology',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/105105106',
    },
  ],
  'engineering-mathematics-i': [
    {
      title: 'Engineering Mathematics - I',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/111105121',
    },
    {
      title: 'Calculus Volume 1',
      by: 'OpenStax',
      licence: 'CC BY-NC-SA',
      url: 'https://openstax.org/details/books/calculus-volume-1',
    },
    {
      title: 'Single Variable Calculus',
      by: 'MIT OpenCourseWare',
      licence: 'CC BY-NC-SA',
      url: 'https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/',
    },
  ],
  'engineering-mathematics-ii': [
    {
      title: 'Engineering Mathematics II',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/111105134',
    },
    {
      title: 'Calculus Volume 3',
      by: 'OpenStax',
      licence: 'CC BY-NC-SA',
      url: 'https://openstax.org/details/books/calculus-volume-3',
    },
    {
      title: 'Multivariable Calculus',
      by: 'MIT OpenCourseWare',
      licence: 'CC BY-NC-SA',
      url: 'https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/',
    },
    {
      title: 'Notes on Diffy Qs: Differential Equations for Engineers',
      by: 'Jiří Lebl',
      licence: 'CC BY-SA',
      url: 'https://www.jirka.org/diffyqs/',
    },
  ],
  'engineering-mathematics-iii': [
    {
      title: 'Mathematics III',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/122107037',
    },
    {
      title: 'Linear Algebra',
      by: 'MIT OpenCourseWare',
      licence: 'CC BY-NC-SA',
      url: 'https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/',
    },
  ],
  'engineering-mechanics-i': [
    {
      title: 'Engineering Mechanics',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/112106286',
    },
    {
      title: 'Engineering Statics: Open and Interactive',
      by: 'Baker & Haynes, LibreTexts',
      licence: 'CC BY-NC-SA',
      url: 'https://eng.libretexts.org/Bookshelves/Mechanical_Engineering/Engineering_Statics%3A_Open_and_Interactive_(Baker_and_Haynes)',
    },
  ],
  'engineering-mechanics-ii': [
    {
      title: 'Engineering Mechanics - Statics and Dynamics',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/112106180',
    },
    {
      title: 'Mechanics Map',
      by: 'Moore et al., LibreTexts',
      licence: 'CC BY-SA',
      url: 'https://eng.libretexts.org/Bookshelves/Mechanical_Engineering/Mechanics_Map_(Moore_et_al.)',
    },
    {
      title: 'Engineering Dynamics',
      by: 'MIT OpenCourseWare',
      licence: 'CC BY-NC-SA',
      url: 'https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/',
    },
  ],
  'engineering-thermodynamics-i': [
    {
      title: 'Basic Thermodynamics',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/112105123',
    },
    {
      title: 'Introduction to Engineering Thermodynamics',
      by: 'Yan, LibreTexts',
      licence: 'CC BY-NC-SA',
      url: 'https://eng.libretexts.org/Bookshelves/Mechanical_Engineering/Introduction_to_Engineering_Thermodynamics_(Yan)',
    },
  ],
  'engineering-thermodynamics-ii': [
    {
      title: 'Applied Thermodynamics',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/112103307',
    },
    {
      title: 'Introduction to Engineering Thermodynamics',
      by: 'Yan, LibreTexts',
      licence: 'CC BY-NC-SA',
      url: 'https://eng.libretexts.org/Bookshelves/Mechanical_Engineering/Introduction_to_Engineering_Thermodynamics_(Yan)',
    },
  ],
  hydraulics: [
    {
      title: 'Hydraulic Engineering',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/105105203',
    },
    {
      title: 'Hydraulics',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/105103096',
    },
  ],
  'instrumentation-and-sensors': [
    {
      title: 'Sensors and Actuators',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/108108147',
    },
    {
      title: 'Industrial Instrumentation',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/108105064',
    },
    {
      title: 'Lessons in Industrial Instrumentation',
      by: 'Tony Kuphaldt',
      licence: 'CC BY',
      url: 'https://ibiblio.org/kuphaldt/socratic/sinst/',
    },
  ],
  'instrumentation-i': [
    {
      title: 'Industrial Instrumentation',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/108105064',
    },
    {
      title: 'Lessons in Industrial Instrumentation',
      by: 'Tony Kuphaldt',
      licence: 'CC BY',
      url: 'https://ibiblio.org/kuphaldt/socratic/sinst/',
    },
  ],
  'manufacturing-and-production-processes': [
    {
      title: 'Manufacturing Processes I',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/112107145',
    },
    {
      title: 'Manufacturing Processes II',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/112105126',
    },
  ],
  'mass-transfer-i': [
    {
      title: 'Mass Transfer Operations - I',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/103103145',
    },
    {
      title: 'Chemical Engineering Separations: A Handbook for Students',
      by: 'Lamm & Jarboe, LibreTexts',
      licence: 'CC BY-NC',
      url: 'https://eng.libretexts.org/Bookshelves/Chemical_Engineering/Chemical_Engineering_Separations%3A_A_Handbook_for_Students_(Lamm_and_Jarboe)',
    },
  ],
  'material-science': [
    {
      title: 'Introduction to materials science and engineering',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/113102080',
    },
    {
      title: 'Fundamentals of Materials Science',
      by: 'MIT OpenCourseWare',
      licence: 'CC BY-NC-SA',
      url: 'https://ocw.mit.edu/courses/3-012-fundamentals-of-materials-science-fall-2005/',
    },
  ],
  microprocessors: [
    {
      title: 'Microprocessors And Microcontrollers',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/108105102',
    },
    {
      title: 'Microprocessor',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/108107029',
    },
  ],
  'physical-geodesy': [
    {
      title: 'Physical Geodesy',
      by: 'Martin Vermeer, Aalto University',
      licence: 'CC BY',
      url: 'https://users.aalto.fi/~mvermeer/fys-en.pdf',
    },
  ],
  'sanitary-engineering': [
    {
      title: 'Wastewater Treatment and Recycling',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/105105178',
    },
    {
      title: 'Wastewater management',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/105105048',
    },
  ],
  'simulation-and-modeling': [
    {
      title: 'Modeling and Simulation of Discrete Event Systems',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/112107220',
    },
    {
      title: 'Simulation Modeling and Arena',
      by: 'Manuel Rossetti',
      licence: 'CC BY-NC-ND',
      url: 'https://rossetti.github.io/RossettiArenaBook/',
    },
  ],
  'telecommunication-and-computer-networks': [
    {
      title: 'Computer Networks And Internet Protocol',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/106105183',
    },
    {
      title: 'Computer Networks: A Systems Approach',
      by: 'Peterson & Davie',
      licence: 'CC BY',
      url: 'https://book.systemsapproach.org/',
    },
  ],
  'transportation-engineering-ii': [
    {
      title: 'Transportation Engineering II',
      by: 'NPTEL video lectures',
      licence: 'CC BY-NC-SA',
      url: 'https://nptel.ac.in/courses/105107123',
    },
    {
      title: 'Fundamentals of Transportation',
      by: 'Wikibooks',
      licence: 'CC BY-SA',
      url: 'https://en.wikibooks.org/wiki/Fundamentals_of_Transportation',
    },
  ],
}
