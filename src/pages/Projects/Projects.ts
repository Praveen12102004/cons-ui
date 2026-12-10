export interface ProjectItem {
  id: string;
  category: string;
  stage: string;
  title: string;
  specs: string;
  image: string;
  alt: string;
}

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'ramnad-residence',
    category: 'Residential',
    stage: 'In Progress',
    title: 'Ramanathapuram Town Residence',
    specs: '3,000 SQFT · EST. COMPLETION Q1 2027',
    image: '/images/project-residence.png',
    alt: 'Contemporary two-story residence in Ramanathapuram',
  },
  {
    id: 'rameshwaram-retail',
    category: 'Commercial',
    stage: 'Foundation Stage',
    title: 'Rameshwaram Retail Block',
    specs: '8,200 SQFT · EST. COMPLETION Q3 2027',
    image: '/images/project-retail.png',
    alt: 'Modern commercial retail complex in Rameshwaram',
  },
  {
    id: 'kilakarai-rowhouse',
    category: 'Renovation',
    stage: 'Finishing Stage',
    title: 'Kilakarai Row House',
    specs: '1,750 SQFT · EST. COMPLETION DEC 2026',
    image: '/images/project-rowhouse.png',
    alt: 'Renovated coastal row house in Kilakarai',
  },
];
