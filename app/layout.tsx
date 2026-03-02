import type {Metadata} from 'next';
import './globals.css'; // Global styles
import { ThemeProvider } from '@/components/theme-provider';
import { AuthProvider } from '@/hooks/use-auth';
import GlobalAddWorkout from '@/components/global-add-workout';
import { Toaster } from 'sonner';

export const metadata: Metadata = {
  title: {
    default: 'Mucura - Competições Fitness',
    template: '%s | Mucura'
  },
  description: 'Crie desafios, poste suas evidências diárias e acompanhe o ranking. O Mucura é a forma mais divertida de manter a consistência nos treinos.',
  keywords: ['fitness', 'competição', 'amigos', 'treino', 'saúde', 'desafio', 'mucura'],
  authors: [{ name: 'Mucura' }],
  creator: 'Mucura',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://mucura.app',
    title: 'Mucura - Competições Fitness entre Amigos',
    description: 'Crie desafios, poste suas evidências diárias e acompanhe o ranking. O Mucura é a forma mais divertida de manter a consistência nos treinos.',
    siteName: 'Mucura',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Mucura - O mascote fitness',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mucura - Competições Fitness entre Amigos',
    description: 'Crie desafios, poste suas evidências diárias e acompanhe o ranking. O Mucura é a forma mais divertida de manter a consistência nos treinos.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/icon.png',
    apple: '/icon.png',
  },
  manifest: '/manifest.json',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AuthProvider>
            {children}
            <GlobalAddWorkout />
            <Toaster position="top-center" richColors />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
