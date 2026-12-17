// News cards.
// To replace a photo, keep the file name and put the new file in src/assets/images/.

import portCoverageImage from '../assets/images/news-1-port-coverage.jpg';
import partnershipImage from '../assets/images/news-2-parts-partnership.jpg';
import recruitmentImage from '../assets/images/news-3-crew-recruitment.jpg';

export const NEWS = [
  {
    image: portCoverageImage,
    width: 480,
    height: 270,
    alt: 'Container ships moored at a busy port',
    meta: 'Port News',
    title: 'EL GHAWY Expands Port Coverage',
    text: 'Our network of port services continues to grow, helping partners plan calls across more locations.',
    label: 'about EL GHAWY expands port coverage',
  },
  {
    image: partnershipImage,
    width: 800,
    height: 534,
    alt: 'Warehouse aisles with stored goods on shelves',
    meta: 'Company News',
    title: 'New Spare Parts Partnership',
    text: 'A new partnership strengthens our spare parts supply for ship owners and engineering teams.',
    label: 'about the new spare parts partnership',
  },
  {
    image: recruitmentImage,
    width: 800,
    height: 600,
    alt: 'Container ship deck loaded with containers at sea',
    meta: 'Crew News',
    title: 'Crew Recruitment Program 2026',
    text: 'Our crew recruitment program focuses on matching qualified seafarers with international vessel needs.',
    label: 'about the crew recruitment program 2026',
  },
];
