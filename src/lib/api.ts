export const API = 'https://nrkg7cmta3.execute-api.ap-south-1.amazonaws.com/dev/my-portfolio-api';

/** POST to the portfolio Lambda. The API Gateway integration wraps the body as a string. */
export const callApi = async <T = any>(body: object): Promise<T> => {
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  const inner = typeof data?.body === 'string' ? JSON.parse(data.body) : data;
  if (data?.statusCode && data.statusCode >= 400) throw new Error(inner?.error || 'Request failed');
  return inner as T;
};

export const getContent = () => callApi<{ sections: Record<string, unknown> }>({ action: 'content_get_all' });

export const saveContent = (passkey: string, section: string, data: unknown) =>
  callApi({ action: 'content_update', passkey, section, data });

export const resetContent = (passkey: string, section: string) =>
  callApi({ action: 'content_reset', passkey, section });

/** Upload a file straight to S3 using a signed form from the Lambda. Returns the public URL. */
export const uploadFile = async (passkey: string, file: File, folder: string): Promise<string> => {
  const res = await callApi<{ upload: { url: string; fields: Record<string, string> }; publicUrl: string }>({
    action: 'upload_url', passkey, folder, filename: file.name, contentType: file.type || 'application/octet-stream',
  });
  const form = new FormData();
  Object.entries(res.upload.fields).forEach(([k, v]) => form.append(k, v));
  form.append('file', file);
  const up = await fetch(res.upload.url, { method: 'POST', body: form });
  if (!up.ok) throw new Error(`Upload failed (${up.status})`);
  return res.publicUrl;
};
