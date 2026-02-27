'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import ProtectedRoute from '@/components/auth/protected-route';
import { useAuth } from '@/hooks/use-auth';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function CreateCompetitionPage() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [endDate, setEndDate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const { user } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'competitions'), {
        name,
        description,
        endAt: new Date(endDate),
        createdBy: user.uid,
        participants: [user.uid],
        status: 'active',
        createdAt: serverTimestamp()
      });
      router.push('/dashboard');
    } catch (error) {
      console.error("Error creating competition: ", error);
      setIsSubmitting(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <header className="p-4 flex items-center gap-4 border-b border-border/40 sticky top-0 bg-background/95 backdrop-blur z-10">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <span className="font-bold text-lg">Nova Competição</span>
        </header>

        <main className="flex-1 p-4 max-w-2xl mx-auto w-full">
          <Card className="border-primary/20 shadow-sm">
            <form onSubmit={handleSubmit}>
              <CardHeader>
                <CardTitle>Detalhes da Competição</CardTitle>
                <CardDescription>
                  Defina as regras e a duração do seu desafio.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nome da Competição</Label>
                  <Input 
                    id="name" 
                    placeholder="Ex: Desafio 30 Dias" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required 
                    className="focus-visible:ring-primary" 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Descrição / Regras</Label>
                  <Input 
                    id="description" 
                    placeholder="Ex: 1 ponto por foto de treino" 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="focus-visible:ring-primary" 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">Data Final</Label>
                  <Input 
                    id="endDate" 
                    type="date" 
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    required 
                    className="focus-visible:ring-primary" 
                  />
                </div>
              </CardContent>
              <CardFooter>
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? 'Criando...' : 'Criar Competição'}
                </Button>
              </CardFooter>
            </form>
          </Card>
        </main>
      </div>
    </ProtectedRoute>
  );
}
