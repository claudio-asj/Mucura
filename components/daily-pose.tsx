'use client';

import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { format } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, Camera, Sparkles } from 'lucide-react';
import Image from 'next/image';

interface PoseData {
  poseName: string;
  phrase: string;
  imageBase64: string;
}

export default function DailyPose() {
  const [pose, setPose] = useState<PoseData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPose = async () => {
      try {
        const today = format(new Date(), 'yyyy-MM-dd');
        const docRef = doc(db, 'daily_poses', today);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setPose(docSnap.data() as PoseData);
        }
      } catch (error) {
        console.error('Error fetching daily pose:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPose();
  }, []);

  if (loading) {
    return (
      <Card className="border-primary/20 bg-primary/5 animate-pulse">
        <CardContent className="h-40 flex items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </CardContent>
      </Card>
    );
  }

  if (!pose) {
    return (
      <Card className="border-dashed border-2 border-muted-foreground/20 bg-muted/10">
        <CardContent className="py-8 text-center">
          <Sparkles className="h-8 w-8 mx-auto mb-2 text-muted-foreground opacity-30" />
          <p className="text-sm text-muted-foreground">Aguardando a pose do dia...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden border-primary/30 shadow-lg bg-gradient-to-br from-primary/5 to-background relative group">
      <div className="absolute top-2 right-2 z-10">
        <div className="bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm flex items-center gap-1">
          <Sparkles className="h-3 w-3" />
          NOVO
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row">
        <div className="relative w-full sm:w-40 aspect-square bg-muted flex-shrink-0">
          <Image 
            src={`data:image/png;base64,${pose.imageBase64}`}
            alt={pose.poseName}
            fill
            className="object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="p-4 flex flex-col justify-center flex-1">
          <div className="mb-1">
            <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Pose do Dia</span>
            <h3 className="text-xl font-bold leading-tight">{pose.poseName}</h3>
          </div>
          <p className="text-sm italic text-muted-foreground mb-3">&quot;{pose.phrase}&quot;</p>
          
          <div className="flex items-center gap-2 text-xs text-primary font-medium">
            <Camera className="h-3 w-3" />
            <span>Imite esta pose na sua evidência!</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
