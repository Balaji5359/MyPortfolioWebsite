import { createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode } from 'react';
import { defaults } from '@/data/defaults';
import type { SiteContent, SectionKey } from '@/data/types';
import { callApi, getContent, saveContent, resetContent, uploadFile } from '@/lib/api';

interface Ctx {
  content: SiteContent;
  isAdmin: boolean;
  passkey: string;
  login: (passkey: string) => Promise<boolean>;
  logout: () => void;
  save: <K extends SectionKey>(section: K, data: SiteContent[K]) => Promise<void>;
  reset: (section: SectionKey) => Promise<void>;
  upload: (file: File, folder: string) => Promise<string>;
  editing: SectionKey | null;
  openEditor: (section: SectionKey) => void;
  closeEditor: () => void;
  /** Every saved section, including ones not in defaults (e.g. PhD log months "phd-2027-01"). */
  raw: Record<string, unknown>;
  saveRaw: (key: string, data: unknown) => Promise<void>;
  removeRaw: (key: string) => Promise<void>;
  loaded: boolean;
  loginOpen: boolean;
  setLoginOpen: (v: boolean) => void;
}

const ContentContext = createContext<Ctx | null>(null);
const KEY = 'pf_admin_key';

const readKey = () => { try { return sessionStorage.getItem(KEY) || ''; } catch { return ''; } };

export const ContentProvider = ({ children }: { children: ReactNode }) => {
  const [content, setContent] = useState<SiteContent>(defaults);
  const [passkey, setPasskey] = useState(readKey);
  const [editing, setEditing] = useState<SectionKey | null>(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [raw, setRaw] = useState<Record<string, unknown>>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    getContent()
      .then(res => {
        const s = res?.sections || {};
        setRaw(s);
        setContent(prev => {
          const next = { ...prev } as Record<string, unknown>;
          for (const [k, v] of Object.entries(s)) if (k in prev && v) next[k] = v;
          return next as SiteContent;
        });
      })
      .catch(() => { /* site works with built-in content */ })
      .finally(() => setLoaded(true));
  }, []);

  const login = useCallback(async (pk: string) => {
    const res = await callApi<{ valid: boolean }>({ action: 'verify_passkey', passkey: pk });
    if (res.valid) {
      setPasskey(pk);
      try { sessionStorage.setItem(KEY, pk); } catch { /* ignore */ }
    }
    return !!res.valid;
  }, []);

  const logout = useCallback(() => {
    setPasskey('');
    try { sessionStorage.removeItem(KEY); } catch { /* ignore */ }
  }, []);

  const save = useCallback(async <K extends SectionKey>(section: K, data: SiteContent[K]) => {
    await saveContent(passkey, section, data);
    setContent(prev => ({ ...prev, [section]: data }));
  }, [passkey]);

  const reset = useCallback(async (section: SectionKey) => {
    await resetContent(passkey, section);
    setContent(prev => ({ ...prev, [section]: defaults[section] }));
  }, [passkey]);

  const saveRaw = useCallback(async (key: string, data: unknown) => {
    await saveContent(passkey, key, data);
    setRaw(prev => ({ ...prev, [key]: data }));
  }, [passkey]);

  const removeRaw = useCallback(async (key: string) => {
    await resetContent(passkey, key);
    setRaw(prev => { const n = { ...prev }; delete n[key]; return n; });
  }, [passkey]);

  const upload = useCallback((file: File, folder: string) => uploadFile(passkey, file, folder), [passkey]);

  const value = useMemo<Ctx>(() => ({
    content, isAdmin: !!passkey, passkey, login, logout, save, reset, upload,
    editing, openEditor: setEditing, closeEditor: () => setEditing(null), loginOpen, setLoginOpen,
    raw, saveRaw, removeRaw, loaded,
  }), [content, passkey, login, logout, save, reset, upload, editing, loginOpen, raw, saveRaw, removeRaw, loaded]);

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
};

export const useSite = () => {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error('useSite must be used inside ContentProvider');
  return ctx;
};

export function useSection<K extends SectionKey>(key: K): SiteContent[K] {
  return useSite().content[key];
}
