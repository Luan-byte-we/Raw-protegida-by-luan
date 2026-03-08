'use client';

import { Shield, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Shield className="w-4 h-4 text-primary" />
            <span>Scripts protegidos para executores Roblox</span>
          </div>

          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <span>Feito com</span>
            <Heart className="w-4 h-4 text-primary" />
            <span>para a comunidade</span>
          </div>

          <div className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Pastefy
          </div>
        </div>
      </div>
    </footer>
  );
}
