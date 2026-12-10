import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { ActivityIndicator, AppState, View } from 'react-native';

import { initialMedicines, initialWaterLogs, WATER_GOAL_ML } from '@/data/mock';
import { colors } from '@/theme';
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
  resetDay: () => void; // RF10
};

// Dados salvos no aparelho (funciona sem internet)
type StoredState = {
  date: string; // "YYYY-MM-DD" do dia a que os registros pertencem
  waterLogs: WaterLog[];
  medicines: Medicine[];
};

const STORAGE_KEY = '@emdia:state';

const EmDiaContext = createContext<EmDiaContextData | null>(null);

const byTimeAsc = (a: Medicine, b: Medicine) => a.time.localeCompare(b.time);
const byTimeDesc = (a: WaterLog, b: WaterLog) => b.time.localeCompare(a.time);

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

let waterIdCounter = 0;
function createWaterId(): string {
  waterIdCounter += 1;
  return `w-${Date.now()}-${waterIdCounter}`;
}

// Data local de hoje, ex.: "2026-12-10"
function todayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

// Reiniciar o dia: apaga os registros de água e volta os remédios para
// "pendente". Os remédios cadastrados e seus horários continuam.
function resetMedicines(list: Medicine[]): Medicine[] {
  return list.map((m) => ({ ...m, taken: false }));
}

export function EmDiaProvider({ children }: { children: ReactNode }) {
  const [waterLogs, setWaterLogs] = useState<WaterLog[]>([]);
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Dia a que os registros atuais pertencem.
  const dayRef = useRef(todayKey());
  // Só salva depois de carregar; senão os dados de teste (ou vazios)
  // sobrescreveriam o que está salvo.
  const hasLoadedRef = useRef(false);

  // RF10: reinicia o dia (manual ou automático na virada do dia).
  const resetDay = useCallback(() => {
    dayRef.current = todayKey();
    setWaterLogs([]);
    setMedicines((prev) => resetMedicines(prev));
  }, []);

  // RF09: carregar ao abrir o app.
  useEffect(() => {
    async function load() {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);

        if (raw) {
          const saved = JSON.parse(raw) as StoredState;
          const sameDay = saved.date === todayKey();
          dayRef.current = todayKey();
          setWaterLogs(sameDay ? saved.waterLogs : []);
          setMedicines(
            sameDay ? saved.medicines : resetMedicines(saved.medicines),
          );
        } else {
          // Primeira vez: começa com os dados de teste do roteiro.
          setWaterLogs([...initialWaterLogs].sort(byTimeDesc));
          setMedicines([...initialMedicines].sort(byTimeAsc));
        }
      } catch {
        // Dado corrompido ou erro de leitura: usa os dados de teste.
        setWaterLogs([...initialWaterLogs].sort(byTimeDesc));
        setMedicines([...initialMedicines].sort(byTimeAsc));
      } finally {
        hasLoadedRef.current = true;
        setIsLoaded(true);
      }
    }

    load();
  }, []);

  // RF09: salvar sempre que os registros mudarem.
  useEffect(() => {
    if (!hasLoadedRef.current) return;

    const data: StoredState = {
      date: dayRef.current,
      waterLogs,
      medicines,
    };
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data)).catch(() => {
      // Falha ao salvar: o app continua funcionando em memória.
    });
  }, [waterLogs, medicines]);

  // RF10: se o app ficou aberto na virada do dia, reinicia ao voltar a ele.
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (
        state === 'active' &&
        hasLoadedRef.current &&
        dayRef.current !== todayKey()
      ) {
        resetDay();
      }
    });
    return () => subscription.remove();
  }, [resetDay]);

  const addWater = useCallback((ml: number) => {
    if (!Number.isFinite(ml) || ml <= 0) return;
    setWaterLogs((prev) =>
      [{ id: createWaterId(), ml, time: nowAsHHMM() }, ...prev].sort(
        byTimeDesc,
      ),
    );
  }, []);

  const addMedicine = useCallback((data: NewMedicine) => {
    setMedicines((prev) =>
      [...prev, { ...data, id: String(Date.now()), taken: false }].sort(
        byTimeAsc,
      ),
    );
  }, []);

  const markAsTaken = useCallback((id: string) => {
    setMedicines((prev) =>
      prev.map((m) => (m.id === id ? { ...m, taken: true } : m)),
    );
  }, []);

  const value = useMemo<EmDiaContextData>(
    () => ({
      waterLogs,
      medicines,
      waterGoal: WATER_GOAL_ML,
      waterTotal: waterLogs.reduce((sum, log) => sum + log.ml, 0),
      nextMedicine: medicines.find((m) => !m.taken),
      addWater,
      addMedicine,
      markAsTaken,
      resetDay,
    }),
    [waterLogs, medicines, addWater, addMedicine, markAsTaken, resetDay],
  );

  if (!isLoaded) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colors.background,
        }}
      >
        <ActivityIndicator color={colors.green} />
      </View>
    );
  }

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
