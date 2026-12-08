import { Medicine, WaterLog } from '@/types';

// Dados de teste do roteiro (fictícios).
export const WATER_GOAL_ML = 2000;

export const initialWaterLogs: WaterLog[] = [
  { id: 'w1', ml: 500, time: '12:00' },
  { id: 'w2', ml: 200, time: '11:00' },
  { id: 'w3', ml: 300, time: '09:00' },
  { id: 'w4', ml: 200, time: '07:00' },
]; // total: 1.200 ml

export const initialMedicines: Medicine[] = [
  {
    id: 'm1',
    name: 'Vitamina D',
    dose: '1.000 UI',
    quantity: '1 cápsula',
    time: '08:00',
    taken: true,
  },
  {
    id: 'm2',
    name: 'Losartana',
    dose: '50 mg',
    quantity: '1 comprimido',
    time: '14:00',
    taken: false,
  },
  {
    id: 'm3',
    name: 'Metformina',
    dose: '500 mg',
    quantity: '1 comprimido',
    time: '20:00',
    taken: false,
  },
];
