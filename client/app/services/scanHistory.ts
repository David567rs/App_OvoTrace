import AsyncStorage from '@react-native-async-storage/async-storage';

const HISTORY_KEY = 'scan_history';

export const addScanHistory = async (id: string): Promise<void> => {
  try {
    const stored = await AsyncStorage.getItem(HISTORY_KEY);
    const history: string[] = stored ? JSON.parse(stored) : [];
    if (!history.includes(id)) {
      history.unshift(id);
      await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    }
  } catch (err) {
    console.error('Error guardando historial', err);
  }
};

export const getScanHistory = async (): Promise<string[]> => {
  try {
    const stored = await AsyncStorage.getItem(HISTORY_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (err) {
    console.error('Error obteniendo historial', err);
    return [];
  }
};