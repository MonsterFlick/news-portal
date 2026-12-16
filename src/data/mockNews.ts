import type {
  Article,
  Author,
  BreakingAlert,
  CategoryMeta,
  CategorySlug,
  TrendingTopic,
} from "@/types/news";

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "all",
    label: "All",
    description: "Every flagship dispatch, deep analysis, and breaking report.",
  },
  {
    slug: "world",
    label: "World",
    description: "Geopolitics, infrastructure corridors, and diplomatic shifts.",
  },
  {
    slug: "technology",
    label: "Technology",
    description: "Compute architectures, silicon photonics, and frontier software.",
  },
  {
    slug: "business",
    label: "Business",
    description: "Capital allocation, industrial policy, and supply chain economics.",
  },
  {
    slug: "science",
    label: "Science",
    description: "Oceanography, genomics, particle physics, and space exploration.",
  },
  {
    slug: "culture",
    label: "Culture",
    description: "Cinema, contemporary museums, publishing, and urban life.",
  },
  {
    slug: "climate",
    label: "Climate",
    description: "Grid-scale storage, urban cooling, and decarbonized industry.",
  },
  {
    slug: "design",
    label: "Design",
    description: "Civic architecture, industrial craft, and spatial interfaces.",
  },
];

export const AUTHORS: Record<string, Author> = {
  elena: {
    id: "elena",
    name: "Elena Rostova",
    role: "Senior Technology Correspondent",
    beat: "AI & Silicon Photonics",
    avatarUrl:
      "/images/authors/elena.jpg",
    initials: "ER",
    verified: true,
  },
  marcus: {
    id: "marcus",
    name: "Marcus Vance",
    role: "Global Infrastructure Editor",
    beat: "World & Energy",
    avatarUrl:
      "/images/authors/marcus.jpg",
    initials: "MV",
    verified: true,
  },
  sora: {
    id: "sora",
    name: "Sora Takahashi",
    role: "Architecture & Design Critic",
    beat: "Design & Cities",
    avatarUrl:
      "/images/authors/sora.jpg",
    initials: "ST",
    verified: true,
  },
  amara: {
    id: "amara",
    name: "Amara Okafor",
    role: "Chief Climate Reporter",
    beat: "Climate Systems",
    avatarUrl:
      "/images/authors/amara.jpg",
    initials: "AO",
    verified: true,
  },
  julian: {
    id: "julian",
    name: "Julian Mercer",
    role: "Markets & Industrial Columnist",
    beat: "Business",
    avatarUrl:
      "/images/authors/julian.jpg",
    initials: "JM",
    verified: true,
  },
  claire: {
    id: "claire",
    name: "Claire Moreau",
    role: "Science & Space Desk",
    beat: "Science",
    avatarUrl:
      "/images/authors/claire.jpg",
    initials: "CM",
    verified: true,
  },
  devon: {
    id: "devon",
    name: "Devon Brooks",
    role: "Culture & Media Essayist",
    beat: "Culture",
    avatarUrl:
      "/images/authors/devon.jpg",
    initials: "DB",
    verified: false,
  },
  lin: {
    id: "lin",
    name: "Linnea Lindqvist",
    role: "Nordic Bureau Chief",
    beat: "World & Policy",
    avatarUrl:
      "/images/authors/lin.jpg",
    initials: "LL",
    verified: true,
  },
};

export const BREAKING_ALERTS: BreakingAlert[] = [
  {
    id: "brk-1",
    label: "BREAKING",
    headline:
      "European Grid Consortium approves 4.2 GW North Sea optical-monitored HVDC interconnector",
    timeAgo: "4m ago",
    slug: "north-sea-hvdc-interconnector-approved",
  },
  {
    id: "brk-2",
    label: "LIVE",
    headline:
      "Zurich Photonics Lab demonstrates room-temperature optical matrix chip at 18x lower wattage",
    timeAgo: "19m ago",
    slug: "optical-matrix-silicon-photonics-breakthrough",
  },
  {
    id: "brk-3",
    label: "DEVELOPING",
    headline:
      "Tokyo Metro unveils acoustic-dampened night freight pilot across Yamanote ring corridor",
    timeAgo: "42m ago",
    slug: "tokyo-quiet-urban-freight-corridors",
  },
  {
    id: "brk-4",
    label: "BREAKING",
    headline:
      "ESA & JAXA confirm autonomous lava-tube rover telemetry ahead of southern lunar rim descent",
    timeAgo: "1h ago",
    slug: "autonomous-lunar-lava-tube-mapping",
  },
];

export const TRENDING_TOPICS: TrendingTopic[] = [
  { id: "t-1", label: "Silicon Photonics", category: "technology", storyCount: 14, velocity: "+240%" },
  { id: "t-2", label: "Grid-Scale Sodium", category: "climate", storyCount: 9, velocity: "+185%" },
  { id: "t-3", label: "Nordic Rail Pact", category: "world", storyCount: 7, velocity: "+130%" },
  { id: "t-4", label: "Quiet Interfaces", category: "design", storyCount: 11, velocity: "+96%" },
  { id: "t-5", label: "Deep-Ocean Thermal", category: "science", storyCount: 6, velocity: "+84%" },
  { id: "t-6", label: "Sovereign Foundries", category: "business", storyCount: 8, velocity: "+72%" },
  { id: "t-7", label: "Civic Timber", category: "design", storyCount: 5, velocity: "+61%" },
  { id: "t-8", label: "Analog Print Revival", category: "culture", storyCount: 10, velocity: "+54%" },
];

export const ARTICLES: Article[] = [
  {
    id: "art-01",
    slug: "optical-matrix-silicon-photonics-breakthrough",
    title: "Inside the Light-Speed Silicon Race Reshaping Global Compute",
    excerpt:
      "By replacing copper interconnects with Hairline optical waveguides, European and Japanese labs are cutting data-center thermal loads nearly in half.",
    category: "technology",
    kicker: "COMPUTE ARCHITECTURE",
    badge: "Editor's Pick",
    authorId: "elena",
    publishedAt: "2026-12-16T08:45:00+05:30",
    readingTimeMinutes: 7,
    imageUrl:
      "/images/articles/art-01.jpg",
    imageAlt: "Close-up of precision optical wafer circuitry bathed in blue and violet light",
    imageCaption: "Silicon photonics test wafer inspected under cleanroom interferometry in Zurich.",
    isHero: true,
    trendingRank: 1,
    readCount: 48200,
    tags: ["Silicon Photonics", "Semiconductors", "Energy Efficiency"],
    pullQuote:
      "For forty years, moving electrons across millimeters cost more energy than the math itself. Light turns distance back into a rounding error.",
    keyTakeaways: [
      "Hybrid optical-matrix waveguides route modulated laser pulses directly inside standard 300mm CMOS silicon wafers.",
      "Verified Zurich lab benchmarks recorded 1.6 Tbps/mm edge bandwidth with an 18x reduction in thermal dissipation.",
      "Mid-tier European and Japanese foundries can pattern the channels on existing lithography lines without EUV overhauls.",
    ],
    poll: {
      question: "Will co-packaged optical interconnects become standard in hyperscale clusters by 2029?",
      options: [
        { id: "yes", label: "Yes â€” thermal limits force adoption", votes: 642 },
        { id: "hybrid", label: "Only for flagship AI training pods", votes: 289 },
        { id: "no", label: "No â€” copper packaging will keep scaling", votes: 94 },
      ],
    },
    sections: [
      {
        heading: "The Copper Bottleneck",
        paragraphs: [
          "Inside a vibration-isolated cleanroom on the outskirts of Zurich, engineers are aligning laser fibers thinner than a spider's silk onto standard 300-millimeter silicon wafers. What looks like delicate watchmaking is actually the blueprint for the next decade of industrial computing.",
          "As frontier models and scientific simulations scale, the primary bottleneck is no longer raw transistor densityâ€”it is heat and copper resistance. Moving data between memory stacks and accelerators consumes more power than the arithmetic operations themselves."
        ],
      },
      {
        heading: "Co-Packaged Optics on Standard Lithography",
        paragraphs: [
          "Silicon photonics solves this by routing modulated laser pulses directly inside microscopic silicon nitride channels etched alongside traditional CMOS logic. In benchmark trials verified this week, the hybrid optical-matrix rack sustained 1.6 terabits per second per millimeter of edge bandwidth at an 18-fold reduction in thermal dissipation.",
          "For decades, optical networking stopped at the front panel of the server rack. Transceivers converted electrical signals into light to cross a data hall, only to convert them back into heat-generating electrons millimeters from the processor die. Co-packaged optics collapses that boundary completely.",
          "Crucially, the fabrication lines do not require exotic materials or billion-dollar cleanroom overhauls. Standard lithography tools can pattern the waveguides, allowing mid-tier European and Japanese foundries to enter a market previously gated by extreme ultraviolet monopolies."
        ],
      },
      {
        heading: "What Utilities & Foundries Watch Next",
        paragraphs: [
          "Thermal engineers who toured the Zurich pilot facility noted that liquid-cooling manifolds shrank by nearly a third on optical test blades. Lower junction temperatures also extend memory lifespan, reducing replacement cycles across multi-year cluster deployments.",
          "Energy utilities are watching closely. If hyperscale campuses adopt co-packaged optics at scale by 2028, projected grid demand curves in northern Virginia, Dublin, and Frankfurt could flatten significantlyâ€”buying precious breathing room for renewable transmission buildouts.",
          "Still, packaging yield remains the decisive hurdle. Aligning thousands of microscopic laser couplers to sub-micron tolerances without slowing wafer assembly lines will separate laboratory triumphs from commercial dominance over the next twenty-four months."
        ],
      },
    ],
    bodyParagraphs: [
      "Inside a vibration-isolated cleanroom on the outskirts of Zurich, engineers are aligning laser fibers thinner than a spider's silk onto standard 300-millimeter silicon wafers. What looks like delicate watchmaking is actually the blueprint for the next decade of industrial computing.",
      "As frontier models and scientific simulations scale, the primary bottleneck is no longer raw transistor densityâ€”it is heat and copper resistance. Moving data between memory stacks and accelerators consumes more power than the arithmetic operations themselves.",
      "Silicon photonics solves this by routing modulated laser pulses directly inside microscopic silicon nitride channels etched alongside traditional CMOS logic. In benchmark trials verified this week, the hybrid optical-matrix rack sustained 1.6 terabits per second per millimeter of edge bandwidth at an 18-fold reduction in thermal dissipation.",
      "Crucially, the fabrication lines do not require exotic materials or billion-dollar cleanroom overhauls. Standard lithography tools can pattern the waveguides, allowing mid-tier European and Japanese foundries to enter a market previously gated by extreme ultraviolet monopolies.",
      "Energy utilities are watching closely. If hyperscale campuses adopt co-packaged optics at scale by 2028, projected grid demand curves in northern Virginia, Dublin, and Frankfurt could flatten significantlyâ€”buying precious breathing room for renewable transmission buildouts."
    ],
  },
  {
    id: "art-02",
    slug: "north-sea-hvdc-interconnector-approved",
    title: "The North Sea's Invisible Spine: How a 4.2 GW Cable Pact Redraws European Power",
    excerpt:
      "Seven coastal nations signed a unified grid governance treaty overnight, linking offshore wind arrays directly to inland industrial valleys.",
    category: "world",
    kicker: "ENERGY DIPLOMACY",
    badge: "Breaking",
    authorId: "marcus",
    publishedAt: "2026-12-16T09:50:00+05:30",
    readingTimeMinutes: 5,
    imageUrl:
      "/images/articles/art-02.jpg",
    imageAlt: "Offshore wind turbines rising through golden morning mist over calm sea",
    imageCaption: "Offshore wind corridors along the Dogger Bank basin will anchor the meshed HVDC link.",
    isFeatured: true,
    trendingRank: 2,
    readCount: 31400,
    tags: ["Nordic Rail Pact", "Grid Infrastructure", "Europe"],
    pullQuote:
      "Electricity no longer respects national borders when the wind shifts; finally, our grid governance is catching up to physics.",
    keyTakeaways: [
      "Seven North Sea nations ratified a 4.2 GW meshed HVDC governance treaty in Rotterdam.",
      "Subsea circuit breakers reroute offshore wind surpluses in under 4 milliseconds.",
      "Embedded optical fibers monitor seabed temperature and anchor-drag vibrations in real time.",
    ],
    sections: [
      {
        heading: "From Point-to-Point Cables to a Shared Grid",
        paragraphs: [
          "Signed after fourteen months of quiet technical diplomacy in Rotterdam, the North Sea Meshed Grid Accord transforms isolated wind farms into a single shared power continent.",
          "Historically, subsea cables ran point-to-pointâ€”connecting one turbine array to one shore substation. Whenever coastal demand dipped, gigawatts of clean generation were curtailed while neighboring countries burned gas."
        ],
      },
      {
        heading: "Subsea Breakers & Fiber Telemetry",
        paragraphs: [
          "The newly approved 4.2-gigawatt high-voltage direct-current spine introduces multi-terminal subsea circuit breakers capable of rerouting power in under four milliseconds across Belgian, Dutch, German, British, and Norwegian networks.",
          "Optical fiber sensors woven inside the armored cable sheathing continuously monitor seabed temperature and anchor-drag vibrations, feeding predictive diagnostics to coastal control centers in real time.",
          "Industrial buyers in the Ruhr valley and Flanders expect wholesale balancing volatility to fall noticeably once the first Dogger Bank converter nodes go live next autumn."
        ],
      },
    ],
    bodyParagraphs: [
      "Signed after fourteen months of quiet technical diplomacy in Rotterdam, the North Sea Meshed Grid Accord transforms isolated wind farms into a single shared power continent.",
      "Historically, subsea cables ran point-to-pointâ€”connecting one turbine array to one shore substation. Whenever coastal demand dipped, gigawatts of clean generation were curtailed while neighboring countries burned gas.",
      "The newly approved 4.2-gigawatt high-voltage direct-current spine introduces multi-terminal subsea circuit breakers capable of rerouting power in under four milliseconds across Belgian, Dutch, German, British, and Norwegian networks.",
      "Optical fiber sensors woven inside the armored cable sheathing continuously monitor seabed temperature and anchor-drag vibrations, feeding predictive diagnostics to coastal control centers in real time."
    ],
  },
  {
    id: "art-03",
    slug: "calm-architecture-civic-libraries-timber",
    title: "Why Cities Are Replacing Glass Atriums With Acoustic Mass Timber",
    excerpt:
      "From Oslo to Kyoto, a new wave of civic libraries and transit halls prioritizes warm acoustics, daylight calibration, and tactile permanence.",
    category: "design",
    kicker: "CIVIC ARCHITECTURE",
    badge: "Editor's Pick",
    authorId: "sora",
    publishedAt: "2026-12-16T06:15:00+05:30",
    readingTimeMinutes: 6,
    imageUrl:
      "/images/articles/art-03.jpg",
    imageAlt: "Minimalist sunlit timber interior with clean architectural lines",
    imageCaption: "Cross-laminated spruce ribs diffuse high-angle daylight without glare.",
    isFeatured: true,
    trendingRank: 3,
    readCount: 26800,
    tags: ["Civic Timber", "Quiet Interfaces", "Urbanism"],
    pullQuote:
      "The best public rooms lower your heart rate within ten seconds of stepping off the street.",
    keyTakeaways: [
      "Engineered cross-laminated timber (CLT) paired with lime plaster keeps reverberation below 0.6 seconds.",
      "Each cubic meter of regional spruce sequesters roughly one ton of atmospheric carbon.",
      "Foundation concrete mass drops by up to 30 percent compared with steel-and-glass atriums.",
    ],
    sections: [
      {
        heading: "Beyond Glass Spectacle",
        paragraphs: [
          "For twenty years, flagship civic architecture chased theatrical glass cantilevers that looked dramatic in drone photography and felt exhausting at street levelâ€”echoing footsteps, blinding afternoon glare, and colossal cooling bills.",
          "A quieter generation of studios is swinging the pendulum back toward tactile geometry. Using engineered cross-laminated timber (CLT) paired with lime plaster and recessed clerestory skylights, new public halls in Aarhus, Portland, and Sapporo behave like acoustic instruments."
        ],
      },
      {
        heading: "Measured Calm & Carbon Accounting",
        paragraphs: [
          "Measurements inside Trondheim's new waterfront reading hall show ambient reverberation times under 0.6 seconds even at peak Saturday occupancy, achieved without hanging synthetic foam baffles.",
          "Beyond comfort, the carbon ledger is decisive: each cubic meter of certified regional spruce locks away roughly one ton of atmospheric carbon while cutting foundation concrete mass by 30 percent.",
          "Librarians and municipal planners report that visitors stay nearly twice as long in warm timber reading rooms compared with legacy glass annexesâ€”turning transit-adjacent halls back into genuine neighborhood living rooms."
        ],
      },
    ],
    bodyParagraphs: [
      "For twenty years, flagship civic architecture chased theatrical glass cantilevers that looked dramatic in drone photography and felt exhausting at street levelâ€”echoing footsteps, blinding afternoon glare, and colossal cooling bills.",
      "A quieter generation of studios is swinging the pendulum back toward tactile geometry. Using engineered cross-laminated timber (CLT) paired with lime plaster and recessed clerestory skylights, new public halls in Aarhus, Portland, and Sapporo behave like acoustic instruments.",
      "Measurements inside Trondheim's new waterfront reading hall show ambient reverberation times under 0.6 seconds even at peak Saturday occupancy, achieved without hanging synthetic foam baffles.",
      "Beyond comfort, the carbon ledger is decisive: each cubic meter of certified regional spruce locks away roughly one ton of atmospheric carbon while cutting foundation concrete mass by 30 percent."
    ],
  },
  {
    id: "art-04",
    slug: "sodium-ion-grid-batteries-reach-parity",
    title: "Salt Over Lithium: Stationary Sodium Batteries Hit Utility Cost Parity",
    excerpt:
      "Free from cobalt and lithium supply bottlenecks, new multi-hour sodium-iron storage parks are breaking ground across arid solar belts.",
    category: "climate",
    kicker: "STORAGE ECONOMICS",
    authorId: "amara",
    publishedAt: "2026-12-15T19:30:00+05:30",
    readingTimeMinutes: 5,
    imageUrl:
      "/images/articles/art-04.jpg",
    imageAlt: "Rows of solar panels stretching across a sunlit desert plain under clear sky",
    imageCaption: "Co-located solar and sodium storage yards operate reliably across 50Â°C ambient swings.",
    trendingRank: 4,
    readCount: 22900,
    tags: ["Grid-Scale Sodium", "Clean Energy", "Materials"],
    pullQuote:
      "A stationary power plant does not care how heavy its battery is; it cares how cheaply it survives eight thousand nightly cycles.",
    bodyParagraphs: [
      "Electric vehicles needed energy density per kilogram, pushing the battery industry into an intense hunt for lithium and nickel. Stationary power grids have an entirely different equation: weight is irrelevant, while thermal safety, raw abundance, and 20-year cycle life dictate everything.",
      "This quarter, three utility-scale installations in Spain, Chile, and Gujarat commissioned 800-megawatt-hour sodium-ion blocks at turnkey costs 22 percent below comparable lithium iron phosphate yards.",
      "Because sodium-ion cells can be discharged safely to zero volts during shipping and operate cleanly between -20Â°C and +55Â°C without aggressive liquid chillers, parasitic cooling losses drop dramatically."
    ],
  },
  {
    id: "art-05",
    slug: "autonomous-lunar-lava-tube-mapping",
    title: "Inside the Lunar Vaults: Autonomous Swarm Rovers Map Ancient Lava Tubes",
    excerpt:
      "Three shoebox-sized hopping scouts descended 90 meters into Marius Hills, returning the sharpest thermal radar maps of lunar shelter caves yet.",
    category: "science",
    kicker: "PLANETARY SCIENCE",
    badge: "Exclusive",
    authorId: "claire",
    publishedAt: "2026-12-15T16:10:00+05:30",
    readingTimeMinutes: 6,
    imageUrl:
      "/images/articles/art-05.jpg",
    imageAlt: "Orbital view of planetary curvature and illuminated atmosphere from space",
    imageCaption: "High-resolution lidar and ground-penetrating radar stitched into 3D cavern meshes.",
    trendingRank: 5,
    readCount: 19700,
    tags: ["Space Exploration", "Robotics", "Lunar Science"],
    pullQuote:
      "Two meters of basalt roof shield an entire habitat from cosmic radiation and 280-degree surface temperature swings.",
    bodyParagraphs: [
      "While lunar surface temperatures swing wildly between boiling noon and cryogenic night, subsurface volcanic conduits formed three billion years ago maintain a steady, shirt-sleeve 17Â°C.",
      "Reaching them without astronauts meant teaching small autonomous robots to rappel, hop, and coordinate mesh radio relays around jagged basalt overhangs where direct Earth line-of-sight vanishes.",
      "Over 72 hours of uninterrupted subterranean exploration, the trio mapped 1.4 kilometers of intact gallery ceiling, confirming structural stability wide enough to house modular pressurized laboratories."
    ],
  },
  {
    id: "art-06",
    slug: "sovereign-foundry-industrial-alliances",
    title: "The Return of Regional Foundries: Why Mid-Node Chips Are Driving Margin Growth",
    excerpt:
      "Automakers, medical device builders, and robotics firms are signing 10-year capacity pacts for 28nm and 45nm analog-mixed-signal silicon.",
    category: "business",
    kicker: "INDUSTRIAL POLICY",
    authorId: "julian",
    publishedAt: "2026-12-15T14:00:00+05:30",
    readingTimeMinutes: 4,
    imageUrl:
      "/images/articles/art-06.jpg",
    imageAlt: "Modern glass and steel financial district towers looking upward",
    imageCaption: "Long-term wafer supply contracts are reshaping capital expenditure across Europe and Asia.",
    readCount: 15600,
    tags: ["Sovereign Foundries", "Supply Chains", "Manufacturing"],
    pullQuote:
      "Cutting-edge AI chips steal the headlines, yet factories still stop dead without a forty-cent power controller.",
    bodyParagraphs: [
      "Behind the multi-billion-dollar race for 2-nanometer processors lies a quieter financial turnaround: mature-node semiconductor fabs are booking multi-year take-or-pay contracts at record operating margins.",
      "Industrial buyers burned by the supply freezes of 2021â€“2023 now treat 28-nanometer power management and automotive microcontrollers as strategic inventory rather than commodity spot purchases."
    ],
  },
  {
    id: "art-07",
    slug: "calm-software-minimal-reading-interfaces",
    title: "The Quiet Interface: Why Premium Software Is Abandoning Visual Noise",
    excerpt:
      "After a decade of notification badges and chrome bloat, digital publications and productivity tools are returning to typographic restraint.",
    category: "design",
    kicker: "INTERFACE CRAFT",
    badge: "Analysis",
    authorId: "sora",
    publishedAt: "2026-12-15T11:20:00+05:30",
    readingTimeMinutes: 5,
    imageUrl:
      "/images/articles/art-07.jpg",
    imageAlt: "Minimal desk setup with clean display typography and soft ambient daylight",
    imageCaption: "Spatial hierarchy relies on optical spacing and surface elevation instead of loud borders.",
    readCount: 18400,
    tags: ["Quiet Interfaces", "Typography", "Product Design"],
    pullQuote:
      "Every border you remove forces you to get the proportions right. Restraint is harder than ornament.",
    bodyParagraphs: [
      "Open almost any major web portal from five years ago and the screen resembles an airport departure board: sticky banners competing with auto-playing sidebars, floating chat bubbles, and thick gray dividing rules.",
      "A new generation of product teamsâ€”borrowing equally from Swiss print grids and physical hardware tolerancesâ€”treats visual calm as a measurable performance feature.",
      "By pairing fluid sans-serif scales with soft layered elevation and disciplined whitespace, reading comprehension rises while perceived page complexity drops."
    ],
  },
  {
    id: "art-08",
    slug: "independent-print-magazines-thriving-2026",
    title: "Why Tactile Independent Print Quarterlies Are Outlasting Algorithmic Feeds",
    excerpt:
      "Small-run editorial journals printed on uncoated stock are reporting surging young readerships fatigued by endless vertical scroll.",
    category: "culture",
    kicker: "PUBLISHING",
    authorId: "devon",
    publishedAt: "2026-12-14T21:15:00+05:30",
    readingTimeMinutes: 6,
    imageUrl:
      "/images/articles/art-08.jpg",
    imageAlt: "Open editorial magazine pages resting in warm natural light",
    imageCaption: "Independent bookshops in London, Seoul, and Lisbon report double-digit print zine growth.",
    readCount: 14200,
    tags: ["Analog Print Revival", "Media", "Essays"],
    pullQuote:
      "A finished issue has a back cover. Knowing an argument will end makes people willing to sit down and finish it.",
    bodyParagraphs: [
      "Step into independent newsstands from Antwerp to Melbourne and the racks are unexpectedly crowded with thick, Smyth-sewn quarterlies devoted to single subjectsâ€”urban waterways, contemporary ceramics, or maritime trade.",
      "Unlike ad-chasing legacy dailies, these micro-publishers survive on high reader trust, curated photography, and tactile paper stocks that reward slow weekend reading."
    ],
  },
  {
    id: "art-09",
    slug: "tokyo-quiet-urban-freight-corridors",
    title: "Midnight Logistics: How Tokyo's Quiet Rail Pilot Moves Parcels While the City Sleeps",
    excerpt:
      "Using elastomer-damped bogies on commuter tracks between midnight and 4 AM, planners cut expressway diesel truck trips by 18 percent.",
    category: "world",
    kicker: "URBAN MOBILITY",
    authorId: "lin",
    publishedAt: "2026-12-14T18:40:00+05:30",
    readingTimeMinutes: 4,
    imageUrl:
      "/images/articles/art-09.jpg",
    imageAlt: "Illuminated Tokyo skyline and rail arteries at dusk",
    imageCaption: "Sub-surface rail hubs transfer palletized containers directly to electric cargo vans.",
    readCount: 12800,
    tags: ["Logistics", "Rail Infrastructure", "Tokyo"],
    pullQuote:
      "The tracks already exist and sit idle for four hours every night. The missing piece was silence.",
    bodyParagraphs: [
      "Every major metropolis faces the same daylight squeeze: e-commerce parcel volumes keep climbing while street-level curb space shrinks.",
      "Tokyo's pilot threads custom acoustic-isolated freight cars through existing suburban rail tunnels during the post-midnight maintenance window, transferring goods silently before dawn."
    ],
  },
  {
    id: "art-10",
    slug: "deep-ocean-thermal-sensors-pacific",
    title: "A Thousand Listening Buoys: Mapping the Pacific's Hidden Deep-Water Heat Currents",
    excerpt:
      "Autonomous profiling floats descending 6,000 meters are revealing how abyssal currents bufferâ€”and sometimes accelerateâ€”coastal warming.",
    category: "science",
    kicker: "OCEANOGRAPHY",
    authorId: "claire",
    publishedAt: "2026-12-14T15:05:00+05:30",
    readingTimeMinutes: 5,
    imageUrl:
      "/images/articles/art-10.jpg",
    imageAlt: "Deep blue ocean swell under dramatic overcast horizon",
    imageCaption: "Deep Argo floats surface briefly every ten days to beam encrypted profiles via satellite.",
    readCount: 11400,
    tags: ["Deep-Ocean Thermal", "Climate Models", "Pacific"],
    pullQuote:
      "Ninety percent of planetary excess heat lives underwater; until recently, the bottom half of the ocean was mostly guesswork.",
    bodyParagraphs: [
      "Weather balloons and satellites monitor the upper atmosphere with pinpoint precision, yet two-thirds of Earth's volume lies below two thousand meters of crushing seawater.",
      "Glass-sphere deep floats capable of withstanding 600 atmospheres of pressure are finally closing that blind spot, sharpening multi-year El NiÃ±o forecasts."
    ],
  },
  {
    id: "art-11",
    slug: "local-ai-inference-edge-workstations",
    title: "The Desk-Sized Cluster: Why Creative Studios Are Bringing AI Inference Home",
    excerpt:
      "Unified-memory desktop workstations let film editors, architects, and researchers run 70B models privately with zero cloud latency.",
    category: "technology",
    kicker: "LOCAL COMPUTE",
    authorId: "elena",
    publishedAt: "2026-12-14T10:30:00+05:30",
    readingTimeMinutes: 5,
    imageUrl:
      "/images/articles/art-11.jpg",
    imageAlt: "Clean modern studio hardware and glowing cybernetic telemetry display",
    imageCaption: "High-bandwidth unified memory turns quiet desktop towers into private inference nodes.",
    readCount: 16900,
    tags: ["Local AI", "Workstations", "Privacy"],
    pullQuote:
      "Latency isn't just milliseconds on a network chartâ€”it's whether a creative tool feels like an extension of your hand.",
    bodyParagraphs: [
      "For boutiques handling unreleased industrial CAD files or documentary transcripts, shipping proprietary archives to third-party APIs was always an uneasy compromise.",
      "With high-bandwidth unified memory architectures reaching 512 GB in whisper-quiet desktop enclosures, local inference is shifting from hobbyist experiment to studio standard."
    ],
  },
  {
    id: "art-12",
    slug: "mediterranean-sponge-cities-heat-resilience",
    title: "Cool Stone, Shaded Canals: How Barcelona and Athens Are Re-Engineering Summer Streets",
    excerpt:
      "Permeable limestone pavements, revived subterranean cisterns, and micro-canopies cut neighborhood peak heat by up to 4.5Â°C.",
    category: "climate",
    kicker: "URBAN ADAPTATION",
    authorId: "amara",
    publishedAt: "2026-12-13T17:50:00+05:30",
    readingTimeMinutes: 5,
    imageUrl:
      "/images/articles/art-12.jpg",
    imageAlt: "Sun-dappled Mediterranean stone courtyard shaded by lush urban trees",
    imageCaption: "Retrofitted superblocks capture rare winter cloudbursts for summer evaporative cooling.",
    readCount: 10900,
    tags: ["Urban Cooling", "Architecture", "Mediterranean"],
    pullQuote:
      "Asphalt acts like a storage radiator after sunset; replacing it with pale stone changes the chemistry of an entire evening.",
    bodyParagraphs: [
      "Heat waves kill primarily at night, when dense concrete neighborhoods fail to shed daytime warmth before midnight.",
      "Municipal engineers across southern Europe are tearing up dark tarmac strips in favor of high-albedo porous stone irrigated from captured winter stormwater."
    ],
  },
  {
    id: "art-13",
    slug: "nordic-night-trains-cross-border-ticketing",
    title: "One Ticket From Hamburg to Narvik: Europe's Night Train Renaissance Gains Teeth",
    excerpt:
      "Harmonized signaling software and pressurized sleeping coaches turn overnight rail into a credible alternative to short-haul flights.",
    category: "world",
    kicker: "TRANSIT",
    authorId: "lin",
    publishedAt: "2026-12-13T14:20:00+05:30",
    readingTimeMinutes: 4,
    imageUrl:
      "/images/articles/art-13.jpg",
    imageAlt: "Sleek passenger train gliding through misty Nordic pine forest",
    imageCaption: "Cross-border ETCS signaling removes historic locomotive swaps at midnight borders.",
    readCount: 9800,
    tags: ["Nordic Rail Pact", "Aviation Alternative", "Travel"],
    pullQuote:
      "Passengers never disliked trains; they disliked booking three separate websites just to cross two borders.",
    bodyParagraphs: [
      "For decades, booking an international sleeper train meant navigating incompatible national reservation portals and border locomotive handoffs.",
      "Unified European Train Control System corridors and shared digital ticketing APIs are finally delivering seamless door-to-door sleeper journeys."
    ],
  },
  {
    id: "art-14",
    slug: "industrial-heat-pumps-decarbonize-food-plants",
    title: "Steam Without Smoke: High-Temperature Heat Pumps Enter Heavy Food & Paper Mills",
    excerpt:
      "New 180Â°C closed-loop compressors replace natural gas boilers across breweries, dairies, and textile dye houses.",
    category: "business",
    kicker: "CLIMATE CAPITAL",
    authorId: "julian",
    publishedAt: "2026-12-13T09:15:00+05:30",
    readingTimeMinutes: 4,
    imageUrl:
      "/images/articles/art-14.jpg",
    imageAlt: "Clean modern industrial engineering lab with precision stainless steel equipment",
    imageCaption: "Waste-heat recovery loops achieve coefficients of performance above 3.2.",
    readCount: 8700,
    tags: ["Industrial Decarbonization", "Manufacturing", "Energy"],
    pullQuote:
      "Almost half of industrial energy isn't smelting steelâ€”it's boiling water below 200 degrees.",
    bodyParagraphs: [
      "Low- and medium-temperature process steam accounts for an enormous slice of global natural gas consumption, yet it is the easiest industrial tier to electrify.",
      "With payback windows shrinking under three years in high-gas-price regions, plant CFOs are signing equipment leases at record speed."
    ],
  },
  {
    id: "art-15",
    slug: "spatial-audio-concert-halls-acoustics",
    title: "Sculpting Silence: Inside the Variable-Geometry Acoustic Shell of Copenhagen's New Hall",
    excerpt:
      "Motorized birch-plywood canopies recalibrate room resonance in ninety seconds between chamber quartets and electronic ensembles.",
    category: "culture",
    kicker: "SOUND & SPACE",
    authorId: "devon",
    publishedAt: "2026-12-12T20:00:00+05:30",
    readingTimeMinutes: 5,
    imageUrl:
      "/images/articles/art-15.jpg",
    imageAlt: "Warmly lit modern concert hall stage and curved wooden acoustic panels",
    imageCaption: "Forty-eight ceiling sails adjust tilt and height via whisper-quiet linear actuators.",
    readCount: 9100,
    tags: ["Music", "Acoustics", "Architecture"],
    pullQuote:
      "A great room is the second instrument on stage; tuning the ceiling means every genre finally gets its honest voice.",
    bodyParagraphs: [
      "Traditional symphonic halls ruin amplified electronic sets with muddy bass bloom, while deadened rock clubs starve unamplified strings of warmth.",
      "Copenhagen's harbor pavilion bridges the divide physicallyâ€”moving giant sculpted birch canopies rather than relying on artificial digital reverb."
    ],
  },
  {
    id: "art-16",
    slug: "precision-gene-editing-drought-wheat",
    title: "Roots Built for Dry Seasons: CRISPR-Guided Wheat Enters Multi-Continent Field Trials",
    excerpt:
      "By tuning stomatal water-loss timing without sacrificing grain weight, agronomists recorded 19 percent yield stability under severe drought.",
    category: "science",
    kicker: "AGRONOMY",
    authorId: "claire",
    publishedAt: "2026-12-12T12:10:00+05:30",
    readingTimeMinutes: 5,
    imageUrl:
      "/images/articles/art-16.jpg",
    imageAlt: "Golden wheat fields illuminated by low morning sun",
    imageCaption: "Open-field trials across Australia, Morocco, and Kansas tracked root depth across dry cycles.",
    readCount: 11200,
    tags: ["Genomics", "Food Security", "Agriculture"],
    pullQuote:
      "We didn't invent a foreign trait; we nudged a native drought switch that wild ancestor grasses already knew how to flip.",
    bodyParagraphs: [
      "Modern high-yield wheat was bred for predictable rainfall and abundant fertilizer, leaving global breadbaskets vulnerable to multi-week spring dry spells.",
      "Targeted edits to native stomatal signaling genes let plants conserve soil moisture during midday heat peaks while keeping photosynthesis brisk at dawn."
    ],
  },
];

export const HERO_ARTICLE = ARTICLES.find((a) => a.isHero) ?? ARTICLES[0];

export const FEATURED_ARTICLES = ARTICLES.filter((a) => a.isFeatured).slice(0, 2);

export const MOST_READ_ARTICLES = ARTICLES.filter((a) => typeof a.trendingRank === "number").sort(
  (a, b) => (a.trendingRank ?? 99) - (b.trendingRank ?? 99)
);

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

export function getRelatedArticles(article: Article, limit = 3): Article[] {
  const sameCategory = ARTICLES.filter(
    (item) => item.id !== article.id && item.category === article.category
  );
  const others = ARTICLES.filter(
    (item) => item.id !== article.id && item.category !== article.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getCategoryCounts(): Record<Exclude<CategorySlug, "all">, number> {
  const counts: Record<Exclude<CategorySlug, "all">, number> = {
    world: 0,
    technology: 0,
    business: 0,
    science: 0,
    culture: 0,
    climate: 0,
    design: 0,
  };
  for (const article of ARTICLES) {
    counts[article.category] += 1;
  }
  return counts;
}
