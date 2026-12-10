import { createContext, ReactNode, useContext, useMemo, useState } from 'react';

import { initialMedicines, initialWaterLogs, WATER_GOAL_ML } from '@/data/mock';
import { Medicine, WaterLog } from '@/types';
import { nowAsHHMM } from '@/utils/water';

type NewMedicine = Omit<Medicine, 'id' | 'taken'>;

type EmDiaContextData = {
  waterLogs: WaterLog[]; // do mais recente ao mais antigo
  medicines: Medicine[]; // ordenados por horário
  waterGoal: number;
  waterTotal: number;
  nextMedicine: Medicine | undefined;
  addWater: (ml: number) => void; // RF01-RF04
  addMedicine: (data: NewMedicine) => void; // RF05
  markAsTaken: (id: string) => void; // RF07-RF08
};

const EmDiaContext = createContext<EmDiaContextData | null>(null);

const byTimeAsc = (a: Medicine, b: Medicine) => a.time.localeCompare(b.time);
const byTimeDesc = (a: WaterLog, b: WaterLog) => b.time.localeCompare(a.time);

let waterIdCounter = 0;
function createWaterId(): string {
  waterIdCounter += 1;
  return `w-${Date.now()}-${waterIdCounter}`;
}

export function EmDiaProvider({ children }: { children: ReactNode }) {
  // TODO (etapa 5): carregar/salvar com AsyncStorage e reiniciar o dia (RF09 e RF10).
  const [waterLogs, setWaterLogs] = useState<WaterLog[]>(
    [...initialWaterLogs].sort(byTimeDesc),
  );
  const [medicines, setMedicines] = useState<Medicine[]>(
    [...initialMedicines].sort(byTimeAsc),
  );

  const value = useMemo<EmDiaContextData>(() => {
    // O total é derivado da lista para evitar ficar desatualizado.
    const waterTotal = waterLogs.reduce((sum, log) => sum + log.ml, 0);
    const nextMedicine = medicines.find((m) => !m.taken);

    return {
      waterLogs,
      medicines,
      waterGoal: WATER_GOAL_ML,
      waterTotal,
      nextMedicine,
      addWater: (ml) => {
        if (!Number.isFinite(ml) || ml <= 0) return;
        setWaterLogs((prev) =>
          [{ id: createWaterId(), ml, time: nowAsHHMM() }, ...prev].sort(
            byTimeDesc,
          ),
        );
      },
      addMedicine: (data) =>
        setMedicines((prev) =>
          [...prev, { ...data, id: String(Date.now()), taken: false }].sort(
            byTimeAsc,
          ),
        ),
      markAsTaken: (id) =>
        setMedicines((prev) =>
          prev.map((m) => (m.id === id ? { ...m, taken: true } : m)),
        ),
    };
  }, [waterLogs, medicines]);

  return (
    <EmDiaContext.Provider value={value}>{children}</EmDiaContext.Provider>
  );
}

export function useEmDia(): EmDiaContextData {
  const ctx = useContext(EmDiaContext);
  if (!ctx) {
    throw new Error('useEmDia deve ser usado dentro de <EmDiaProvider>');
  }
  return ctx;
}
