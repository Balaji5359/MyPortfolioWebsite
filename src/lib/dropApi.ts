import { callApi } from '@/lib/api';

export interface DropFile { key: string; name: string; size: number; type: string; path?: string; viewUrl?: string; downloadUrl?: string }
export interface DropItem {
  id: string; kind: 'text' | 'link' | 'file' | 'mixed'; title: string; text: string; url: string;
  files: DropFile[]; device?: string; pinned?: boolean; createdAt: string; updatedAt: string;
}

export const listDrops = (passkey: string) => callApi<{ items: DropItem[] }>({ action: 'drop_list', passkey });
export const addDrop = (passkey: string, item: Partial<DropItem>) => callApi<{ item: DropItem }>({ action: 'drop_add', passkey, ...item });
export const updateDrop = (passkey: string, id: string, patch: Partial<Pick<DropItem, 'title' | 'text' | 'url' | 'pinned'>>) =>
  callApi<{ item: DropItem }>({ action: 'drop_update', passkey, id, ...patch });
export const deleteDrops = (passkey: string, ids: string[]) => callApi({ action: 'drop_delete', passkey, ids });

/** Upload one file privately to S3 with progress. Resolves with the stored file record. */
export const uploadDropFile = async (passkey: string, file: File, onProgress: (pct: number) => void): Promise<DropFile> => {
  const type = file.type || 'application/octet-stream';
  const res = await callApi<{ upload: { url: string; fields: Record<string, string> }; key: string }>({
    action: 'drop_upload_url', passkey, filename: file.name, contentType: type,
  });
  const form = new FormData();
  Object.entries(res.upload.fields).forEach(([k, v]) => form.append(k, v));
  form.append('file', file);
  await new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', res.upload.url);
    xhr.upload.onprogress = e => { if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100)); };
    xhr.onload = () => (xhr.status < 300 ? resolve() : reject(new Error(`Upload failed (${xhr.status})`)));
    xhr.onerror = () => reject(new Error('Network error during upload'));
    xhr.send(form);
  });
  return { key: res.key, name: file.name, size: file.size, type, path: (file as File & { webkitRelativePath?: string }).webkitRelativePath || '' };
};

export const formatSize = (n: number) =>
  n < 1024 ? `${n} B` : n < 1024 ** 2 ? `${(n / 1024).toFixed(1)} KB` : n < 1024 ** 3 ? `${(n / 1024 ** 2).toFixed(1)} MB` : `${(n / 1024 ** 3).toFixed(2)} GB`;

export const deviceName = () => {
  const ua = navigator.userAgent;
  const os = /Android/i.test(ua) ? 'Android' : /iPhone|iPad/i.test(ua) ? 'iOS' : /Mac/i.test(ua) ? 'Mac' : /Windows/i.test(ua) ? 'Windows' : /Linux/i.test(ua) ? 'Linux' : 'Device';
  const br = /Edg\//.test(ua) ? 'Edge' : /Chrome\//.test(ua) ? 'Chrome' : /Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : 'Browser';
  return `${os} · ${br}`;
};
