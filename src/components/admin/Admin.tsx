import { useEffect, useState } from 'react';
import { Lock, X, Pencil, LogOut, Loader2, ShieldCheck, Inbox } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSite } from '@/lib/content';
import type { SectionKey } from '@/data/types';
import SectionEditor from './SectionEditor';

export const LoginModal = () => {
  const { loginOpen, setLoginOpen, login } = useSite();
  const [key, setKey] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (loginOpen) { setKey(''); setErr(''); } }, [loginOpen]);
  if (!loginOpen) return null;
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setErr('');
    try { if (await login(key)) setLoginOpen(false); else setErr('Incorrect passkey.'); }
    catch { setErr('Network error. Try again.'); }
    finally { setBusy(false); }
  };
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm" onClick={() => setLoginOpen(false)}>
      <form onSubmit={submit} onClick={e => e.stopPropagation()} className="relative w-full max-w-sm rounded-2xl bg-background p-6 shadow-2xl sm:p-8">
        <button type="button" onClick={() => setLoginOpen(false)} className="absolute right-4 top-4 text-muted-foreground" aria-label="Close"><X className="h-5 w-5" /></button>
        <div className="mb-5 flex flex-col items-center text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10"><Lock className="h-6 w-6 text-primary" /></div>
          <h2 className="text-lg font-semibold">Admin access</h2>
          <p className="text-sm text-muted-foreground">Edit every section of the site</p>
        </div>
        <input type="password" autoFocus value={key} onChange={e => setKey(e.target.value)} placeholder="Passkey"
          className="mb-3 w-full rounded-xl border border-border bg-muted/50 px-4 py-3 text-center tracking-widest focus:outline-none focus:ring-2 focus:ring-primary/40" />
        {err && <p className="mb-3 text-center text-sm text-destructive">{err}</p>}
        <button disabled={busy || !key} className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 font-semibold text-primary-foreground disabled:opacity-50">
          {busy && <Loader2 className="h-4 w-4 animate-spin" />} Unlock
        </button>
      </form>
    </div>
  );
};

export const AdminBar = () => {
  const { isAdmin, logout, openEditor } = useSite();
  if (!isAdmin) return null;
  return (
    <div className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full border border-border bg-background/95 px-2 py-1.5 text-sm shadow-xl backdrop-blur">
      <span className="flex items-center gap-1.5 whitespace-nowrap px-2 font-medium text-emerald-700 dark:text-emerald-400"><ShieldCheck className="h-4 w-4" /> <span className="hidden sm:inline">Editing mode</span><span className="sm:hidden">Editing</span></span>
      <button onClick={() => openEditor('profile')} className="rounded-full px-3 py-1 hover:bg-muted">Profile</button>
      <Link to="/drop" className="flex items-center gap-1 rounded-full px-3 py-1 hover:bg-muted"><Inbox className="h-3.5 w-3.5" /> Drop</Link>
      <button onClick={logout} className="flex items-center gap-1 rounded-full px-3 py-1 text-muted-foreground hover:bg-muted"><LogOut className="h-3.5 w-3.5" /> Exit</button>
    </div>
  );
};

export const EditButton = ({ section, className = '' }: { section: SectionKey; className?: string }) => {
  const { isAdmin, openEditor } = useSite();
  if (!isAdmin) return null;
  return (
    <button onClick={() => openEditor(section)}
      className={`inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary hover:bg-primary/20 ${className}`}>
      <Pencil className="h-3.5 w-3.5" /> Edit
    </button>
  );
};

export const AdminLayer = () => (<><LoginModal /><AdminBar /><SectionEditor /></>);
