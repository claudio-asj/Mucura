import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Trophy, Users, Camera } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="p-6 flex justify-between items-center border-b border-border/40">
        <div className="flex items-center gap-2">
          <Image src="/icon.png" alt="Mucura Logo" width={32} height={32} className="rounded-full" />
          <span className="font-bold text-xl tracking-tight">Mucura</span>
        </div>
        <div className="flex gap-4">
          <Link href="/login">
            <Button variant="ghost">Entrar</Button>
          </Link>
          <Link href="/register">
            <Button>Cadastrar</Button>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-4xl space-y-8 flex flex-col items-center">
          
          <div className="relative w-full max-w-2xl aspect-[1200/630] mb-8 rounded-2xl overflow-hidden shadow-2xl shadow-primary/20 border border-primary/10">
            <Image 
              src="/og-image.png" 
              alt="Mucura Banner" 
              fill 
              className="object-cover"
              priority
            />
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tighter">
            Competições fitness <span className="text-primary">entre amigos</span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl">
            Crie desafios, poste suas evidências diárias e acompanhe o ranking. 
            O Mucura é a forma mais divertida de manter a consistência nos treinos.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 w-full max-w-md">
            <Link href="/register" className="w-full">
              <Button size="lg" className="w-full text-lg px-8 h-14 rounded-xl">
                Começar agora
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16 text-left w-full">
            <div className="space-y-3 p-6 rounded-2xl bg-card border border-border/50 shadow-sm">
              <div className="bg-primary/10 p-3 rounded-xl w-fit">
                <Trophy className="text-primary h-6 w-6" />
              </div>
              <h3 className="font-semibold text-lg">Crie Competições</h3>
              <p className="text-muted-foreground">Defina regras, data final e convide seus amigos para o desafio.</p>
            </div>
            <div className="space-y-3 p-6 rounded-2xl bg-card border border-border/50 shadow-sm">
              <div className="bg-primary/10 p-3 rounded-xl w-fit">
                <Camera className="text-primary h-6 w-6" />
              </div>
              <h3 className="font-semibold text-lg">Poste Evidências</h3>
              <p className="text-muted-foreground">Tire fotos do seu treino diário e compartilhe no feed privado.</p>
            </div>
            <div className="space-y-3 p-6 rounded-2xl bg-card border border-border/50 shadow-sm">
              <div className="bg-primary/10 p-3 rounded-xl w-fit">
                <Users className="text-primary h-6 w-6" />
              </div>
              <h3 className="font-semibold text-lg">Acompanhe o Ranking</h3>
              <p className="text-muted-foreground">Veja quem está liderando e mantenha a motivação em alta.</p>
            </div>
          </div>
        </div>
      </main>
      
      <footer className="p-6 text-center text-sm text-muted-foreground border-t border-border/40 mt-12">
        &copy; {new Date().getFullYear()} Mucura. Todos os direitos reservados.
      </footer>
    </div>
  );
}
