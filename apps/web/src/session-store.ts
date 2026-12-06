import { create } from 'zustand';

import { clearSessionToken, loadSessionToken, saveSessionToken } from './session-cookie';

export interface BrowserSession {
  readonly token: string;
}

interface SessionState {
  readonly session: BrowserSession | null;
  setSession: (session: BrowserSession) => void;
  clearSession: () => void;
}

const developmentToken = import.meta.env.DEV ? __TREEHOLE_DEV_TOKEN__.trim() : '';
const persistedToken = loadSessionToken();
const initialToken = developmentToken || persistedToken;

const initialSession = initialToken ? { token: initialToken } : null;
let restoredSession = initialToken === persistedToken ? initialSession : null;

export function takeRestoredCheckIn(session: BrowserSession) {
  if (session !== restoredSession) return false;
  restoredSession = null;
  return true;
}

export const useSessionStore = create<SessionState>((set) => ({
  session: initialSession,
  setSession: (session) => {
    const token = session.token.trim();
    saveSessionToken(token);
    set({ session: { token } });
  },
  clearSession: () => {
    clearSessionToken();
    set({ session: null });
  },
}));
