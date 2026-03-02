'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy, Users, Camera, ArrowRight, Sparkles, Target, Zap, Shield, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col overflow-hidden selection:bg-primary/30">
      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative w-8 h-8 rounded-full overflow-hidden">
              <Image src="/icon.png" alt="Mucura Logo" fill className="object-cover" />
            </div>
            <span className="font-bold text-xl tracking-tight">Mucura</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="hidden sm:block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Entrar
            </Link>
            <Link href="/register">
              <Button className="rounded-full px-6">Começar</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 pt-16">
        {/* Hero Section */}
        <section className="relative pt-24 pb-32 lg:pt-36 lg:pb-40 px-6 overflow-hidden">
          {/* Background Elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] opacity-50 pointer-events-none" />
          
          <div className="max-w-7xl mx-auto relative z-10 text-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8 border border-primary/20"
            >
              <Sparkles className="h-4 w-4" />
              <span>A nova forma de treinar com amigos</span>
            </motion.div>

            <motion.h1 
              className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter max-w-5xl mx-auto leading-[1.1]"
              {...fadeIn}
            >
              Transforme seu treino em uma <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-500">competição épica.</span>
            </motion.h1>
            
            <motion.p 
              className="mt-8 text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Crie desafios, poste suas evidências diárias e acompanhe o ranking. O Mucura é a motivação que faltava para você não faltar.
            </motion.p>

            <motion.div 
              className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Link href="/register">
                <Button size="lg" className="h-14 px-8 text-lg rounded-full gap-2 w-full sm:w-auto shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all">
                  Criar minha primeira competição
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full w-full sm:w-auto border-border/50 hover:bg-muted/50">
                  Já tenho uma conta
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* App Preview / Dashboard Mockup */}
        <section className="px-6 pb-24">
          <motion.div 
            className="max-w-5xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative rounded-2xl md:rounded-[2rem] overflow-hidden border border-border/50 shadow-2xl bg-card p-2 md:p-4">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-50" />
              <div className="relative rounded-xl md:rounded-[1.5rem] overflow-hidden border border-border/50 bg-background aspect-[16/9] md:aspect-[21/9] flex items-center justify-center">
                {/* Mockup Content */}
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
                
                <div className="relative z-10 text-center space-y-4 p-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 text-primary mb-4 backdrop-blur-md border border-primary/30">
                    <Trophy className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl md:text-4xl font-bold">Desafio de Verão 2026</h3>
                  <div className="flex items-center justify-center gap-4 text-sm font-medium">
                    <span className="flex items-center gap-1 bg-background/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-border/50">
                      <Users className="h-4 w-4 text-primary" /> 12 Participantes
                    </span>
                    <span className="flex items-center gap-1 bg-background/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-border/50">
                      <Target className="h-4 w-4 text-primary" /> 30 Dias
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Features Bento Grid */}
        <section className="py-24 bg-muted/30 border-y border-border/40 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Tudo que você precisa para não desistir</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                A pressão social positiva é a melhor ferramenta para construir hábitos duradouros.
              </p>
            </div>

            <motion.div 
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: "-100px" }}
            >
              {/* Feature 1 */}
              <motion.div variants={fadeIn} className="md:col-span-2">
                <Card className="h-full border-border/50 bg-card hover:border-primary/30 transition-colors overflow-hidden group">
                  <CardContent className="p-8 h-full flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                        <Camera className="h-6 w-6" />
                      </div>
                      <h3 className="text-2xl font-bold">Poste suas Evidências</h3>
                      <p className="text-muted-foreground text-lg leading-relaxed max-w-md">
                        Tire uma foto do seu treino, adicione um comentário e prove que você foi. Um botão global permite postar em todas as suas competições de uma vez.
                      </p>
                    </div>
                    <div className="mt-8 relative h-40 rounded-xl overflow-hidden bg-muted/50 border border-border/50 group-hover:border-primary/20 transition-colors flex items-center justify-center">
                       <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
                       <Button size="icon" className="h-16 w-16 rounded-full shadow-xl shadow-primary/20 scale-90 group-hover:scale-100 transition-transform">
                         <Plus className="h-8 w-8" />
                       </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Feature 2 */}
              <motion.div variants={fadeIn}>
                <Card className="h-full border-border/50 bg-card hover:border-primary/30 transition-colors">
                  <CardContent className="p-8 h-full flex flex-col">
                    <div className="space-y-4">
                      <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500">
                        <Trophy className="h-6 w-6" />
                      </div>
                      <h3 className="text-2xl font-bold">Ranking em Tempo Real</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Acompanhe a pontuação de todos os participantes. Cada treino postado vale 1 ponto. Quem vai levar a coroa?
                      </p>
                    </div>
                    <div className="mt-8 flex-1 flex flex-col gap-3">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border border-border/50">
                          <span className="font-bold text-muted-foreground w-4">{i}</span>
                          <div className="w-8 h-8 rounded-full bg-background border border-border" />
                          <div className="flex-1 h-2 bg-background rounded-full overflow-hidden">
                            <div className="h-full bg-primary rounded-full" style={{ width: `${100 - (i * 20)}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Feature 3 */}
              <motion.div variants={fadeIn}>
                <Card className="h-full border-border/50 bg-card hover:border-primary/30 transition-colors">
                  <CardContent className="p-8 h-full">
                    <div className="space-y-4">
                      <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                        <Zap className="h-6 w-6" />
                      </div>
                      <h3 className="text-2xl font-bold">Pose do Dia</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Nossa IA gera diariamente uma pose divertida e inusitada para você imitar na sua foto de evidência.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Feature 4 */}
              <motion.div variants={fadeIn} className="md:col-span-2">
                <Card className="h-full border-border/50 bg-card hover:border-primary/30 transition-colors">
                  <CardContent className="p-8 h-full flex flex-col sm:flex-row gap-8 items-center">
                    <div className="flex-1 space-y-4">
                      <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center text-green-500">
                        <Shield className="h-6 w-6" />
                      </div>
                      <h3 className="text-2xl font-bold">Privado e Seguro</h3>
                      <p className="text-muted-foreground text-lg leading-relaxed">
                        Suas fotos só são vistas por quem está na mesma competição que você. Um ambiente seguro para errar, suar e evoluir junto com seus amigos.
                      </p>
                    </div>
                    <div className="w-full sm:w-1/3 aspect-square rounded-2xl bg-muted/50 border border-border/50 flex items-center justify-center">
                      <Shield className="h-24 w-24 text-muted-foreground/20" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/5" />
          <div className="max-w-4xl mx-auto relative z-10 text-center space-y-8">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Pronto para o desafio?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Junte-se a milhares de pessoas que pararam de dar desculpas e começaram a competir (de forma saudável) com seus amigos.
            </p>
            <Link href="/register" className="inline-block">
              <Button size="lg" className="h-14 px-10 text-lg rounded-full shadow-xl shadow-primary/20 hover:scale-105 transition-transform">
                Criar minha conta grátis
              </Button>
            </Link>
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="border-t border-border/40 bg-card py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="relative w-6 h-6 rounded-full overflow-hidden grayscale opacity-70">
              <Image src="/icon.png" alt="Mucura Logo" fill className="object-cover" />
            </div>
            <span className="font-bold text-lg tracking-tight text-muted-foreground">Mucura</span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Mucura. Todos os direitos reservados.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Termos</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Privacidade</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Dummy Plus icon for the feature card
function Plus(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  )
}
