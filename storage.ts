// @ts-ignore: AsyncStorage é fornecido pela dependência React Native configurada no projeto.
import AsyncStorage from '@react-native-async-storage/async-storage';

import { Medicine, WaterLog } from '@/types';

const STORAGE_KEY = '@emdia:state:v1';

export type PersistedState = {
  date: string; // dia a que os registros pertencem, "YYYY-MM-DD"
  waterLogs: WaterLog[];
  medicines: Medicine[];
};

// Data local (nao UTC), para o dia virar a meia-noite do usuario.
export function getTodayKey(date: Date = new Date()): string {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export async function loadState(): Promise<PersistedState | null> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    const isValid =
      typeof parsed?.date === 'string' &&
      Array.isArray(parsed.waterLogs) &&
      Array.isArray(parsed.medicines);

    return isValid ? (parsed as PersistedState) : null;
  } catch {
    // Dado corrompido ou erro de leitura: comeca do zero em vez de quebrar.
    return null;
  }
}

export async function saveState(state: PersistedState): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn(': não foi possível salvar os dados.', error);
  }
}