import { Header } from '@/components/paste/Header';
import { Footer } from '@/components/paste/Footer';
import { CreatePasteForm } from '@/components/paste/CreatePasteForm';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8 md:py-12">
        {/* Hero Section */}
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Compartilhamento de Scripts</span>
            <br />
            <span className="text-foreground">100% Protegido</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Seus scripts Roblox são protegidos e só podem ser acessados por executores autorizados.
            <br />
            Navegadores comuns verão apenas conteúdo bloqueado.
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 md:mb-12 max-w-3xl mx-auto">
          <div className="bg-card/50 border border-border rounded-lg p-4 text-center card-hover">
            <div className="text-2xl mb-2">🔒</div>
            <h3 className="font-semibold mb-1">Proteção Total</h3>
            <p className="text-sm text-muted-foreground">
              Conteúdo bloqueado para navegadores
            </p>
          </div>
          <div className="bg-card/50 border border-border rounded-lg p-4 text-center card-hover">
            <div className="text-2xl mb-2">⚡</div>
            <h3 className="font-semibold mb-1">Acesso Rápido</h3>
            <p className="text-sm text-muted-foreground">
              Executores acessam instantaneamente
            </p>
          </div>
          <div className="bg-card/50 border border-border rounded-lg p-4 text-center card-hover">
            <div className="text-2xl mb-2">🛡️</div>
            <h3 className="font-semibold mb-1">Anti-Leak</h3>
            <p className="text-sm text-muted-foreground">
              Proteção contra DevTools e cópia
            </p>
          </div>
        </div>

        {/* Create Form */}
        <CreatePasteForm />
      </main>

      <Footer />
    </div>
  );
}
