'use client';

import { useState } from 'react';
import { Lock, Shield, Copy, Check, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ProtectedContentProps {
  pasteId: string;
  title?: string | null;
}

export function ProtectedContent({ pasteId, title }: ProtectedContentProps) {
  const [copied, setCopied] = useState(false);

  const executorCode = `loadstring(game:HttpGet("https://pastefy.dev/api/raw/${pasteId}"))()`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(executorCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = executorCode;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      {/* Animated background particles */}
      <div className="matrix-bg" aria-hidden="true">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="matrix-column"
            style={{
              left: `${Math.random() * 100}%`,
              animationDuration: `${5 + Math.random() * 10}s`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          >
            {Array.from({ length: 20 }).map((_, j) => (
              <div key={j} style={{ opacity: Math.random() * 0.5 + 0.5 }}>
                {Math.random() > 0.5 ? '0' : '1'}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 w-full max-w-2xl">
        {/* Lock icon */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <Lock className="w-20 h-20 text-primary pulse-glow" />
            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-pulse" />
          </div>
        </div>

        {/* Badge */}
        <div className="flex justify-center mb-4">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30 text-primary text-sm font-medium">
            <Shield className="w-4 h-4" />
            EXECUTOR ONLY
          </span>
        </div>

        {/* Title */}
        {title && (
          <h1 className="text-2xl md:text-3xl font-bold text-center mb-6 gradient-text">
            {title}
          </h1>
        )}

        {/* Protected message card */}
        <div className="code-block p-6 mb-6 scan-line">
          <div className="border border-border rounded-lg p-6 bg-card/50 backdrop-blur-sm">
            <div className="text-center mb-6">
              <h2 className="text-xl font-semibold mb-2">🔒 Conteúdo Protegido</h2>
              <p className="text-muted-foreground">
                Este script só pode ser acessado via executor Roblox autorizado.
              </p>
            </div>

            {/* ASCII art box */}
            <div className="font-mono text-xs md:text-sm text-center mb-6 text-primary/80 overflow-x-auto">
              <pre className="inline-block text-left">
{`╔════════════════════════════════════════╗
║         🔒  CONTEÚDO PROTEGIDO         ║
╠════════════════════════════════════════╣
║  Este script só pode ser acessado      ║
║  via executor Roblox.                  ║
║                                        ║
║  Cole no seu executor:                 ║
╚════════════════════════════════════════╝`}
              </pre>
            </div>

            {/* Code snippet */}
            <div className="relative">
              <div className="bg-background/80 rounded-lg p-4 font-mono text-sm overflow-x-auto border border-border/50">
                <code className="text-green-400">{executorCode}</code>
              </div>
              
              {/* Copy button */}
              <Button
                onClick={handleCopy}
                variant="outline"
                size="sm"
                className="absolute top-2 right-2 bg-background/80 border-border/50 hover:bg-card"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 mr-1 text-green-500" />
                    Copiado!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-1" />
                    Copiar
                  </>
                )}
              </Button>
            </div>

            {/* Instructions */}
            <div className="mt-6 text-sm text-muted-foreground">
              <p className="flex items-center gap-2 mb-2">
                <span className="text-primary">1.</span>
                Copie o código acima
              </p>
              <p className="flex items-center gap-2 mb-2">
                <span className="text-primary">2.</span>
                Abra seu executor Roblox (Synapse X, KRNL, Fluxus, Delta, etc.)
              </p>
              <p className="flex items-center gap-2">
                <span className="text-primary">3.</span>
                Cole e execute o script
              </p>
            </div>
          </div>
        </div>

        {/* Warning */}
        <div className="text-center text-xs text-muted-foreground">
          <p className="flex items-center justify-center gap-1">
            <Shield className="w-3 h-3" />
            Tentativas de acessar o conteúdo sem autorização serão bloqueadas.
          </p>
        </div>

        {/* Link to home */}
        <div className="text-center mt-6">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            Criar novo paste
          </a>
        </div>
      </div>
    </div>
  );
}
