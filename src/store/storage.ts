import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Storage } from "redux-persist";

// On web with SSR, `window` is not available. During server rendering, use a no-op storage
// to avoid calling into window/localStorage/AsyncStorage.
const createNoopStorage = (): Storage => ({
  getItem: async (_key: string) => null,
  setItem: async (_key: string, _value: string) => {},
  removeItem: async (_key: string) => {},
});

const storage: Storage =
  Platform.OS === "web" && typeof window === "undefined"
    ? createNoopStorage()
    : (AsyncStorage as unknown as Storage);

export default storage;