// Six core service categories per client direction (Dec 2026).
// Each renders at /services/[slug]/ via src/pages/services/[slug].astro
export const services = [
  {
    slug: "foundation-inspections",
    nav: "Foundation Inspections & Floor Level Surveys",
    title: "Foundation Inspections & Floor Level Surveys",
    card: "Comprehensive foundation and site inspections, floor level surveys, real estate inspections and settlement monitoring — documented in a written report.",
    intro: "We provide comprehensive foundation and site inspections for homeowners, prospective buyers, real estate professionals and property managers across the Central Coast. Every inspection considers the original construction, later additions, previous repairs and site conditions — because every property is different.",
    sections: [
      {
        h: "Foundation & Site Inspections",
        p: "We inspect raised foundations, slab-on-grade foundations and other residential foundation systems. A typical inspection includes a physical evaluation of the foundation and crawlspace, as well as exterior site conditions, retaining walls, grading and drainage. We evaluate foundation cracking and deterioration, posts and piers, girders, anchor bolts, hold-downs, cripple walls, shear paneling, crawlspace moisture and ventilation, and evidence of structural movement. Findings are documented in a written report with photos, recommended repairs and estimated repair costs when applicable."
      },
      {
        h: "Floor Level Surveys",
        p: "A floor level survey measures differences in floor elevations throughout a home and identifies patterns that may be associated with settlement or movement. We combine these measurements with physical inspection findings, construction details and site conditions to evaluate foundation performance. Surveys are useful for homes with uneven floors, repair planning, establishing baseline measurements for future monitoring, and documenting conditions before and after repairs. Not all homes with uneven floors require foundation repairs."
      },
      {
        h: "Real Estate Foundation Inspections",
        p: "We assist buyers, sellers and real estate professionals in understanding the condition of a property's foundation during a transaction. Our written reports describe accessible conditions, explain recommended work and provide estimated repair costs where applicable — and we distinguish maintenance and seismic improvements from more substantial foundation repairs. Real estate transaction inspections are provided as a paid service; estimates for homeowners considering repairs are free."
      },
      {
        h: "Foundation Settlement Monitoring",
        p: "When immediate underpinning is not warranted, periodic floor level surveys can establish whether elevations are changing over time. Measurements are taken relative to a benchmark and evaluated for both overall and localized differences — a practical, lower-cost alternative to unnecessary repairs."
      }
    ],
    more: ["Crawlspace inspections", "Remote crawlspace inspections", "Evaluation of previous foundation repairs", "Seismic retrofit evaluations", "Retaining wall & hillside evaluations", "Drainage & moisture evaluations"],
    faqs: [
      { q: "Does every foundation crack need repair?", a: "No. Minor shrinkage cracking may not warrant structural repair. We evaluate the pattern, condition and other site-specific evidence before recommending any repair — and if no work is necessary, we tell you so." },
      { q: "Does an uneven floor mean my foundation is failing?", a: "Not necessarily. We evaluate overall and localized elevation differences together with the construction history and visible conditions. Minor historical settlement is common, particularly in older homes." },
      { q: "Should I have a foundation inspection before buying a home?", a: "Yes — a foundation inspection during escrow documents the condition of the foundation, explains recommended work and provides estimated repair costs, so buyers and sellers can make informed decisions." },
      { q: "What does an inspection cost?", a: "Estimates for homeowners considering repairs are free. Real estate transaction inspections, which include a written report, are provided as a paid service — contact us for current pricing." }
    ]
  },
  {
    slug: "foundation-repair",
    nav: "Foundation Repair & Structural Leveling",
    title: "Foundation Repair & Structural Leveling",
    card: "Underpinning, house lifting and leveling, concrete restoration, historic and coastal foundation repair, and crawlspace structural repairs.",
    intro: "From targeted repairs to complete foundation replacement, we design and build site-specific solutions based on the existing foundation, structural loads, soils, drainage and settlement patterns — not a one-size-fits-all system.",
    chance: true,
    sections: [
      {
        h: "Underpinning & Stabilization",
        p: "Underpinning strengthens or stabilizes an existing foundation by improving its support or transferring loads to more suitable bearing soils. Our methods include helical piers, micropiles, drilled piers and caissons, conventional concrete underpinning, footing extensions and grade beams, and compaction grouting where appropriate. Depending on the design, vertical piers may be combined with tiebacks or soil nails to address lateral movement. We work with structural and geotechnical engineers as required.",
        list: ["Helical piers", "Micropiles", "Caissons & drilled piers", "Conventional concrete underpinning", "Footing extensions & grade beams", "Compaction grouting"],
        photoId: "SVC-REPAIR-02", photo: "Helical pier installation at an excavated footing — equipment + crew"
      },
      {
        h: "House Lifting & Leveling",
        p: "Signs of differential settlement include uneven floors, cracks in drywall or stucco, sticking doors and windows, and separation at cabinets, countertops or chimneys. We specialize in lifting and leveling both slab-on-grade and raised wood-floor structures — using hydraulic jacks with installed underpinning, grouting to fill voids and assist in lifting slabs, and temporary shoring with adjusted or replaced posts and piers. Our objective is to improve elevations and restore support while minimizing damage to the existing home.",
        list: ["House lifting & leveling", "Slab foundation leveling", "Raised foundation leveling", "Interior floor leveling"],
        photoId: "SVC-REPAIR-03", photo: "House lifting in progress — hydraulic jacks / temporary shoring"
      },
      {
        h: "Foundation Repair & Restoration",
        p: "Foundation deterioration may result from age, moisture, soil movement, corrosion or inadequate construction. Repair methods include epoxy crack injection, carbon fiber reinforcement, concrete deterioration repair, reinforced concrete grade beams, waterproofing, and partial or complete foundation replacement where appropriate. Older homes may contain original stone foundations or shallow footings — we evaluate these systems and recommend targeted restoration, replacement with reinforced concrete, or improved interior support. Coastal properties are particularly susceptible to concrete deterioration and reinforcing steel corrosion; we provide restoration, protective systems and structural reinforcement.",
        list: ["Epoxy crack injection", "Carbon fiber reinforcement", "Concrete restoration", "Historic & older foundation restoration", "Coastal foundation repair", "Foundation replacement"]
      },
      {
        h: "Crawlspace & Structural Repairs",
        p: "We repair and improve existing crawlspaces for structural support, seismic connections, ventilation and moisture conditions. Common repairs include replacing posts bearing directly on dirt, stone or brick; installing proper concrete pier blocks; girder repairs; adjusting floor elevations; removing debris; and improving clearance between soil and wood. We also evaluate and repair deck support posts and exterior structural supports.",
        list: ["Post & pier repair and replacement", "Additional interior structural support", "Girder repairs", "Crawlspace excavation & access improvements", "Earth-to-wood contact corrections", "Deck & exterior structural support repairs"]
      }
    ],
    faqs: [
      { q: "Do I need to underpin the entire home?", a: "Not always. Targeted underpinning may be appropriate where movement is concentrated. The scope depends on the existing foundation, loads and site conditions." },
      { q: "Can my home be made perfectly level?", a: "Our objective is to improve elevations and support while limiting damage to existing finishes and framing. The achievable lift varies by property." },
      { q: "What causes foundation settlement?", a: "Potential contributors include expansive soils, consolidation of fill material, shallow foundations, poor drainage and hillside movement. We identify the contributing conditions before recommending repairs." },
      { q: "Can older stone foundations be repaired?", a: "Depending on condition, targeted repairs or replacement with reinforced concrete may be appropriate. We have decades of experience with the Central Coast's older and historic homes." }
    ]
  },
  {
    slug: "seismic-retrofitting",
    nav: "Seismic & Earthquake Retrofitting",
    title: "Seismic & Earthquake Retrofitting",
    card: "Foundation bolting, cripple wall bracing, shear paneling and structural connections that help older homes withstand earthquakes.",
    intro: "Many older Central Coast homes were built before modern seismic requirements. Inadequate connections between the foundation and the wood-framed structure increase vulnerability to earthquake damage — seismic retrofitting improves these connections and helps reduce the risk of structural displacement.",
    sections: [
      {
        h: "Retrofit Services",
        p: "We evaluate existing construction and recommend retrofit measures appropriate for each structure. Services include foundation anchor bolts, retrofit brackets, cripple wall bracing and shear paneling, post and pier seismic strapping, hold-downs and other structural connections.",
        list: ["Foundation bolting", "Foundation retrofit brackets", "Cripple wall bracing", "Shear paneling", "Post & pier seismic strapping", "Hold-downs & structural connections"],
        photoId: "SVC-SEISMIC-02", photo: "Retrofit close-up: anchor bolts / cripple wall bracing in a crawlspace"
      },
      {
        h: "Evaluating Existing Retrofits",
        p: "We evaluate existing retrofit work as well as missing connections. Older portions of a home may require upgrades even when newer additions already have appropriate hardware. Post connections are evaluated at both the beam and the concrete pier block — existing straps are not necessarily adequate simply because they are present."
      },
      {
        h: "Earthquake Brace + Bolt (EBB) Program",
        p: "We participate in the Earthquake Brace + Bolt (EBB) program, which can provide eligible homeowners assistance toward the cost of a code-compliant seismic retrofit. We can help you determine whether your home qualifies and complete the retrofit to program requirements."
      }
    ],
    faqs: [
      { q: "Does my home need a seismic retrofit?", a: "Homes built before modern seismic codes — especially those with raised foundations, cripple walls or unbolted sill plates — often benefit from retrofitting. We evaluate the existing connections and recommend only what your structure actually needs." },
      { q: "My home has some retrofit hardware already. Is it enough?", a: "Not necessarily. We regularly find older portions of homes that need upgrades even where newer additions have proper hardware, and existing straps that are inadequate for the loads involved. An evaluation tells you where you stand." },
      { q: "What is the Earthquake Brace + Bolt program?", a: "EBB is a program that helps eligible homeowners pay for code-compliant seismic retrofits of qualifying houses. We participate in the program and can complete retrofits to its requirements." }
    ]
  },
  {
    slug: "retaining-walls-hillside",
    nav: "Retaining Walls & Hillside Stabilization",
    title: "Retaining Walls & Hillside Stabilization",
    card: "Retaining wall construction and repair, landslide remediation, soil nails, tiebacks and deep foundation-supported stabilization systems.",
    intro: "Hillside properties present unique challenges — soil movement, erosion, drainage and slope stability can affect foundations, retaining walls and structures throughout a property. We design and build stabilization solutions appropriate for the site, coordinating with geotechnical and structural engineers as required.",
    sections: [
      {
        h: "Retaining Walls",
        p: "We provide construction, repair, replacement and stabilization of retaining walls, including walls requiring deep foundation support or additional lateral restraint. Capabilities include reinforced concrete walls, drilled pier and caisson-supported walls, soil nails, tiebacks, and retaining wall drainage and waterproofing. Each project is evaluated on soil conditions, wall height, surrounding structures, accessibility and drainage. Leaning, cracked or displaced walls can also affect driveways and nearby foundations — repair options are evaluated alongside drainage and the need for lateral restraint.",
        list: ["Retaining wall construction", "Retaining wall repair & replacement", "Reinforced concrete retaining walls", "Caisson-supported retaining walls", "Retaining wall stabilization"]
      },
      {
        h: "Hillside & Slope Stabilization",
        p: "Our capabilities include shallow landslide remediation, excavation and recompaction, grading and benching, soil nails, tiebacks and earth anchors, and deep foundation-supported stabilization systems. Our limited-access equipment lets us work on steep and confined hillside sites that conventional equipment cannot reach.",
        list: ["Landslide remediation", "Soil nails", "Tiebacks & earth anchors", "Deep foundation stabilization systems", "Excavation & benching", "Grading & recompaction", "Soil stabilization"],
        photoId: "SVC-WALLS-02", photo: "Hillside stabilization or caisson-supported retaining wall under construction"
      }
    ],
    faqs: [
      { q: "How do I know if my retaining wall is failing?", a: "Leaning, rotating or bowing walls, cracking or separation, horizontal displacement, and recurring movement after heavy rainfall are all signs worth evaluating. Early repair is usually far less costly than replacement after failure." },
      { q: "Do hillside repairs require an engineer?", a: "Many do. We design and coordinate with geotechnical and structural engineers as required, and can help manage soils reports and permitting as part of the project." },
      { q: "Can you work on steep or hard-to-access slopes?", a: "Yes — limited-access work is one of our specialties. Our company-owned specialized equipment is built for confined spaces, steep hillsides and work adjacent to existing structures." }
    ]
  },
  {
    slug: "drainage-waterproofing",
    nav: "Drainage & Waterproofing",
    title: "Drainage & Waterproofing",
    card: "French drains, surface and storm drainage, foundation waterproofing, sump pumps and crawlspace moisture control.",
    intro: "Proper drainage is essential to long-term foundation performance. Excessive moisture contributes to soil movement, concrete deterioration, wood decay and pressure behind retaining walls. We evaluate grading, roof drainage, crawlspace moisture and site conditions to identify practical improvements.",
    sections: [
      {
        h: "Drainage Systems",
        p: "Solutions may include French drains, surface and storm drains, subsurface drainage, grading improvements, gutter and downspout collection, positive grading and sump pump systems. We also consider irrigation, blocked vents and standing water. Persistent water problems may require geotechnical evaluation.",
        list: ["Foundation drainage", "French drains", "Surface drains", "Storm drainage systems", "Subsurface drainage", "Gutter & downspout collection", "Positive grading", "Sump pump systems"],
        photoId: "SVC-DRAIN-02", photo: "French drain / drainage system installation along a foundation"
      },
      {
        h: "Waterproofing",
        p: "We provide foundation waterproofing and retaining wall waterproofing as part of repairs, new construction and standalone moisture-control projects.",
        list: ["Foundation waterproofing", "Retaining wall waterproofing"]
      },
      {
        h: "Crawlspace Moisture Control",
        p: "Ventilation is one component of moisture management and should be considered alongside drainage and other sources of moisture. Where appropriate, drainage improvements may be followed by monitoring and ventilation upgrades, including moisture-controlled fans.",
        list: ["Crawlspace ventilation", "Crawlspace fan installation", "Moisture-controlled ventilation", "Crawlspace moisture mitigation"]
      }
    ],
    faqs: [
      { q: "Why does drainage matter for my foundation?", a: "Excess moisture can cause soil movement, concrete deterioration, wood decay and added pressure behind retaining walls. Many foundation problems we repair have a drainage problem behind them — correcting it protects the repair." },
      { q: "Is a crawlspace fan all I need for moisture problems?", a: "Ventilation is one component of moisture management. We evaluate grading, roof drainage discharge, irrigation and other sources of moisture, because a fan alone rarely solves a drainage problem." },
      { q: "What are the signs of a drainage problem?", a: "Standing water in the crawlspace, damp soil beneath the home, musty odors, water collecting around the foundation, grading that slopes toward the house, and white mineral deposits on concrete are all common indicators." }
    ]
  },
  {
    slug: "new-construction-deep-foundations",
    nav: "New Construction & Deep Foundations",
    title: "New Construction & Deep Foundations",
    card: "New residential foundations, ADU foundations, helical piles, micropiles, caissons, limited-access drilling and specialty construction.",
    intro: "We build new residential foundations, foundations for additions and ADUs, and specialized foundation systems for challenging sites — including deep foundations where conventional shallow systems are not suitable. We coordinate with contractors, architects and engineers to build to project-specific design requirements.",
    chance: true,
    sections: [
      {
        h: "New Construction",
        p: "Capabilities include new residential construction, new foundation construction, ADU foundations, foundations for additions and remodels, reinforced concrete foundations, concrete footings and grade beams, and specialty equipment foundations such as generator and electrical equipment pads.",
        list: ["New residential construction", "New foundation construction", "ADU foundations", "Foundations for additions & remodels", "Reinforced concrete foundations", "Concrete footings & grade beams", "Specialty equipment foundations"]
      },
      {
        h: "Deep Foundation Systems",
        p: "Deep foundations support new construction, additions and other structures where shallow foundations are not suitable. Our capabilities include helical piles, micropiles, drilled piers and caissons — including limited-access installations — plus helical pile load testing.",
        list: ["Helical piles", "Micropiles", "Caissons & drilled piers", "Helical pile load testing"]
      },
      {
        h: "Limited-Access & Specialty Drilling",
        p: "We specialize in limited-access drilling, performing foundation and geotechnical work in areas conventional drilling equipment cannot reach: confined spaces, hillside properties, adjacent to existing structures, and inside homes when necessary. We also perform exploratory drilling and soil sampling in coordination with geotechnical engineers.",
        list: ["Limited-access drilling", "Interior drilling", "Geotechnical exploratory drilling", "Soil sampling"],
        photoId: "SVC-NEWCON-02", photo: "Limited-access drill rig working in a confined space or inside a structure"
      },
      {
        h: "Commercial, Agricultural & Winery Construction",
        p: "While our primary focus is residential, we also perform commercial, agricultural and winery projects — structural repairs and specialty construction built with the same company-owned equipment and crews."
      }
    ],
    faqs: [
      { q: "What are helical piers and how do they work?", a: "Helical piers are steel shafts with helical plates that are mechanically advanced into suitable bearing soil. They support existing foundations in repairs and serve as deep foundations for new construction. We are a CHANCE® Certified Installer and perform helical pile load testing." },
      { q: "Do you work with our general contractor or engineer?", a: "Yes — we regularly work with general contractors, architects, and structural and geotechnical engineers, and we install deep foundation systems to project-specific design requirements." },
      { q: "Can you build on a difficult or tight-access site?", a: "That's our specialty. Our company-owned limited-access equipment installs caissons, micropiles and helical piles in confined spaces, on hillsides and adjacent to existing structures." }
    ]
  }
];

export const capabilities = [
  "Design/Build services",
  "Engineering coordination",
  "Geotechnical & soils report coordination",
  "Permitting assistance",
  "Specialized company-owned equipment",
  "Limited-access construction",
  "Working with engineers, architects & general contractors"
];
