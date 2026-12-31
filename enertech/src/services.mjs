/*
 * Service pages (site/services/<slug>.html) are generated from this file by build.mjs,
 * so every page keeps the same structure. Edit the wording here, then run `node build.mjs`.
 *
 * group: 'lifecycle' services are listed in project order and link to the previous / next stage.
 *        'support' services run alongside every stage.
 * Text is HTML: write & as &amp;.
 */
export const services = [
  {
    slug: 'concept-and-feed', group: 'lifecycle',
    title: 'Concept &amp; FEED', heading: 'Settle the big decisions before they get expensive',
    description: 'Feasibility, concept and front-end engineering design (FEED) studies, cost estimates and early safety input from EnerTech Synergies in Aberdeen.',
    lead: 'We take an idea, a site problem or a regulatory driver and turn it into a defined scope with a cost, a risk picture and a route to approval.',
    img: 'team-workshop', alt: 'Engineering team working through drawings around a table', w: 1600, h: 1200,
    scope: [
      ['Studies', ['Feasibility and concept studies', 'Front-end engineering design (FEED)', 'Conceptual process design', 'Site assessment and site selection']],
      ['Cost and schedule', ['Cost estimation', 'Cost, time and resource (CTR) sheets', 'Economic analysis']],
      ['Safety and consent', ['HAZOP attendance and hazard identification', 'Environmental impact assessment', 'Permitting and regulatory guidance', 'Design dossiers for planning approval']],
    ],
    outputs: ['Process flow diagrams and P&amp;IDs', 'Equipment specifications', 'RIBA design reports', 'Geotechnical analysis reports', 'Cost estimate and CTRs'],
    work: ['FEED study of the underground piping system for a geothermal project', 'HAZOP of an onshore carbon capture project', 'Engineering support for development of a new electrolyser'],
  },
  {
    slug: 'detailed-design', group: 'lifecycle',
    title: 'Detailed design', heading: 'Every discipline, designed together and ready to build',
    description: 'Multidiscipline detailed design: process, piping, mechanical, civil, structural, subsea, electrical, control and instrumentation, with fabrication drawings and calculations.',
    lead: 'Process, piping, mechanical, civil, structural and electrical engineers work on one model, so clashes are found on screen and not in the yard. We design for easy fabrication, transport, lifting and installation.',
    img: 'infrastructure', alt: 'Engineer in high-visibility jacket reviewing a design on site', w: 1600, h: 1200, pos: '30% 30%',
    scope: [
      ['Process, piping and mechanical', ['PFDs, P&amp;IDs and process simulation', 'Pipe sizing, layout and stress analysis', 'Rotating and static equipment', 'Pressure vessels and PED calculations']],
      ['Civil, structural and subsea', ['Substructures, superstructures and foundations', 'Lifting structures, padeyes and rigging', 'Subsea protection structures, mudmats and frames', 'Support for classification society approval']],
      ['Electrical, control and instrumentation', ['Motor and power schematics', 'Instrument loops and hook-ups', 'DCS, PLC and SCADA interfaces', 'Safety instrumented systems and SIL']],
    ],
    outputs: ['General arrangement and fabrication drawings', 'Piping isometrics', 'Calculation packages', 'Coordinated 3D models', 'Loop, interconnection and schematic diagrams'],
    work: ['Walkway and staircase system modification on an FPSO', 'Conductor guide design with fatigue assessment to DNV-RP-C203', 'Equipment skid frame and lifting design', 'Piles, raft and isolated footings for an onshore renewable gas plant'],
  },
  {
    slug: 'procurement', group: 'lifecycle',
    title: 'Procurement', heading: 'The right equipment, from the right vendor, when the site needs it',
    description: 'Procurement management for energy and infrastructure projects: vendor selection, bid evaluation, purchase orders, expediting, vendor documents and factory acceptance testing.',
    lead: 'The engineers who wrote the specification evaluate the bids, review the vendor drawings and attend the tests. Nothing gets lost between the design office and the purchase order.',
    img: 'workforce', alt: 'Two engineers in hard hats reviewing drawings at a process plant', w: 1600, h: 800,
    scope: [
      ['Sourcing', ['Vendor selection', 'Technical bid evaluation and quote comparison', 'Materials procurement', 'Locally available materials where possible']],
      ['Order management', ['Purchase orders', 'Expediting', 'Fabricator management', 'Vendor engagement']],
      ['Verification', ['Vendor document review', 'Approval of manufacturer-supplied products', 'Factory acceptance test (FAT) attendance', 'Fabrication and yard test attendance']],
    ],
    outputs: ['Technical bid evaluations', 'Purchase orders', 'Reviewed vendor documentation', 'Test and inspection attendance'],
    work: ['Vendor engagement on an onshore civil and structural package', 'Design input and DNV approval of a mud separator unit', 'Supervision of NORDLOCK washer fatigue testing'],
  },
  {
    slug: 'fabrication-and-construction', group: 'lifecycle',
    title: 'Fabrication &amp; construction', heading: 'Engineers who stay with the job through the yard and onto site',
    description: 'Fabrication support, shop surveillance, QA/QC, LOLER inspection, work packs, lifting plans and offshore construction support from EnerTech Synergies.',
    lead: 'We manage fabricators, inspect the work and answer site questions quickly. Our surveyors hold CSCS cards for onshore sites and BOSIET certificates for offshore.',
    img: 'laser-scanning', alt: 'Interior steelwork of an industrial facility', w: 1600, h: 1200,
    scope: [
      ['Fabrication', ['Fabrication support', 'Shop surveillance and yard visits', 'QA/QC', 'Approved fabricator network']],
      ['Construction and installation', ['Work pack preparation', 'Site management support', 'TQ and SQ responses', 'Offshore construction support']],
      ['Safety and compliance', ['LOLER inspection', 'Lifting plans and lifting design', 'CDM support', 'Site attendance and structural inspection reports']],
    ],
    outputs: ['Construction work packs', 'Lifting plans', 'Inspection reports', 'Technical and site query responses'],
    work: ['Bolted replacement of secondary deck steel, walkways, handrails and gratings offshore', 'Strengthening and replacement of corroded laydown area steel', 'Coordination with fabricators and offshore construction queries', 'Replacement of corroded roofs on living quarters containers'],
  },
  {
    slug: 'completions-and-commissioning', group: 'lifecycle',
    title: 'Completions &amp; commissioning', heading: 'A clean handover, with the paperwork to prove it',
    description: 'Mechanical completion, pre-commissioning, commissioning support and handover dossiers for energy and infrastructure projects.',
    lead: 'We bring systems from construction complete to ready for operation, and hand over a dossier your operations team can use from day one.',
    img: 'oil-gas', alt: 'Aerial view of an offshore platform', w: 1600, h: 1200,
    scope: [
      ['Completion', ['Mechanical completion', 'Pre-commissioning', 'As-built checks by laser scan']],
      ['Commissioning', ['Commissioning support', 'Control and instrumentation commissioning', 'Fire alarm and control systems']],
      ['Handover', ['Handover dossiers', 'Vendor documentation', 'As-built drawings and models']],
    ],
    outputs: ['Mechanical completion records', 'Handover dossier', 'As-built drawings', 'Updated P&amp;IDs'],
    work: ['Instrumentation and control engineering for fire alarm and control systems', 'Review and update of P&amp;IDs from red-line mark-ups'],
    note: 'Our associated company <a href="https://enertechcompletions.com/" target="_blank" rel="noopener">EnerTech Completions</a> specialises in this stage.',
  },
  {
    slug: 'operations-and-decommissioning', group: 'lifecycle',
    title: 'Operations &amp; decommissioning', heading: 'Keep the asset working, then retire it safely',
    description: 'Brownfield modifications, repair orders, asset integrity, decarbonisation and decommissioning engineering for onshore and offshore assets.',
    lead: 'Most assets need more engineering after start-up than before it. We modify, repair and extend them, cut their emissions, and plan their removal.',
    img: 'hero-offshore', alt: 'Offshore platform and wind farm at sunset', w: 1600, h: 1100, pos: '80% 50%',
    scope: [
      ['Modify and repair', ['Brownfield modifications', 'Repair orders, from inspection finding to installed fix', 'Structural and piping surveys', 'Capacity and technology upgrades']],
      ['Integrity and emissions', ['Digital asset integrity management', 'RFID tracking of critical equipment', 'Flare and power decarbonisation', 'Life extension assessment']],
      ['Decommission', ['Feasibility studies', 'Structural assessment of existing decks', 'Lifting plans for removal', 'Review of contractor designs']],
    ],
    outputs: ['Repair designs and CTRs', 'Structural assessments', 'Decommissioning feasibility reports', 'Lifting plans'],
    work: ['Offshore repair orders from MICD inspection reports', 'Repair solutions for cable support frames on an FPSO', 'Protection frame design against swinging loads'],
  },
  {
    slug: 'project-management', group: 'support',
    title: 'Project management &amp; controls', heading: 'One contract, one team, one schedule',
    description: 'EPC project management, project management consultancy (PMC) and project controls in Primavera P6, under an ISO 9001:2015 certified quality system.',
    lead: 'We manage the full engineering, procurement and construction cycle as a single point of responsibility, or act as your project management consultant.',
    img: 'office-event', alt: 'Project presentation in the EnerTech office in Aberdeen', w: 800, h: 600,
    scope: [
      ['Delivery', ['Complete EPC management', 'Project management consultancy (PMC)', 'Construction oversight']],
      ['Project controls', ['Primavera P6 planning', 'Cost control', 'Progress reporting', 'Risk management']],
      ['Quality', ['ISO 9001:2015 certified management system', 'Design checking and approval', 'Third-party design verification', 'CDM support']],
    ],
    outputs: ['P6 schedule', 'Cost and progress reports', 'Quality records'],
    work: ['Project management consultancy for six emergency response centres at oil terminals in India, in partnership with Falck Fire Consulting UK'],
  },
  {
    slug: 'simulation-and-rd', group: 'support',
    title: 'Simulation &amp; R&amp;D', heading: 'Prove it in the model before you build it',
    description: 'Finite element analysis, CFD and multiphysics simulation in Ansys, plus research and development for hydrogen, geothermal and well completion tools.',
    lead: 'Our R&amp;D team uses Ansys to test ideas that hand calculations cannot settle, and develops new tools and technology with partners and universities.',
    img: 'ansys-fea', alt: 'Ansys stress plot produced by EnerTech engineers', w: 800, h: 601, contain: true,
    scope: [
      ['Simulation', ['Finite element analysis (FEA), including nonlinear', 'Computational fluid dynamics (CFD)', 'Multiphysics', 'Hyperelastic, elasto-plastic and viscoelastic materials']],
      ['Research and development', ['Bespoke multidisciplinary design', 'Testing of new technologies', 'Hydrogen production, storage, compression and transport', 'Geothermal tools']],
      ['Well completion tools', ['Packer design: mechanical, hydraulic, inflatable and permanent', 'Downhole completion tools']],
    ],
    outputs: ['Analysis reports', '3D models and drawings', 'Test support'],
    work: ['Nonlinear analysis of a grouted jacket leg under broadside, stern and bow ship impact', 'Levelised cost of hydrogen modelling for an off-grid plant, presented at All-Energy 2025', 'Design of downhole completion tools'],
  },
];
