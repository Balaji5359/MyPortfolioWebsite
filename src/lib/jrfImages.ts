/**
 * Turn a shared Google Drive link into a URL that can be shown in an <img>.
 * The file must be shared as "Anyone with the link".
 */
export const toDisplayUrl = (url: string): string => {
  const u = url.trim();
  const m =
    u.match(/drive\.google\.com\/file\/d\/([\w-]+)/) ||
    u.match(/drive\.google\.com\/(?:open|uc)\?(?:.*&)?id=([\w-]+)/);
  return m ? `https://lh3.googleusercontent.com/d/${m[1]}=w1600` : u;
};

/**
 * Read a photo from the device, shrink it and return it as a compressed data URL.
 * Kept small because each month card is stored as one record by the API.
 */
export const compressImage = (file: File, maxSide = 1280, quality = 0.72): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Not an image'));
      img.onload = () => {
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });

/** Approximate size in KB of the stored images (data URLs count fully, links almost nothing). */
export const imagesSizeKB = (images: { url: string }[] = []) =>
  Math.round(images.reduce((a, i) => a + i.url.length, 0) / 1024);
