export const compressImageToBase64 = async (
  file: File,
  maxWidth = 1080,
  quality = 0.7,
  maxSizeMB = 1
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Failed to get canvas context'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);

        let currentQuality = quality;
        let dataUrl = canvas.toDataURL('image/jpeg', currentQuality);

        // Fallback: Reduce quality if it exceeds max size (approximate base64 size)
        // 1MB = ~1.37MB in Base64
        const maxBase64Size = maxSizeMB * 1024 * 1024 * 1.37;
        
        while (dataUrl.length > maxBase64Size && currentQuality > 0.1) {
          currentQuality -= 0.1;
          dataUrl = canvas.toDataURL('image/jpeg', currentQuality);
        }

        if (dataUrl.length > maxBase64Size) {
          reject(new Error('Não foi possível comprimir a imagem para o tamanho desejado.'));
        } else {
          resolve(dataUrl);
        }
      };
      img.onerror = (error) => reject(error);
    };
    reader.onerror = (error) => reject(error);
  });
};
