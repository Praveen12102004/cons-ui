export interface ServiceArea {
  id: string;
  town: string;
  role: string;
  note: string;
}

export const SERVICE_AREAS: ServiceArea[] = [
  {
    id: 'ramanathapuram',
    town: 'Ramanathapuram',
    role: 'Headquarters',
    note: 'Central engineering office, soil & structural desk, active town sites.',
  },
  {
    id: 'rameshwaram',
    town: 'Rameshwaram',
    role: 'Coastal Builds',
    note: 'Salt-resistant concrete mixes and commercial hospitality blocks.',
  },
  {
    id: 'kilakarai',
    town: 'Kilakarai',
    role: 'Homes & Renovations',
    note: 'Modern coastal row houses, structural upgrades, and interiors.',
  },
  {
    id: 'ervadi',
    town: 'Ervadi',
    role: 'Residential Plots',
    note: 'Turnkey family villas, boundary planning, and turnkey delivery.',
  },
];
