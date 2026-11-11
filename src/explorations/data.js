// Shared, factual content for the four homepage design explorations.
// Copy is taken from the existing site content; nothing here is invented.
export const img = (name) => `/images/${name}.webp`;

export const NAV = [
  ['Products', '/products/'],
  ['Services', '/services/'],
  ['Industries', '/sectors/'],
  ['Resources', '/resources/'],
  ['About', '/about/'],
];

export const PHONE = '587-818-5015';
export const PHONE_HREF = 'tel:+15878185015';
export const EMAIL = 'sales@centerfieldsupply.ca';

export const CATEGORIES = [
  { name: 'Pipeline Integrity', short: 'Pipeline', text: 'Protect the pipe through demanding trench conditions.', examples: ['CenterShield™ rockguard', 'SaddleTech™ bag weights', 'Pipe supports', 'Sandbags'], href: '/products/pipeline-integrity/', image: 'x/st-013', alt: 'SaddleTech bag weights set over a pipeline' },
  { name: 'Big League Bentonite™', short: 'Bentonite', text: 'Choose the right bentonite for drilling, sealing or containment.', examples: ['Granular and powder sodium bentonite', 'Trench breakers', 'Ditch plugs', 'HDD'], href: '/pipeline-integrity/bentonite/', image: 'bentonite-supply', alt: 'Palletized bentonite bags loaded for project delivery' },
  { name: 'Environmental', short: 'Environmental', text: 'Manage erosion, sediment and vegetation establishment.', examples: ['AquaRockBag®', 'Erosion control blankets', 'Coir and jute', 'Silt fence', 'Hydraulic mulch', 'Native seed'], href: '/products/environmental/', image: 'arb', alt: 'Filled AquaRockBag units staged for erosion protection' },
  { name: 'Reinforcement & Stabilization', short: 'Reinforcement', text: 'Build a stronger foundation for slopes and working surfaces.', examples: ['Geogrid', 'Combi-Grid', 'Woven and nonwoven geotextiles', 'Geocell', 'Gabion baskets'], href: '/products/stabilization/', image: 'category-reinforcement', alt: 'Close-up of geogrid reinforcement material' },
  { name: 'Water Control & Drainage', short: 'Water', text: 'Move water where the project needs it.', examples: ['Pumps and hoses', 'CSP and couplers', 'HDPE', 'Flume pipe', 'Weeping tile'], href: '/products/water-control-drainage/', image: 'category-water', alt: 'Corrugated steel culverts staged in a supply yard' },
  { name: 'Specialty Containment', short: 'Containment', text: 'Manage liquids, spills and containment requirements.', examples: ['Tanks', 'Spill and drip trays', 'HDPE and LLDPE liners', 'GCL liners'], href: '/products/containment/', image: 'category-containment', alt: 'Geomembrane liner installed across a containment area' },
  { name: 'Down Hole', short: 'Down Hole', text: 'Support drilling and subsurface work.', examples: ['MixOff', 'Lost circulation materials', 'HDD bentonite'], href: '/products/downhole/', image: 'category-downhole', alt: 'Lost circulation material bags' },
  { name: 'Construction & Safety', short: 'Construction', text: 'Keep active work areas visible and organized.', examples: ['T-posts', 'Survey lath', 'Snow fence', 'Safety fence'], href: '/products/construction-safety/', image: 'x/s-civil', alt: 'Excavator and dozer working on an active construction site' },
];

export const FEATURED = [
  { name: 'AquaRockBag®', kind: 'Erosion and scour protection', text: 'Flexible, stone-filled erosion and scour protection for shorelines, waterways, bridges and culverts.', points: ['Shoreline stabilization', 'Bridge and culvert scour protection', 'Temporary and permanent protection'], formats: ['Prime: Virgin HDPE, up to 8T', 'Max: Virgin HDPE, up to 14T', 'Bio: Coir, 1T'], href: '/products/aquarockbag/', image: 'hero', alt: 'Crews placing a filled AquaRockBag at Elora Gorge', tag: 'Exclusive Canadian distribution' },
  { name: 'Big League Bentonite™', kind: 'Sodium bentonite', text: 'Sodium bentonite for drilling, environmental sealing, construction and containment.', points: ['Trench breakers and ditch plugs', 'Drilling and HDD', 'Sealing and containment'], formats: ['50 lb bags', 'Bulk bags and bulk supply', 'Multiple grades and sizing options'], href: '/pipeline-integrity/bentonite/', image: 'catalogue-bentonite-0', alt: 'Big League Bentonite product', tag: 'Product selection and delivery planning' },
  { name: 'CenterShield™', kind: 'Pipeline rockguard', text: 'Pipeline protection to help reduce damage from surrounding rock and challenging trench conditions.', points: ['Pipeline protection', 'Rocky trench conditions', 'Product selection and field planning'], formats: [], href: '/pipeline-integrity/centershield-rockguard/', image: 'centershield', alt: 'Pipeline construction in a snow-covered landscape', tag: 'Pipeline integrity' },
  { name: 'SaddleTech™', kind: 'Pipeline bag weights', text: 'Pipeline buoyancy control supported by product selection, filling and installation coordination.', points: ['Pipeline buoyancy control', 'Bag filling coordination', 'Installation planning'], formats: [], href: '/pipeline-integrity/saddletech-bag-weights/', image: 'x/prod-saddletech', alt: 'A SaddleTech bag weight ready for installation', tag: 'Pipeline integrity' },
  { name: 'Hydrotex® Mat', kind: 'Concrete mat systems', text: 'Fabric-formed concrete mat systems for erosion and scour protection. Discuss the mat type and application requirements with our team.', points: ['Erosion protection', 'Scour protection', 'Concrete lining applications'], formats: [], href: '/products/hydrotex-mat/', image: 'x/s-erosion', alt: 'Shoreline erosion at the water’s edge', tag: 'Erosion and scour protection', contextImage: true },
];

export const INDUSTRIES = [
  { name: 'Oil & Gas', text: 'Pipeline integrity, environmental products and practical supply support.', href: '/sectors/oil-gas/', image: 'centershield', categories: [0, 1, 5] },
  { name: 'Pipeline', text: 'Protection, buoyancy control and material selection for demanding trench conditions.', href: '/sectors/pipeline/', image: 'x/s-trench', categories: [0, 1, 6] },
  { name: 'Civil Earthworks', text: 'Geosynthetics, stabilization and erosion control for the realities of the site.', href: '/sectors/civil-earthworks/', image: 'x/s-earthworks', categories: [2, 3, 4] },
  { name: 'Mining', text: 'Containment, environmental supply and site stability support.', href: '/sectors/mining/', image: 'x/s-mining', categories: [1, 3, 5] },
  { name: 'Forestry', text: 'Erosion control, vegetation establishment and support for remote work.', href: '/sectors/forestry/', image: 'x/s-forestry', categories: [2, 3] },
  { name: 'Rail', text: 'Reinforcement, drainage and environmental product options for infrastructure work.', href: '/sectors/rail/', image: 'x/s-rail', categories: [2, 3, 4] },
];

export const SERVICES = [
  { name: 'Dust Control', text: 'Application for roads, leases, rights-of-way, soil piles and active work sites.', href: '/services/dust-control/' },
  { name: 'Bag Weight, Meter Bag & AquaRockBag® Filling', text: 'Filling support matched to the bag format, material and project requirements.', href: '/services/filling/' },
  { name: 'Hydroseeding, Heliseeding & Broadcast Seeding', text: 'Vegetation establishment for disturbed, remote and difficult-to-access sites.', href: '/services/hydroseeding-heliseeding/' },
  { name: 'Mobile Concrete', text: 'Third-party supplied mobile concrete, coordinated to project requirements.', href: '/services/concrete/' },
  { name: 'Install Coordination', text: 'Connect product requirements, logistics and installation planning.', href: '/services/install-coordination/' },
  { name: 'Rentals', text: 'Generators and heaters for project needs.', href: '/services/rentals/' },
  { name: 'Environmental Consultations', text: 'Discuss site conditions, erosion and sediment control, and practical product options.', href: '/services/environmental-consultations/' },
];

export const PROOF = [
  { figure: '200,000', label: 'Bags of bentonite coordinated', note: 'Historical project supply' },
  { figure: '140+', label: 'Years of combined industry experience', note: 'Pipeline, environmental, civil, geosynthetics and supply chain' },
  { figure: 'Field + technical', label: 'Support', note: 'From product selection through delivery' },
];

export const PILLARS = [
  ['Proof', 'Technical information, testing and real-world evidence you can stand behind.'],
  ['Practicality', 'Solutions grounded in what will actually work for the site, schedule and project.'],
  ['Partnership', 'Dependable support from the first request through project execution.'],
];

export const SPEC_STEPS = [
  'Comparing product options and technical requirements',
  'Identifying practical alternatives when the standard approach isn’t the best fit',
  'Helping teams understand application, availability and lead times',
  'Supporting communication between technical, procurement and field teams',
  'Staying involved through sourcing and delivery',
];

export const CASES = [
  { name: 'Elora Gorge', place: 'Ontario', title: 'Scour protection. A stronger foundation.', text: 'AquaRockBag® scour-pool protection for a low-level bridge rehabilitation.', note: 'Draft case study · Review copy', href: '/case-studies/elora-gorge/', image: 'elora-field', alt: 'Excavator and crews placing AquaRockBag units at the Elora Gorge bridge' },
  { name: 'Kemano T2', place: 'British Columbia', title: 'A challenging site. A practical approach.', text: 'A site-specific soil-building approach to revegetating rock shavings.', note: 'Draft case study · Delivered by Centerfield team members operating under another company name at the time.', href: '/case-studies/kemano-t2/', image: 'kemano', alt: 'Remote revegetation work at Kemano T2 in British Columbia' },
];

export const RESOURCES = [
  { name: 'AquaRockBag® brochure', file: 'arb-brochure.pdf', cover: 'arb-brochure-cover', type: 'Brochure' },
  { name: 'Product overview', file: 'product-overview.pdf', cover: 'product-overview-cover', type: 'Overview' },
  { name: 'Environmental services overview', file: 'services-overview.pdf', cover: 'services-overview-cover', type: 'Overview' },
];

export const COPY = {
  tagline: 'Nothing gets past Centerfield.',
  h1a: 'Field-proven materials.',
  h1b: 'Project-ready support.',
  intro: 'Geosynthetics, environmental supply and pipeline integrity solutions. Practical expertise from specification to site.',
  products: 'Know what you need? Start here. Working through the options? We’ll help you get to the right solution faster.',
  specTitle: 'The right solution has to work beyond the page.',
  spec1: 'Infrastructure teams make high-stakes decisions based on specifications. Real project conditions add another layer.',
  spec2: 'Availability. Installation. Weather. Access. Schedules. Centerfield helps you look at the full picture before the product gets to site.',
  arbGuide: 'Project-specific application and environmental guidance is included at no additional cost. We review site conditions, suitable available or off-spec fill, quantities and product options.',
  arbFine: 'Materials, filling, delivery and installation are quoted separately.',
  services: 'Practical support for project execution, site stability and reclamation. Talk to us about availability for your project location.',
  coverage: 'Project support across Alberta, British Columbia and Saskatchewan. Environmental specialty products supplied Canada-wide.',
  team: 'Practical experience across pipeline, environmental, civil, geosynthetics and supply chain. Our team connects product selection, technical requirements and the realities of the field.',
  team2: 'Start with Tiffany, our general manager and main contact. Dustin and Mark are shareholders.',
  partner: 'We work in partnership with Aseniwuche Environmental Corporation (AEC) and Gitxsan, connecting project support with Indigenous relationships.',
  quote: 'Have a product in mind or need help determining the right solution? Share a few details and we’ll help you work through the options.',
  land: 'Centerfield acknowledges we are privileged to live and work on Treaty 8 territory and extends respect to all original caretakers of these lands.',
  address: ['9401 125 St, Unit 101', 'Grande Prairie, AB T8W 0M3'],
};
