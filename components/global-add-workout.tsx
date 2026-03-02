'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Camera, Loader2, Plus, Upload, X } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs, addDoc, serverTimestamp } from 'firebase/firestore';
import { compressImage } from '@/lib/image-utils';
import { toast } from 'sonner';
import Image from 'next/image';

export default function GlobalAddWorkout() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [isPosting, setIsPosting] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [comment, setComment] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Por favor, selecione uma imagem válida.');
      return;
    }

    try {
      // Show local preview immediately
      const objectUrl = URL.createObjectURL(file);
      setImagePreview(objectUrl);

      // Compress and convert to base64
      const base64 = await compressImage(file, 1); // Max 1MB
      setImageBase64(base64);
    } catch (error) {
      console.error('Error compressing image:', error);
      toast.error('Erro ao processar a imagem. Tente novamente.');
      setImagePreview(null);
      setImageBase64(null);
    }
  };

  const handlePostWorkout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !imageBase64) return;

    setIsPosting(true);
    try {
      // 1. Find all active competitions the user is part of
      const q = query(
        collection(db, 'competitions'),
        where('participants', 'array-contains', user.uid)
      );
      const querySnapshot = await getDocs(q);
      
      const activeCompetitions = querySnapshot.docs.filter(doc => {
        const data = doc.data();
        return data.endAt?.toDate() > new Date();
      });

      if (activeCompetitions.length === 0) {
        toast.error('Você não está em nenhuma competição ativa.');
        setIsPosting(false);
        return;
      }

      // 2. Add the post to each active competition
      const postPromises = activeCompetitions.map(compDoc => {
        const postsRef = collection(db, 'competitions', compDoc.id, 'posts');
        return addDoc(postsRef, {
          userId: user.uid,
          userName: user.displayName || 'Usuário',
          userPhoto: user.photoURL || '',
          imageUrl: `data:image/jpeg;base64,${imageBase64}`,
          comment: comment.trim(),
          createdAt: serverTimestamp(),
          likes: [],
        });
      });

      await Promise.all(postPromises);

      toast.success(`Treino postado em ${activeCompetitions.length} competição(ões)!`);
      setOpen(false);
      
      // Reset state
      setImagePreview(null);
      setImageBase64(null);
      setComment('');
      if (fileInputRef.current) fileInputRef.current.value = '';
      
    } catch (error: any) {
      console.error('Error posting workout:', error);
      toast.error(error.message || 'Erro ao postar treino.');
    } finally {
      setIsPosting(false);
    }
  };

  const handleClose = (isOpen: boolean) => {
    if (!isPosting) {
      setOpen(isOpen);
      if (!isOpen) {
        // Clean up object URL to avoid memory leaks
        if (imagePreview) URL.revokeObjectURL(imagePreview);
        setImagePreview(null);
        setImageBase64(null);
        setComment('');
      }
    }
  };

  if (!user) return null;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogTrigger asChild>
        <Button 
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-xl shadow-primary/30 z-50 p-0"
          size="icon"
        >
          <Plus className="h-6 w-6" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Adicionar Treino</DialogTitle>
          <DialogDescription>
            Poste sua evidência de treino. Ela será enviada para todas as suas competições ativas.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handlePostWorkout} className="space-y-4 mt-4">
          <div className="flex flex-col items-center justify-center gap-4">
            {imagePreview ? (
              <div className="relative w-full aspect-square bg-muted rounded-md overflow-hidden border border-border">
                <Image 
                  src={imagePreview} 
                  alt="Preview" 
                  fill 
                  className="object-cover"
                />
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2 h-8 w-8 rounded-full"
                  onClick={() => {
                    URL.revokeObjectURL(imagePreview);
                    setImagePreview(null);
                    setImageBase64(null);
                    if (fileInputRef.current) fileInputRef.current.value = '';
                  }}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <div 
                className="w-full aspect-square bg-muted/50 border-2 border-dashed border-muted-foreground/30 rounded-md flex flex-col items-center justify-center cursor-pointer hover:bg-muted/80 transition-colors"
                onClick={() => fileInputRef.current?.click()}
              >
                <Camera className="h-10 w-10 text-muted-foreground mb-2 opacity-50" />
                <p className="text-sm font-medium text-muted-foreground">Tirar foto ou escolher da galeria</p>
                <p className="text-xs text-muted-foreground/70 mt-1">Max 1MB (será comprimida)</p>
              </div>
            )}
            
            <input 
              type="file" 
              accept="image/*" 
              capture="environment"
              className="hidden" 
              ref={fileInputRef}
              onChange={handleFileChange}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="comment" className="text-sm font-medium">Comentário (opcional)</label>
            <textarea
              id="comment"
              className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 min-h-[80px] resize-none"
              placeholder="Como foi o treino hoje?"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              disabled={isPosting}
            />
          </div>

          <DialogFooter className="pt-4">
            <Button 
              type="submit" 
              className="w-full" 
              disabled={isPosting || !imageBase64}
            >
              {isPosting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Postando...
                </>
              ) : (
                <>
                  <Upload className="h-4 w-4 mr-2" />
                  Postar em Todas as Competições
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
