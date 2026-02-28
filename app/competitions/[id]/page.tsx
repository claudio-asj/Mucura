'use client';

import { useEffect, useState, use } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Trophy, 
  Camera, 
  Users, 
  ArrowLeft, 
  Loader2, 
  Plus, 
  Share2, 
  Calendar,
  Image as ImageIcon,
  Sparkles
} from 'lucide-react';
import ProtectedRoute from '@/components/auth/protected-route';
import DailyPose from '@/components/daily-pose';
import { useAuth } from '@/hooks/use-auth';
import { 
  doc, 
  getDoc, 
  collection, 
  query, 
  getDocs, 
  addDoc, 
  serverTimestamp,
  orderBy,
  onSnapshot,
  updateDoc,
  arrayUnion
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { formatDistanceToNow, format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface Participant {
  uid: string;
  name: string;
  avatar: string;
  points: number;
}

interface Post {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  imageUrl: string;
  caption: string;
  createdAt: any;
}

interface Competition {
  id: string;
  name: string;
  description: string;
  endAt: any;
  createdBy: string;
  participants: string[];
}

export default function CompetitionDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const id = resolvedParams.id;
  const { user } = useAuth();
  const router = useRouter();
  
  const [competition, setCompetition] = useState<Competition | null>(null);
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [isPosting, setIsPosting] = useState(false);
  const [isJoining, setIsJoining] = useState(false);
  
  // Form state for new post
  const [caption, setCaption] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  useEffect(() => {
    if (!id || !user) return;

    // 1. Fetch Competition Details
    const fetchComp = async () => {
      const docRef = doc(db, 'competitions', id);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        const data = docSnap.data();
        setCompetition({ id: docSnap.id, ...data } as Competition);
        
        // 2. Fetch Participants Data
        const pIds = data.participants || [];
        const pData: Participant[] = [];
        
        for (const pId of pIds) {
          const uRef = doc(db, 'users', pId);
          const uSnap = await getDoc(uRef);
          if (uSnap.exists()) {
            const uData = uSnap.data();
            pData.push({
              uid: pId,
              name: uData.name || 'Usuário',
              avatar: uData.avatar || '',
              points: 0
            });
          }
        }
        setParticipants(pData);
      } else {
        router.push('/dashboard');
      }
      setLoading(false);
    };

    fetchComp();

    // 3. Listen to Posts (Real-time)
    const postsQuery = query(
      collection(db, `competitions/${id}/posts`),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(postsQuery, (snapshot) => {
      const newPosts: Post[] = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Post));
      setPosts(newPosts);

      // Update points based on post count
      setParticipants(prev => {
        const updated = prev.map(p => ({
          ...p,
          points: newPosts.filter(post => post.userId === p.uid).length
        }));
        return updated.sort((a, b) => b.points - a.points);
      });
    });

    return () => unsubscribe();
  }, [id, user, router]);

  const handleJoin = async () => {
    if (!user || !id) return;
    setIsJoining(true);
    try {
      const compRef = doc(db, 'competitions', id);
      await updateDoc(compRef, {
        participants: arrayUnion(user.uid)
      });
      window.location.reload();
    } catch (error) {
      console.error("Error joining:", error);
    } finally {
      setIsJoining(false);
    }
  };

  const handlePostEvidence = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !caption || !imageUrl) return;

    setIsPosting(true);
    try {
      await addDoc(collection(db, `competitions/${id}/posts`), {
        userId: user.uid,
        userName: user.displayName || 'Usuário',
        userAvatar: user.photoURL || '',
        imageUrl,
        caption,
        createdAt: serverTimestamp()
      });
      setCaption('');
      setImageUrl('');
    } catch (error) {
      console.error("Error posting evidence:", error);
    } finally {
      setIsPosting(false);
    }
  };

  const copyInviteLink = () => {
    const link = window.location.href;
    navigator.clipboard.writeText(link);
    alert('Link da competição copiado!');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="text-primary h-12 w-12 animate-spin" />
      </div>
    );
  }

  if (!competition) return null;

  const isParticipant = competition.participants.includes(user?.uid || '');
  const isFinished = competition.endAt?.toDate() < new Date();

  if (!isParticipant) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 text-center">
          <Card className="max-w-md w-full border-primary/20 shadow-xl">
            <CardHeader>
              <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
                <Trophy className="h-12 w-12 text-primary" />
              </div>
              <CardTitle className="text-2xl">{competition.name}</CardTitle>
              <CardDescription>{competition.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground mb-6">
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  {competition.participants.length} participantes
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {isFinished ? 'Encerrada' : 'Ativa'}
                </div>
              </div>
              <Button className="w-full h-12 text-lg" onClick={handleJoin} disabled={isJoining || isFinished}>
                {isJoining ? <Loader2 className="h-5 w-5 animate-spin" /> : isFinished ? 'Competição Encerrada' : 'Entrar na Competição'}
              </Button>
            </CardContent>
            <CardFooter>
              <Link href="/dashboard" className="w-full">
                <Button variant="ghost" className="w-full">Voltar ao Dashboard</Button>
              </Link>
            </CardFooter>
          </Card>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <header className="p-4 flex items-center justify-between border-b border-border/40 sticky top-0 bg-background/95 backdrop-blur z-10">
          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="font-bold text-lg leading-tight">{competition.name}</h1>
              <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {isFinished ? 'Finalizada' : `Até ${format(competition.endAt.toDate(), "dd/MM 'às' HH:mm")}`}
              </p>
            </div>
          </div>
          <Button variant="outline" size="icon" onClick={copyInviteLink}>
            <Share2 className="h-4 w-4" />
          </Button>
        </header>

        <main className="flex-1 max-w-2xl mx-auto w-full p-4 space-y-6">
          <Tabs defaultValue="feed" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="feed" className="gap-2">
                <ImageIcon className="h-4 w-4" />
                Feed
              </TabsTrigger>
              <TabsTrigger value="ranking" className="gap-2">
                <Trophy className="h-4 w-4" />
                Ranking
              </TabsTrigger>
            </TabsList>

            <TabsContent value="feed" className="space-y-6">
              {!isFinished && (
                <div className="space-y-4">
                  <DailyPose />
                  <Card className="border-primary/20 bg-primary/5 shadow-sm">
                    <form onSubmit={handlePostEvidence}>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-bold flex items-center gap-2">
                          <Plus className="h-4 w-4 text-primary" />
                          Postar Evidência
                        </CardTitle>
                      </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid gap-2">
                        <Label htmlFor="imageUrl" className="text-xs">URL da Foto (Mock)</Label>
                        <Input 
                          id="imageUrl" 
                          placeholder="https://exemplo.com/foto.jpg" 
                          value={imageUrl}
                          onChange={(e) => setImageUrl(e.target.value)}
                          className="bg-background"
                          required
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="caption" className="text-xs">Legenda</Label>
                        <Input 
                          id="caption" 
                          placeholder="O que você treinou hoje?" 
                          value={caption}
                          onChange={(e) => setCaption(e.target.value)}
                          className="bg-background"
                          required
                        />
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button type="submit" className="w-full" disabled={isPosting || !imageUrl}>
                        {isPosting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Camera className="h-4 w-4 mr-2" />}
                        Postar Treino
                      </Button>
                    </CardFooter>
                  </form>
                </Card>
              </div>
              )}

              <div className="space-y-4">
                {posts.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-2xl">
                    <Camera className="h-12 w-12 mx-auto mb-4 opacity-20" />
                    <p>Nenhuma evidência postada ainda.</p>
                    <p className="text-sm">Seja o primeiro a treinar hoje!</p>
                  </div>
                ) : (
                  posts.map((post) => (
                    <Card key={post.id} className="overflow-hidden border-border/50 shadow-sm">
                      <div className="p-3 flex items-center gap-3 border-b border-border/40">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold overflow-hidden text-xs relative">
                          {post.userAvatar ? (
                            <Image 
                              src={post.userAvatar} 
                              alt={post.userName} 
                              fill
                              className="object-cover" 
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            post.userName.charAt(0).toUpperCase()
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-bold leading-none">{post.userName}</p>
                          <p className="text-[10px] text-muted-foreground">
                            {post.createdAt ? formatDistanceToNow(post.createdAt.toDate(), { addSuffix: true, locale: ptBR }) : 'Agora mesmo'}
                          </p>
                        </div>
                      </div>
                      <div className="relative aspect-square bg-muted">
                        <img 
                          src={post.imageUrl} 
                          alt="Evidência" 
                          className="w-full h-full object-cover" 
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="p-4">
                        <p className="text-sm">{post.caption}</p>
                      </div>
                    </Card>
                  ))
                )}
              </div>
            </TabsContent>

            <TabsContent value="ranking">
              <Card className="border-primary/20 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-yellow-500" />
                    Líderes do Desafio
                  </CardTitle>
                  <CardDescription>
                    Cada post de evidência vale 1 ponto.
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-border/40">
                    {participants.map((p, index) => (
                      <div key={p.uid} className="flex items-center gap-4 p-4 hover:bg-muted/30 transition-colors">
                        <div className="w-6 text-center font-bold text-muted-foreground">
                          {index + 1}º
                        </div>
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold overflow-hidden relative">
                          {p.avatar ? (
                            <Image 
                              src={p.avatar} 
                              alt={p.name} 
                              fill
                              className="object-cover" 
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            p.name.charAt(0).toUpperCase()
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-sm">{p.name} {p.uid === user?.uid && '(Você)'}</p>
                          <p className="text-xs text-muted-foreground">{p.points} ponto{p.points !== 1 ? 's' : ''}</p>
                        </div>
                        {index === 0 && p.points > 0 && (
                          <Trophy className="h-5 w-5 text-yellow-500" />
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </ProtectedRoute>
  );
}
