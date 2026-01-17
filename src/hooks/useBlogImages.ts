import { useState, useEffect } from 'react';
import { BlogImage } from '@/types/blog';

const STORAGE_KEY = 'blog_images';

export function useBlogImages() {
  const [images, setImages] = useState<BlogImage[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setImages(JSON.parse(stored));
    }
    setIsLoading(false);
  }, []);

  const saveImages = (newImages: BlogImage[]) => {
    setImages(newImages);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newImages));
  };

  const addImage = (file: File): Promise<BlogImage> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const newImage: BlogImage = {
          id: Date.now().toString(),
          name: file.name,
          url: reader.result as string,
          uploadedAt: new Date().toISOString(),
        };
        saveImages([newImage, ...images]);
        resolve(newImage);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const deleteImage = (id: string) => {
    saveImages(images.filter(img => img.id !== id));
  };

  return {
    images,
    isLoading,
    addImage,
    deleteImage,
  };
}