// Content for the two professional-service pages: construction management and
// development services. Fee figures are typical Los Angeles market ranges, not
// quotes. Company facts (license, dates, address) match /licenses-insurance.

export interface ProService {
  slug: string;
  name: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  heroImage: string;
  heroAlt: string;
  heroSubline: string;
  answer: string[];
  scopeHeading: string;
  scope: { title: string; text: string }[];
  clientsHeading: string;
  clients: { title: string; text: string }[];
  /** Fee section is optional. New pages carry no prices unless the client approves figures. */
  feesHeading?: string;
  feesIntro?: string;
  fees?: { item: string; range: string; basis: string }[];
  feesNotes?: string[];
  /** Slugs from src/data/projects.json shown as a photo strip. */
  projects?: string[];
  processHeading: string;
  process: { title: string; text: string }[];
  localHeading: string;
  local: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
  related: { label: string; href: string }[];
  closingHeadline: string;
  closingText: string;
}

export const constructionManagement: ProService = {
  slug: 'construction-management-los-angeles',
  name: 'Construction Management',
  h1: 'Construction Management in Los Angeles, CA',
  metaTitle: 'Construction Management Los Angeles | Red Stag Construction',
  metaDescription:
    'Construction management in Los Angeles from a licensed general contractor. Budgets, bids, permits, schedule and site supervision. Typical fees 5% to 15%. CSLB #964664.',
  heroImage: '/images/services/general.jpg',
  heroAlt: 'Residential construction site managed by Red Stag Construction in Los Angeles',
  heroSubline:
    'One licensed builder running your budget, bids, permits, schedule and job site from the first estimate to the final inspection.',
  answer: [
    'Construction management means we run the project for you. We price the drawings, bid the trades, pull the permits, build the schedule, supervise the site every working day and approve every invoice before you pay it. You keep the decisions. We carry the coordination.',
    'In Los Angeles a construction manager usually charges 5% to 10% of construction cost on larger projects and 10% to 15% on smaller residential jobs, with preconstruction billed hourly or as a fixed fee. Red Stag has held California contractor license #964664 since 2011, so the same company that manages your project is licensed to build it.',
  ],
  scopeHeading: 'What we manage',
  scope: [
    {
      title: 'Preconstruction budget',
      text: 'A line by line estimate from your drawings before they are finished, so the design gets corrected on paper instead of in the field. We flag the items that move a Los Angeles budget most: foundations, shoring, utility upgrades and long lead finishes.',
    },
    {
      title: 'Bidding and trade contracts',
      text: 'We write the scope for each trade, collect at least three comparable bids where the market allows, level them so you can see what each one leaves out, and write subcontracts that tie payment to finished work.',
    },
    {
      title: 'Permits and inspections',
      text: 'Plan check submittals, corrections, clearances and inspection scheduling with the Los Angeles Department of Building and Safety or your city building department, including deputy inspections for concrete, welding and structural work.',
    },
    {
      title: 'Schedule',
      text: 'A critical path schedule built around real lead times for windows, cabinets, stone, steel and electrical gear, updated every week and shared with you, your architect and every trade on site.',
    },
    {
      title: 'Daily site supervision',
      text: 'A superintendent on site who checks layout before concrete is poured, framing before it is covered, and waterproofing before tile goes on. Photos and a written report go out every week.',
    },
    {
      title: 'Cost control and payments',
      text: 'Every change is priced and approved in writing before the work starts. Each payment request is checked against work in place, and we collect lien releases from subcontractors and suppliers with every payment.',
    },
  ],
  clientsHeading: 'Who hires a construction manager',
  clients: [
    {
      title: 'Homeowners with an architect already on board',
      text: 'You have drawings, or you are close. You want a builder at the table now to keep the design inside the budget, then one accountable company to run the job.',
    },
    {
      title: 'Investors and small developers',
      text: 'You are building a duplex, a small lot project, several ADUs or a spec home and you need reliable numbers, lender draw paperwork and a schedule you can underwrite.',
    },
    {
      title: 'Owners who live out of the area',
      text: 'You cannot walk the site every week. We act as your eyes on the job, with photo reports, a shared budget and a single phone number.',
    },
    {
      title: 'Owners of a project that has stalled',
      text: 'The first contractor left, the permit expired or the budget is gone. We audit what was built, what was paid for and what it takes to finish, then take over.',
    },
  ],
  feesHeading: 'Typical construction management fees in Los Angeles',
  feesIntro:
    'These are common market ranges for the Los Angeles area. Your fee depends on project size, how complete the drawings are, site difficulty and how much risk we carry. The exact figure is written into your proposal before you sign anything.',
  fees: [
    {
      item: 'Preconstruction services',
      range: '$150 to $250 per hour, or a fixed fee from about $5,000',
      basis: 'Estimating, constructability review, bid packages and schedule before permits are issued. Often credited toward the construction fee.',
    },
    {
      item: 'Construction management fee, projects above about $2 million',
      range: '5% to 10% of construction cost',
      basis: 'We manage and coordinate. Trade contracts can be held by you or by us.',
    },
    {
      item: 'Construction management fee, projects under about $2 million',
      range: '10% to 15% of construction cost',
      basis: 'Smaller jobs need the same supervision, permits and paperwork, so the percentage is higher.',
    },
    {
      item: 'Cost plus with a guaranteed maximum price',
      range: 'Cost of the work plus a 10% to 20% fee',
      basis: 'We hold the trade contracts and guarantee a ceiling. Savings below the ceiling are returned or shared as the contract states.',
    },
    {
      item: 'Site supervision and general conditions',
      range: 'Commonly 6% to 12% of construction cost',
      basis: 'Superintendent, temporary power and toilets, fencing, dumpsters, site protection. Billed at cost and shown as its own line.',
    },
  ],
  feesNotes: [
    'A percentage fee is calculated on the cost of the work, not on land, design fees or permit fees.',
    'Carry a contingency of 5% to 10% on new construction and 10% to 15% on remodels and hillside sites, where hidden conditions are common.',
    'Ask any construction manager who holds the subcontracts. If they do, they should carry the license, insurance and workers compensation for the job. We do.',
  ],
  processHeading: 'How a managed project runs',
  process: [
    {
      title: 'Site walk and document review',
      text: 'We walk the property, read the drawings, soils report and survey, and tell you what we see as the main cost and schedule risks.',
    },
    {
      title: 'Budget and schedule',
      text: 'You get a written estimate broken down by trade and a first schedule. If the number is over your target we list specific changes that bring it back.',
    },
    {
      title: 'Permits and bidding',
      text: 'While the plans are in plan check we bid the trades, so contracts are ready to sign when the permit is issued.',
    },
    {
      title: 'Construction',
      text: 'Daily supervision, a weekly owner meeting, a weekly report with photos, and a budget update every month showing committed cost, paid to date and forecast to finish.',
    },
    {
      title: 'Closeout',
      text: 'Final inspections, Certificate of Occupancy where one is required, punch list, warranties, manuals, as built drawings and final lien releases handed over in one package.',
    },
  ],
  localHeading: 'What makes Los Angeles projects harder to manage',
  local: [
    {
      title: 'Hillside rules',
      text: 'The City of Los Angeles Baseline Hillside Ordinance limits grading and floor area on hillside lots, and large earth export requires a haul route approval. Both affect schedule months before a shovel hits the ground.',
    },
    {
      title: 'Utility lead times',
      text: 'A new or upgraded electrical service from the Los Angeles Department of Water and Power can take many months. We apply early so power is not the last thing holding up your final inspection.',
    },
    {
      title: 'Energy and stormwater requirements',
      text: 'California Title 24 energy rules shape window, insulation and mechanical choices. The city Low Impact Development ordinance requires many projects to capture stormwater on site, which adds planters, drywells or tanks to the site work.',
    },
    {
      title: 'Lien law',
      text: 'California gives subcontractors and suppliers mechanics lien rights against your property. Collecting the statutory conditional and unconditional releases with each payment is how you stay protected, and it is part of every payment cycle we run.',
    },
  ],
  faqs: [
    {
      question: 'What is the difference between a construction manager and a general contractor?',
      answer:
        'A general contractor usually gives one fixed price and keeps the trade pricing private. A construction manager works for a stated fee, shows you every bid and invoice, and gets involved during design. Red Stag is licensed as a general contractor and can work either way.',
    },
    {
      question: 'How much does construction management cost in Los Angeles?',
      answer:
        'Typical fees run 5% to 10% of construction cost on projects above about $2 million and 10% to 15% on smaller residential work. Preconstruction is commonly billed at $150 to $250 per hour or as a fixed fee.',
    },
    {
      question: 'When should I bring in a construction manager?',
      answer:
        'During schematic design, before the drawings are submitted for permit. That is when a cost estimate can still change the design cheaply. We also take over projects that are already under way.',
    },
    {
      question: 'Do I still need an architect?',
      answer:
        'Yes for most new homes, additions and structural remodels. We work with the architect and engineer you already have, or we can run the project as design-build under one contract.',
    },
    {
      question: 'Does a construction manager need a contractor license in California?',
      answer:
        'A company that contracts to build, or that holds the subcontracts, needs a California contractor license. Red Stag holds CSLB license #964664 with B General Building, C-6 and C-36 classifications, active since 2011.',
    },
    {
      question: 'Can you manage a project for my lender?',
      answer:
        'Yes. We prepare the schedule of values, monthly draw requests, progress photos and lien releases that construction lenders and their inspectors ask for.',
    },
  ],
  related: [
    { label: 'Development Services', href: '/real-estate-development-los-angeles' },
    { label: 'General Contracting', href: '/general-contractor-los-angeles' },
    { label: 'Luxury Home Building', href: '/luxury-home-builder-los-angeles' },
    { label: 'Custom Home Building', href: '/custom-home-builder-los-angeles' },
    { label: 'Major Renovations', href: '/luxury-home-remodeling-los-angeles' },
    { label: 'Licenses and Insurance', href: '/licenses-insurance' },
  ],
  projects: ['western', 'sunset-plaza-drive', 'brooklawn-drive'],
  closingHeadline: 'Send us your drawings',
  closingText:
    'Tell us the address, what you are building and where the plans stand. We will review them and come back with the questions a builder should be asking at this stage.',
};

export const developmentServices: ProService = {
  slug: 'real-estate-development-los-angeles',
  name: 'Development Services',
  h1: 'Real Estate Development Services in Los Angeles, CA',
  metaTitle: 'Real Estate Development Services Los Angeles | Red Stag',
  metaDescription:
    'Development services in Los Angeles: feasibility, entitlements, design team, budget and construction for custom homes, ADUs, SB 9 and small lot projects. CSLB #964664.',
  heroImage: '/images/services/custom.jpg',
  heroAlt: 'Ground up residential development in Los Angeles built by Red Stag Construction',
  heroSubline:
    'From an empty or underused lot to a finished, permitted building: feasibility, entitlements, design team, budget and construction under one licensed builder.',
  answer: [
    'Development services cover everything between owning a property and holding the keys to a finished building. We test what the lot allows, put real construction numbers on it, assemble the architect and engineers, carry the project through planning and plan check, and then build it.',
    'In Los Angeles a development manager typically charges 3% to 5% of total project cost, separate from the construction contract. Soft costs such as design, engineering, permits and fees usually add 20% to 30% on top of construction cost. Red Stag has been a licensed California general contractor since 2011, license #964664, so the budget in your feasibility study comes from the company that will be held to it.',
  ],
  scopeHeading: 'What development services include',
  scope: [
    {
      title: 'Feasibility study',
      text: 'Zoning, height, setbacks, floor area, parking, hillside or coastal overlays and utility capacity, turned into a clear answer: what can be built here, roughly what it costs and how long it takes.',
    },
    {
      title: 'Due diligence before you buy',
      text: 'During escrow we review the survey, title exceptions, soils conditions, slope, methane zone status and existing permits, so surprises show up before your deposit goes hard.',
    },
    {
      title: 'Design team',
      text: 'We bring in and coordinate the architect, structural and civil engineers, soils engineer, surveyor and energy consultant, with one schedule and one budget they all design to.',
    },
    {
      title: 'Entitlements and permits',
      text: 'Applications, hearings where they are required, plan check corrections and agency clearances with Los Angeles City Planning and the Department of Building and Safety, or your local city.',
    },
    {
      title: 'Budget and lender package',
      text: 'A development budget covering land, soft costs, construction, financing and contingency, with the schedule of values and cash flow a construction lender needs.',
    },
    {
      title: 'Construction and closeout',
      text: 'We build the project as the general contractor, or manage it for a stated fee, through final inspection, Certificate of Occupancy and handover.',
    },
  ],
  clientsHeading: 'Who uses development services',
  clients: [
    {
      title: 'Property owners with more land than house',
      text: 'A large lot, a teardown or a property that qualifies for a lot split. You want to know if adding units or rebuilding makes financial sense before you spend on drawings.',
    },
    {
      title: 'Investors and family offices',
      text: 'You have the capital and want a local builder to find the constraints, set the budget and deliver the building while you stay out of the daily detail.',
    },
    {
      title: 'Buyers in escrow',
      text: 'You have a short contingency period and need a builder to tell you what the lot will really support and what the site work will cost.',
    },
    {
      title: 'Architects and brokers',
      text: 'You need construction pricing and constructability input for a client early, before the design is fixed or the offer is written.',
    },
  ],
  feesHeading: 'Typical development costs and fees in Los Angeles',
  feesIntro:
    'These are common market ranges for the Los Angeles area, shown so you can sketch a budget. Real numbers depend on the lot, the product and the approvals required. Your proposal states our fee in writing before any work begins.',
  fees: [
    {
      item: 'Feasibility study',
      range: '$3,500 to $15,000 fixed fee',
      basis: 'Depends on lot complexity and the number of options studied. Often credited if we go on to build.',
    },
    {
      item: 'Development management fee',
      range: '3% to 5% of total project cost',
      basis: 'Covers managing the design team, entitlements, budget and reporting. Separate from the construction contract.',
    },
    {
      item: 'Soft costs',
      range: '20% to 30% of construction cost',
      basis: 'Architecture, engineering, soils, survey, permits, school and utility fees, insurance and financing costs.',
    },
    {
      item: 'Ground up custom home construction',
      range: '$450 to $850+ per square foot',
      basis: 'Our 2026 Los Angeles benchmark. Hillside foundations, basements and high end finishes push past the top of the range.',
    },
    {
      item: 'ADU construction',
      range: '$185,000 to $425,000+',
      basis: 'Our 2026 Los Angeles benchmark for garage conversions through detached new units.',
    },
    {
      item: 'Project contingency',
      range: '5% to 10% of construction cost',
      basis: 'Raise it to 10% to 15% for hillside lots, older structures and sites with unknown soils.',
    },
  ],
  feesNotes: [
    'Total project cost means land, soft costs, construction, financing and contingency added together.',
    'Entitlement time is a cost. Every month in planning carries loan interest, taxes and insurance, so it belongs in the budget from day one.',
    'These figures are for budgeting. They are not financial or investment advice, and returns on any project depend on the market when you sell or lease.',
  ],
  processHeading: 'From lot to finished building',
  process: [
    {
      title: 'Feasibility',
      text: 'We study the zoning and the site and give you a written summary with a buildable program, a rough cost range and a timeline.',
    },
    {
      title: 'Concept and budget',
      text: 'The architect produces a concept. We price it by trade. You decide whether to proceed with numbers in front of you.',
    },
    {
      title: 'Entitlements and design',
      text: 'Planning approvals where they are required, then full construction drawings and engineering, priced again at each milestone so the budget holds.',
    },
    {
      title: 'Permits and financing',
      text: 'Plan check, agency clearances and trade bidding run in parallel. Your lender receives the budget, schedule and contract it needs to close the loan.',
    },
    {
      title: 'Construction',
      text: 'We build with daily supervision, weekly reports and monthly cost updates through final inspection and Certificate of Occupancy.',
    },
  ],
  localHeading: 'Los Angeles rules that shape what you can build',
  local: [
    {
      title: 'SB 9 lot splits and duplexes',
      text: 'California Senate Bill 9, in effect since January 2022, lets many single family lots be split in two or built with two homes through a ministerial process. Eligibility depends on the lot, hazard zones and owner occupancy rules, so it has to be checked parcel by parcel.',
    },
    {
      title: 'Accessory dwelling units',
      text: 'State ADU law allows a detached ADU and a junior ADU on most single family lots and has removed many local barriers. For a lot of owners it is the fastest way to add a rentable unit.',
    },
    {
      title: 'Small lot subdivisions',
      text: 'The City of Los Angeles Small Lot Subdivision Ordinance allows fee simple townhome style homes on lots zoned for multifamily or commercial use, each on its own small parcel.',
    },
    {
      title: 'Hillside, coastal and methane overlays',
      text: 'Hillside lots fall under the Baseline Hillside Ordinance. Property in the coastal zone can need a coastal development permit. Parts of the city sit in mapped methane zones that require testing and mitigation under the slab. Each one changes cost and schedule.',
    },
  ],
  faqs: [
    {
      question: 'What does a development manager do?',
      answer:
        'A development manager runs a project on the owner’s behalf from feasibility to completion: zoning review, budget, design team, approvals, financing paperwork and construction oversight. The owner keeps ownership and makes the major decisions.',
    },
    {
      question: 'How much does it cost to develop a property in Los Angeles?',
      answer:
        'Plan on construction cost plus 20% to 30% in soft costs, a 5% to 10% contingency and financing costs. Ground up custom homes in our 2026 benchmarks run $450 to $850+ per square foot for construction alone.',
    },
    {
      question: 'How long does a development project take?',
      answer:
        'A by right single family home commonly takes 4 to 8 months to design and permit and 10 to 16 months to build. Projects that need a planning hearing, a coastal permit or a subdivision map can add 6 to 18 months before construction starts.',
    },
    {
      question: 'Can my lot be split under SB 9?',
      answer:
        'Possibly. The lot generally must be in a single family zone, outside certain hazard and historic areas, and meet minimum size rules after the split. We check your specific parcel as part of a feasibility study.',
    },
    {
      question: 'Do you only work on your own projects?',
      answer:
        'We provide these services for property owners, investors and their design teams. You own the project. We manage it and build it.',
    },
    {
      question: 'What do you need from me to start a feasibility study?',
      answer:
        'The property address or parcel number, what you hope to build, your target budget and any survey, title report or soils report you already have.',
    },
  ],
  related: [
    { label: 'Construction Management', href: '/construction-management-los-angeles' },
    { label: 'Luxury Home Building', href: '/luxury-home-builder-los-angeles' },
    { label: 'Custom Home Building', href: '/custom-home-builder-los-angeles' },
    { label: 'Major Renovations', href: '/luxury-home-remodeling-los-angeles' },
    { label: 'Architectural Restoration', href: '/architectural-restoration-los-angeles' },
    { label: 'For Architects', href: '/for-architects' },
  ],
  projects: ['coming-soon', 'brooklawn-drive', 'woodrow-willson-drive'],
  closingHeadline: 'Start with the address',
  closingText:
    'Send us the property address and what you have in mind. We will tell you what we would look at first and what a feasibility study for that lot would cover.',
};

export const luxuryHomeBuilder: ProService = {
  slug: 'luxury-home-builder-los-angeles',
  name: 'Luxury Home Building',
  h1: 'Luxury Home Builder in Los Angeles, CA',
  metaTitle: 'Luxury Home Builder Los Angeles | Red Stag Construction',
  metaDescription:
    'Luxury home builder in Los Angeles since 2011. Estates, hillside homes and large residences built by one licensed design-build team. CSLB #964664.',
  heroImage: '/images/gallery/sunset-plaza-drive/exterior.jpg',
  heroAlt: 'Rear of a white two-story house with a lawn, hedges and a swimming pool',
  heroSubline:
    'Estates, hillside residences and full-property projects, built by one licensed team from the first budget to the final walk-through.',
  answer: [
    'Red Stag builds and rebuilds large, high-finish homes in Los Angeles. That means estates, hillside residences and full-property projects where the house, the pool, the grounds and the interiors are delivered under one contract.',
    'We have held California contractor license #964664 since 2011, with B General Building, C-6 Cabinet, Millwork and Finish Carpentry, and C-36 Plumbing classifications. Most of this work starts with an architect’s drawings and a site with its own rules: a slope, a view, a design review board or a neighbor a few feet away. Our job is to price the design honestly, carry it through permits and build it to the level the drawings call for.',
  ],
  scopeHeading: 'What we build',
  scope: [
    {
      title: 'Estates and large residences',
      text: 'New houses and full rebuilds where structure, envelope, systems and finishes are all in play, coordinated by one superintendent and one project manager.',
    },
    {
      title: 'Hillside and view lots',
      text: 'Homes on sloped sites that need soils reports, deep foundations, retaining walls and careful staging on narrow streets.',
    },
    {
      title: 'Pools, terraces and grounds',
      text: 'Pools, decks, outdoor kitchens, site walls, gates and planting areas built in step with the house so the property finishes as one piece.',
    },
    {
      title: 'Interior architecture and millwork',
      text: 'Paneling, built-in cabinetry, stairs, stone and tile, carried out under our own finish carpentry classification and by trades we know well.',
    },
    {
      title: 'Rooms with a single purpose',
      text: 'Home theatres, bars, dressing rooms, wine storage and offices. Each one needs its own mix of acoustics, lighting, ventilation and cabinetry.',
    },
    {
      title: 'Permits and approvals',
      text: 'Plan check, hillside and grading clearances, design review and homeowner association submittals, handled alongside your architect.',
    },
  ],
  clientsHeading: 'Who we build for',
  clients: [
    {
      title: 'Owners building a long-term home',
      text: 'You are investing in a house you plan to keep. You want one accountable builder and a clear view of where the money is going.',
    },
    {
      title: 'Architects and interior designers',
      text: 'You need a contractor who reads the drawings closely, asks questions early and protects the design intent through construction.',
    },
    {
      title: 'Buyers planning work before they move in',
      text: 'You have closed on a property, or are about to, and want the renovation or rebuild scoped and priced before you commit to a schedule.',
    },
    {
      title: 'Owners’ representatives and business managers',
      text: 'You manage a project on someone else’s behalf and need organized reporting, documented changes and a single point of contact.',
    },
  ],
  processHeading: 'How a project of this size runs',
  process: [
    {
      title: 'First meeting and site walk',
      text: 'We walk the property with you and your architect, read whatever drawings and reports exist, and talk through scope, timing and budget.',
    },
    {
      title: 'Preconstruction',
      text: 'We estimate the design by trade as it develops, point out the items that carry the most cost and schedule risk, and look for alternatives where the number needs to move.',
    },
    {
      title: 'Permits and procurement',
      text: 'While plans are in plan check we bid the trades and place early orders for long lead items such as windows, stone and electrical gear.',
    },
    {
      title: 'Construction',
      text: 'A superintendent runs the site daily. You get regular meetings, progress photos and budget updates, and changes are priced and approved in writing before work proceeds.',
    },
    {
      title: 'Closeout',
      text: 'Final inspections, a punch list walked with you and your design team, and a handover package with warranties, manuals and finish schedules.',
    },
  ],
  localHeading: 'What shapes a large home in Los Angeles',
  local: [
    {
      title: 'Hillside rules',
      text: 'The City of Los Angeles Baseline Hillside Ordinance limits floor area, height and grading on hillside lots. It affects what can be built well before design is finished.',
    },
    {
      title: 'Size limits on flat lots',
      text: 'The Baseline Mansionization Ordinance caps house size in many single family zones in the City of Los Angeles, so floor area has to be checked against the lot early.',
    },
    {
      title: 'More than one building department',
      text: 'Beverly Hills, Malibu, Calabasas and Hidden Hills are separate cities with their own building departments and review steps. Many gated communities add an architectural committee of their own.',
    },
    {
      title: 'Coast and utilities',
      text: 'Property in the coastal zone can need a coastal development permit. A new or larger electrical service from the Los Angeles Department of Water and Power is requested early because it can take many months.',
    },
  ],
  faqs: [
    {
      question: 'What kinds of luxury homes does Red Stag build?',
      answer:
        'Estates, hillside homes and large residences across Los Angeles, both new construction and full rebuilds of existing houses. Our portfolio includes whole-property renovations with pools, home theatres and custom millwork.',
    },
    {
      question: 'Do you work with my architect and designer?',
      answer:
        'Yes. Most of our larger projects are designed by an outside architect and interior designer. We join during design to price the drawings, then build from them. We can also run a project as design-build under one contract.',
    },
    {
      question: 'How long does a luxury home take to build?',
      answer:
        'It depends on size, site and approvals. Our published 2026 benchmark for a ground up custom home in Los Angeles is 10 to 16 months of construction, and design and permits come before that. A hillside lot or a design review board adds time.',
    },
    {
      question: 'What does a project like this cost?',
      answer:
        'Cost is set by the size of the house, the site, the structure it needs and the level of finish. We price your actual drawings by trade instead of quoting a number per square foot over the phone. Our pricing page lists the benchmarks we publish.',
    },
    {
      question: 'Is Red Stag licensed and insured for work at this scale?',
      answer:
        'Yes. Red Stag holds California contractor license #964664, active since 2011, and carries general liability insurance and workers’ compensation. Certificates are available on request.',
    },
    {
      question: 'Which areas do you cover?',
      answer:
        'Greater Los Angeles and the San Fernando Valley, including Beverly Hills, Bel Air, Brentwood, Pacific Palisades, Malibu, the Hollywood Hills, Studio City, Encino, Calabasas and Hidden Hills.',
    },
  ],
  related: [
    { label: 'Custom Home Building', href: '/custom-home-builder-los-angeles' },
    { label: 'Major Renovations', href: '/luxury-home-remodeling-los-angeles' },
    { label: 'Architectural Restoration', href: '/architectural-restoration-los-angeles' },
    { label: 'Development Services', href: '/real-estate-development-los-angeles' },
    { label: 'Construction Management', href: '/construction-management-los-angeles' },
    { label: 'Our Work', href: '/our-work' },
  ],
  projects: ['sunset-plaza-drive', 'kings-rd', 'brooklawn-drive', 'woodrow-willson-drive'],
  closingHeadline: 'Tell us about the property',
  closingText:
    'Send the address, where the design stands and who is on your team so far. We will come back with questions and a time to walk the site.',
};

export const luxuryRemodeling: ProService = {
  slug: 'luxury-home-remodeling-los-angeles',
  name: 'Major Renovations',
  h1: 'Luxury Home Remodeling in Los Angeles, CA',
  metaTitle: 'Luxury Home Remodeling Los Angeles | Red Stag Construction',
  metaDescription:
    'Whole house remodels and major renovations of high-end Los Angeles homes. Structure, systems, interiors and grounds under one licensed team. CSLB #964664.',
  heroImage: '/images/gallery/kings-rd/living-2.jpg',
  heroAlt: 'Living room with arched steel windows, built-in shelving and a green sectional sofa',
  heroSubline:
    'Whole house renovations where structure, systems, interiors and grounds are rebuilt together, by one licensed design-build team.',
  answer: [
    'A major renovation takes an existing house back as far as it needs to go and rebuilds it as one project: floor plan, structure, wiring, plumbing, heating and cooling, windows, finishes and the outdoor spaces around it. Red Stag takes on this kind of whole house work across Los Angeles.',
    'We are a licensed general contractor, California license #964664, active since 2011. We still build kitchens and bathrooms, but usually as part of a larger scope. If you are changing most of the house, it is worth planning and pricing it as a single job with one team responsible for the result.',
  ],
  scopeHeading: 'What a major renovation covers',
  scope: [
    {
      title: 'Whole house remodels',
      text: 'Every room, planned and built in one sequence, so trades are not working over each other’s finished work.',
    },
    {
      title: 'Structural changes and additions',
      text: 'Opening floor plans, adding beams, raising ceilings, adding a second story or extending the footprint, with engineering and permits to match.',
    },
    {
      title: 'New systems',
      text: 'Electrical service and panels, plumbing, heating and cooling, low voltage wiring, lighting control and audio video rough-in.',
    },
    {
      title: 'Kitchens, baths and primary suites',
      text: 'Built as part of the whole scope, with stone, tile, plumbing fixtures and cabinetry coordinated across the house.',
    },
    {
      title: 'Interior finish and millwork',
      text: 'Paneling, built-ins, doors, stairs, flooring, plaster and paint, carried out to the designer’s finish schedule.',
    },
    {
      title: 'Exterior, pool and landscape construction',
      text: 'Windows and doors, roofing, stucco, decks, pools, site walls and paving, finished together with the interior.',
    },
  ],
  clientsHeading: 'Who this is for',
  clients: [
    {
      title: 'Owners of a house with good bones and dated everything else',
      text: 'The location and the lot are right. The layout, systems and finishes are not. You want it done once and done properly.',
    },
    {
      title: 'Buyers renovating before move-in',
      text: 'You want the work scoped, permitted and built while the house is empty, with a schedule you can plan a move around.',
    },
    {
      title: 'Designers with a full-house scope',
      text: 'You have a complete interior package and need a builder who can deliver it without thinning out the details.',
    },
    {
      title: 'Owners adding space',
      text: 'You are adding a wing, a second story or a pool house and want the new work to read as part of the original house.',
    },
  ],
  processHeading: 'How a whole house renovation runs',
  process: [
    {
      title: 'Walk the house',
      text: 'We look at the structure, the systems and the site, and review any drawings you have. You hear what we see as the main unknowns.',
    },
    {
      title: 'Investigation and budget',
      text: 'Where it helps, we open selected areas to see framing, wiring and plumbing before pricing. The estimate is broken down by trade.',
    },
    {
      title: 'Design coordination and permits',
      text: 'We work with your architect, engineer and designer through plan check and any review board, and bid the trades in parallel.',
    },
    {
      title: 'Construction',
      text: 'Protection, demolition, structure, rough systems, inspections, then finishes. A superintendent is on site and changes are approved in writing before they are built.',
    },
    {
      title: 'Punch list and handover',
      text: 'We walk the house with you and your designer, complete the list, and hand over warranties, manuals and finish information.',
    },
  ],
  localHeading: 'Renovating an older Los Angeles house',
  local: [
    {
      title: 'Asbestos survey before demolition',
      text: 'South Coast Air Quality Management District Rule 1403 requires an asbestos survey before demolition or renovation work, and proper handling if any is found.',
    },
    {
      title: 'Lead-safe work in pre-1978 homes',
      text: 'Federal Renovation, Repair and Painting rules apply to homes built before 1978, which covers a large share of the housing in Los Angeles.',
    },
    {
      title: 'Preservation zones',
      text: 'The City of Los Angeles has more than 30 Historic Preservation Overlay Zones. Exterior changes to a house inside one go through an added review.',
    },
    {
      title: 'Permits by city',
      text: 'Work in the City of Los Angeles is permitted through the Department of Building and Safety. Beverly Hills, West Hollywood, Santa Monica, Malibu and Calabasas each run their own.',
    },
  ],
  faqs: [
    {
      question: 'What counts as a major renovation?',
      answer:
        'A project that changes most of the house at once: layout, structure, systems and finishes, often with exterior and landscape work. It is planned, permitted and built as a single job instead of room by room.',
    },
    {
      question: 'Do you still take kitchen and bathroom remodels?',
      answer:
        'Yes, and we build many of them. Most are part of a larger renovation. For a single room, tell us the scope and we will let you know if we are the right fit.',
    },
    {
      question: 'Can we live in the house during the work?',
      answer:
        'For a whole house renovation, usually not. With utilities off and most rooms open, living elsewhere is safer and lets the work move faster. For a phased project we plan around which parts of the house stay in use.',
    },
    {
      question: 'How long does a whole house remodel take?',
      answer:
        'It depends on size, structural changes and approvals. Design and permits come first, and construction on a full renovation typically runs many months. We give you a schedule tied to your drawings, not a generic estimate.',
    },
    {
      question: 'What does a major renovation cost?',
      answer:
        'The age and condition of the house, structural changes, new systems and the finish level set the price. We estimate from your drawings and a site investigation, broken down by trade. Our pricing page lists the benchmarks we publish.',
    },
    {
      question: 'Do you handle the permits?',
      answer:
        'Yes. We prepare and submit for building permits with your architect and engineer, respond to plan check corrections and schedule inspections through final sign-off.',
    },
  ],
  related: [
    { label: 'Luxury Home Building', href: '/luxury-home-builder-los-angeles' },
    { label: 'Architectural Restoration', href: '/architectural-restoration-los-angeles' },
    { label: 'Custom Home Building', href: '/custom-home-builder-los-angeles' },
    { label: 'Home Additions', href: '/home-addition-contractor-los-angeles' },
    { label: 'Construction Management', href: '/construction-management-los-angeles' },
    { label: 'Our Work', href: '/our-work' },
  ],
  projects: ['kings-rd', 'sunset-plaza-drive', 'woodrow-willson-drive', 'park-oak'],
  closingHeadline: 'Start with a walk-through',
  closingText:
    'Tell us about the house and what you want to change. We will set a time to walk it with you and your design team.',
};

export const architecturalRestoration: ProService = {
  slug: 'architectural-restoration-los-angeles',
  name: 'Architectural Restoration',
  h1: 'Architectural Restoration and Custom Craftsmanship in Los Angeles',
  metaTitle: 'Architectural Restoration Los Angeles | Red Stag Construction',
  metaDescription:
    'Restoration of period homes and older buildings in Los Angeles, with custom millwork, stone, plaster and metalwork. Licensed since 2011. CSLB #964664.',
  heroImage: '/images/gallery/kings-rd/front.jpg',
  heroAlt: 'Spanish style house with a red tile roof, arched openings and a lit terrace at dusk',
  heroSubline:
    'Period houses and older buildings brought back with the right materials and trades, and updated quietly for how people live now.',
  answer: [
    'Architectural restoration means repairing and rebuilding an older house or building so it keeps its character: the proportions, the materials and the details that made it worth saving. Red Stag does this work in Los Angeles alongside the custom millwork, stone, plaster and metalwork it depends on.',
    'Our California license, #964664, has been active since 2011 and includes the C-6 classification for cabinet, millwork and finish carpentry. Restoration is slower and more exact than new construction. It rewards a builder who documents what is there before touching it and who knows which trades can match it.',
  ],
  scopeHeading: 'What the work includes',
  scope: [
    {
      title: 'Period house restoration',
      text: 'Spanish, Mediterranean, Tudor, Craftsman and midcentury houses repaired and rebuilt with attention to original proportions, rooflines and openings.',
    },
    {
      title: 'Custom millwork and cabinetry',
      text: 'Paneling, built-in shelving, dressing rooms, bars, doors and stair parts, shop drawn and built to suit the house.',
    },
    {
      title: 'Stone, tile and plaster',
      text: 'Slab stone, hand-set tile and smooth or textured plaster, matched to what exists or designed to sit comfortably beside it.',
    },
    {
      title: 'Windows, doors and ironwork',
      text: 'Steel and wood windows repaired or replicated, with railings, gates and hardware made to fit the period.',
    },
    {
      title: 'Adaptive reuse',
      text: 'Older brick and timber buildings opened up for new use while the original walls, trusses and skylights stay on show.',
    },
    {
      title: 'Modern systems, kept out of sight',
      text: 'New wiring, plumbing, heating and cooling, lighting and audio video routed so they do not interrupt the architecture.',
    },
  ],
  clientsHeading: 'Who this is for',
  clients: [
    {
      title: 'Owners of a period home',
      text: 'You bought the house for its character and want the work to respect it, including the parts no one will notice unless they are done badly.',
    },
    {
      title: 'Architects and designers on older properties',
      text: 'You need a builder who will investigate before demolition, flag conflicts with the drawings and bring the right specialty trades.',
    },
    {
      title: 'Owners of an older commercial or loft building',
      text: 'You want the brick, timber and volume kept, with the structure and systems brought up to what the new use requires.',
    },
    {
      title: 'Owners who want one custom element done well',
      text: 'A library, a stair, a bar or a paneled room, designed with your architect and built by people who do this every week.',
    },
  ],
  processHeading: 'How restoration work runs',
  process: [
    {
      title: 'Document what exists',
      text: 'Photographs, measurements and notes on original materials and details before anything is removed.',
    },
    {
      title: 'Investigate',
      text: 'Selective openings to see structure, wiring and plumbing, so the scope and estimate reflect the building as it is.',
    },
    {
      title: 'Plan and approvals',
      text: 'Drawings with your architect, samples and mock-ups for key finishes, and any preservation review the property needs.',
    },
    {
      title: 'Build',
      text: 'Protection of what stays, careful removal, structural and systems work, then finish trades in sequence with a superintendent on site.',
    },
    {
      title: 'Finish and record',
      text: 'A walk-through with you and your design team, followed by a record of finishes, sources and care information for the house.',
    },
  ],
  localHeading: 'Preservation rules in Los Angeles',
  local: [
    {
      title: 'Historic Preservation Overlay Zones',
      text: 'The City of Los Angeles has more than 30 of these districts. Exterior work on a house inside one is reviewed against that district’s preservation plan.',
    },
    {
      title: 'Historic-Cultural Monuments',
      text: 'Individually designated buildings are overseen by the city’s Office of Historic Resources and the Cultural Heritage Commission, which review proposed changes.',
    },
    {
      title: 'The Mills Act',
      text: 'Los Angeles runs a Mills Act program in which owners of qualifying historic properties can receive property tax relief in return for a contract to maintain and restore them.',
    },
    {
      title: 'California Historical Building Code',
      text: 'Qualified historical buildings can use this state code, which allows alternative ways to meet safety requirements while keeping original features.',
    },
  ],
  faqs: [
    {
      question: 'What is the difference between restoration and remodeling?',
      answer:
        'Remodeling changes a house to suit new tastes. Restoration repairs and rebuilds it so the original character stays intact, using matching materials and methods where they matter. Many projects combine the two.',
    },
    {
      question: 'Does my house have to be officially historic?',
      answer:
        'No. Most period homes we work on have no designation. The same care applies to any house whose original architecture is worth keeping.',
    },
    {
      question: 'Do you build custom millwork yourselves?',
      answer:
        'Our license includes the C-6 classification for cabinet, millwork and finish carpentry. We build and install finish carpentry and work with specialist shops for larger cabinetry packages, all from approved shop drawings.',
    },
    {
      question: 'Can modern systems be added without spoiling an old house?',
      answer:
        'In most cases, yes. It takes planning: routes for ducts, pipes and wiring are worked out before walls are opened, and equipment is placed where it does not show.',
    },
    {
      question: 'Will a preservation review slow my project down?',
      answer:
        'It adds a step. If the property is in a Historic Preservation Overlay Zone or is a designated monument, exterior changes are reviewed before permits are issued. We prepare for that with your architect at the start.',
    },
    {
      question: 'What does restoration cost?',
      answer:
        'It depends on the condition of the building, how much original material can be kept and the level of custom work. We price it after a site investigation and from your drawings, broken down by trade.',
    },
  ],
  related: [
    { label: 'Major Renovations', href: '/luxury-home-remodeling-los-angeles' },
    { label: 'Luxury Home Building', href: '/luxury-home-builder-los-angeles' },
    { label: 'Custom Home Building', href: '/custom-home-builder-los-angeles' },
    { label: 'Construction Management', href: '/construction-management-los-angeles' },
    { label: 'For Architects', href: '/for-architects' },
    { label: 'Our Work', href: '/our-work' },
  ],
  projects: ['kings-rd', 'western', 'sunset-plaza-drive'],
  closingHeadline: 'Tell us about the building',
  closingText:
    'Send the address, a few photographs and what you know of its history. We will follow up with questions and a time to see it.',
};
