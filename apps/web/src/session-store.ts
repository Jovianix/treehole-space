import { create } from 'zustand';

export interface BrowserSession {
  readonly host: string;
  readonly token: string;
}

interface SessionState {
  readonly session: BrowserSession | null;
  setSession: (session: BrowserSession) => void;
  clearSession: () => void;
}

/**
 * The browser client intentionally keeps the session in a Zustand store only.
 * It is cleared by a page refresh and is never written to localStorage, URLs,
 * cookies, or logs.
 */
export const useSessionStore = create<SessionState>((set) => ({
  session: null,
  setSession: (session) => set({ session }),
  clearSession: () => set({ session: null }),
}));
