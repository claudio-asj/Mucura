'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Trophy, LogOut, Loader2 } from 'lucide-react';
import ProtectedRoute from '@/components/auth/protected-route';
import DailyPose from '@/components/daily-pose';
import { useAuth } from '@/hooks/use-auth';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface Competition {
  id: string;
  name: string;
  description: string;
  endAt: Date;
  createdAt: Date;
  status: string;
  participants: string[];
}

export default function DashboardPage() {
  const { user, signOut } = useAuth();
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [loadingComps, setLoadingComps] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchCompetitions = async () => {
      try {
        const q = query(
          collection(db, 'competitions'),
          where('participants', 'array-contains', user.uid)
        );
        const querySnapshot = await getDocs(q);
        const comps: Competition[] = querySnapshot.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            name: data.name,
            description: data.description,
            endAt: data.endAt?.toDate(),
            createdAt: data.createdAt?.toDate(),
            status: data.status,
            participants: data.participants || []
          };
        });
        
        // Sort locally by creation date descending
        comps.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        setCompetitions(comps);
      } catch (error) {
        console.error("Error fetching competitions: ", error);
      } finally {
        setLoadingComps(false);
      }
    };

    fetchCompetitions();
  }, [user]);

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <header className="p-4 flex justify-between items-center border-b border-border/40 sticky top-0 bg-background/95 backdrop-blur z-10">
          <div className="flex items-center gap-2">
            <Image src="/icon.png" alt="Mucura Logo" width={28} height={28} className="rounded-full" />
            <span className="font-bold text-xl tracking-tight">Mucura</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={signOut} title="Sair">
              <LogOut className="h-5 w-5 text-muted-foreground" />
            </Button>
            <Link href="/profile">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold overflow-hidden">
                {user?.photoURL ? (
                  <Image 
                    src={user.photoURL} 
                    alt="Avatar" 
                    width={32} 
                    height={32} 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  user?.displayName?.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase() || 'U'
                )}
              </div>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 max-w-4xl mx-auto w-full space-y-8">
          <div className="mt-4">
            <DailyPose />
          </div>

          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">Minhas Competições</h1>
            <Link href="/competitions/create">
              <Button size="sm" className="gap-2">
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">Nova Competição</span>
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {loadingComps ? (
              <div className="col-span-full flex justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <>
                {competitions.map((comp) => {
                  const isFinished = comp.endAt < new Date();
                  const statusText = isFinished ? 'Finalizada' : 'Ativa';
                  
                  return (
                    <Link href={`/competitions/${comp.id}`} key={comp.id} className="block">
                      <Card className="h-full hover:border-primary/50 transition-colors cursor-pointer border-primary/20 shadow-sm">
                        <CardHeader className="pb-2">
                          <div className="flex justify-between items-start">
                            <CardTitle className="text-lg">{comp.name}</CardTitle>
                            <div className={`text-xs font-semibold px-2 py-1 rounded-full ${isFinished ? 'bg-muted text-muted-foreground' : 'bg-primary/10 text-primary'}`}>
                              {statusText}
                            </div>
                          </div>
                          <CardDescription>
                            {isFinished 
                              ? `Terminou em ${comp.endAt.toLocaleDateString('pt-BR')}`
                              : `Termina em ${formatDistanceToNow(comp.endAt, { locale: ptBR })}`}
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Trophy className={`h-4 w-4 ${isFinished ? '' : 'text-primary'}`} />
                            <span>{comp.participants.length} participante{comp.participants.length !== 1 ? 's' : ''}</span>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}
                
                <Link href="/competitions/create" className="block">
                  <Card className="h-full min-h-[140px] border-dashed border-2 bg-muted/30 flex flex-col items-center justify-center p-6 text-center text-muted-foreground hover:bg-muted/50 hover:border-primary/50 hover:text-primary transition-colors cursor-pointer">
                    <Plus className="h-8 w-8 mb-2 opacity-50" />
                    <p className="font-medium">Criar nova competição</p>
                    <p className="text-sm opacity-70">Convide seus amigos</p>
                  </Card>
                </Link>
              </>
            )}
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
