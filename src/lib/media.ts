/** Media lives in S3 under portfolio/. Content stores keys like "images/site/my-image.webp". */
export const MEDIA_BASE = 'https://get-and-grow-startup-webapp-bucket.s3.ap-south-1.amazonaws.com/portfolio/';

export const media = (src?: string) => {
  if (!src) return '';
  if (/^(https?:|data:|blob:|\/)/.test(src)) return toDriveImage(src);
  return MEDIA_BASE + src.replace(/^\/+/, '');
};

/** A shared Google Drive file link becomes a URL an <img> can show ("Anyone with the link" files). */
export const toDriveImage = (url: string) => {
  const m = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/) || url.match(/drive\.google\.com\/(?:open|uc)\?(?:.*&)?id=([\w-]+)/);
  return m ? `https://lh3.googleusercontent.com/d/${m[1]}=w1600` : url;
};

export const isVideo = (src?: string) => !!src && /\.(mp4|webm|mov)(\?|$)/i.test(src);
