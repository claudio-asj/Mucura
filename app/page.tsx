import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Dumbbell, Trophy, Users } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="p-6 flex justify-between items-center border-b border-border/40">
        <div className="flex items-center gap-2">
          <Dumbbell className="text-primary h-6 w-6" />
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
        <div className="max-w-2xl space-y-8">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tighter">
            Competições fitness <span className="text-primary">entre amigos</span>
          </h1>
          
          <p className="text-xl text-muted-foreground">
            Crie desafios, poste suas evidências diárias e acompanhe o ranking. 
            O Mucura é a forma mais divertida de manter a consistência nos treinos.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/register">
              <Button size="lg" className="w-full sm:w-auto text-lg px-8">
                Começar agora
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16 text-left">
            <div className="space-y-3">
              <div className="bg-primary/10 p-3 rounded-xl w-fit">
                <Trophy className="text-primary h-6 w-6" />
              </div>
              <h3 className="font-semibold text-lg">Crie Competições</h3>
              <p className="text-muted-foreground">Defina regras, data final e convide seus amigos para o desafio.</p>
            </div>
            <div className="space-y-3">
              <div className="bg-primary/10 p-3 rounded-xl w-fit">
                <Users className="text-primary h-6 w-6" />
              </div>
              <h3 className="font-semibold text-lg">Poste Evidências</h3>
              <p className="text-muted-foreground">Tire fotos do seu treino diário e compartilhe no feed privado.</p>
            </div>
            <div className="space-y-3">
              <div className="bg-primary/10 p-3 rounded-xl w-fit">
                <Dumbbell className="text-primary h-6 w-6" />
              </div>
              <h3 className="font-semibold text-lg">Acompanhe o Ranking</h3>
              <p className="text-muted-foreground">Veja quem está liderando e mantenha a motivação em alta.</p>
            </div>
          </div>
        </div>
      </main>
      
      <footer className="p-6 text-center text-sm text-muted-foreground border-t border-border/40">
        &copy; {new Date().getFullYear()} Mucura. Todos os direitos reservados.
      </footer>
    </div>
  );
}
