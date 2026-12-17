// Featured Spare Parts cards.
// To replace a photo, keep the file name and put the new file in src/assets/images/.

import engineImage from '../assets/images/parts-caterpillar-engine.jpg';
import pistonImage from '../assets/images/parts-piston.jpg';
import controlUnitImage from '../assets/images/parts-control-unit.jpg';

export const FEATURED_PARTS = [
  {
    image: engineImage,
    width: 1200,
    height: 801,
    alt: 'Engine room control panel with gauges and valves on a ship',
    title: 'Caterpillar Marine Engines',
    text: 'Support in sourcing and supplying parts for Caterpillar marine engines and related equipment.',
  },
  {
    image: pistonImage,
    width: 800,
    height: 600,
    alt: 'Cutaway view of engine gears and internal components',
    title: 'Pistons',
    text: 'Pistons and related internal engine components, supplied with careful checking before dispatch.',
  },
  {
    image: controlUnitImage,
    width: 800,
    height: 1261,
    alt: 'Industrial control panel with switches and push buttons',
    title: 'Control Units',
    text: 'Control units and panel components for engine and machinery monitoring and operation.',
  },
];
