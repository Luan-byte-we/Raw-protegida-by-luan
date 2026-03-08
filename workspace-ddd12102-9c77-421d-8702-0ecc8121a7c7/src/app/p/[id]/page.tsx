import { notFound } from 'next/navigation';
import { getPaste } from '@/lib/paste';
import { ProtectedContent } from '@/components/paste/ProtectedContent';
import { DevToolsGuard } from '@/components/paste/DevToolsGuard';
import { Header } from '@/components/paste/Header';
import { Footer } from '@/components/paste/Footer';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function PastePage({ params }: PageProps) {
  const { id } = await params;
  
  // Get paste info (but NOT the content for SSR)
  const paste = await getPaste(id);

  if (!paste) {
    notFound();
  }

  // Only pass the ID and title - NEVER the content to the frontend
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <DevToolsGuard>
          <ProtectedContent pasteId={paste.id} title={paste.title} />
        </DevToolsGuard>
      </main>

      <Footer />
    </div>
  );
}

// Generate metadata without exposing content
export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const paste = await getPaste(id);

  if (!paste) {
    return {
      title: 'Paste não encontrado | Pastefy',
    };
  }

  return {
    title: paste.title ? `${paste.title} | Pastefy` : 'Paste Protegido | Pastefy',
    description: 'Este conteúdo está protegido e só pode ser acessado por executores Roblox autorizados.',
    robots: {
      index: false,
      follow: false,
    },
  };
}
