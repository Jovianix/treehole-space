import { create } from 'zustand';

import { TREEHOLE_HOST } from './config';
import { clearSessionToken, loadSessionToken, saveSessionToken } from './session-cookie';

export interface BrowserSession {
  readonly host: string;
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

export const useSessionStore = create<SessionState>((set) => ({
  session: initialToken ? { host: TREEHOLE_HOST, token: initialToken } : null,
  setSession: (session) => {
    const token = session.token.trim();
    saveSessionToken(token);
    set({ session: { host: TREEHOLE_HOST, token } });
  },
  clearSession: () => {
    clearSessionToken();
    set({ session: null });
  },
}));
