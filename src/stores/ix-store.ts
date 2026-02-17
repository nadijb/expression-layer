import { createStore } from "zustand/vanilla";
import type { Profile } from "@/types/profile";
import type { Elements } from "@/types/elements";
import type { ChatMessage } from "@/types/chat";

export interface IXState {
  profile: Profile | null;
  elements: Elements | null;
  isLoading: boolean;
  error: string | null;
  // Chat state
  sessionId: string;
  messages: ChatMessage[];
  isSending: boolean;
}

export interface IXActions {
  setSession: (profile: Profile, elements: Elements) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
  // Chat actions
  addMessage: (message: ChatMessage) => void;
  updateMessage: (id: string, updates: Partial<ChatMessage>) => void;
  setSending: (sending: boolean) => void;
}

export type IXStore = IXState & IXActions;

const initialState: IXState = {
  profile: null,
  elements: null,
  isLoading: true,
  error: null,
  sessionId: `sess_${crypto.randomUUID().slice(0, 8)}`,
  messages: [],
  isSending: false,
};

export const createIXStore = () =>
  createStore<IXStore>((set) => ({
    ...initialState,
    setSession: (profile, elements) =>
      set({ profile, elements, isLoading: false, error: null }),
    setLoading: (isLoading) => set({ isLoading }),
    setError: (error) => set({ error, isLoading: false }),
    reset: () => set({ ...initialState, sessionId: `sess_${crypto.randomUUID().slice(0, 8)}` }),
    addMessage: (message) =>
      set((state) => ({ messages: [...state.messages, message] })),
    updateMessage: (id, updates) =>
      set((state) => ({
        messages: state.messages.map((m) =>
          m.id === id ? { ...m, ...updates } : m,
        ),
      })),
    setSending: (isSending) => set({ isSending }),
  }));
