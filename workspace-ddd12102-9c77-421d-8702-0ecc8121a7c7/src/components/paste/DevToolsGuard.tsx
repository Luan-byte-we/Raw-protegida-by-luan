'use client';

import { useEffect, useState } from 'react';

interface DevToolsGuardProps {
  children: React.ReactNode;
}

export function DevToolsGuard({ children }: DevToolsGuardProps) {
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    // Block right-click context menu
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    // Block keyboard shortcuts
    const handleKeyDown = (e: KeyboardEvent) => {
      // F12
      if (e.key === 'F12') {
        e.preventDefault();
        return false;
      }

      // Ctrl+Shift+I (DevTools)
      if (e.ctrlKey && e.shiftKey && e.key === 'I') {
        e.preventDefault();
        return false;
      }

      // Ctrl+Shift+J (Console)
      if (e.ctrlKey && e.shiftKey && e.key === 'J') {
        e.preventDefault();
        return false;
      }

      // Ctrl+Shift+C (Elements)
      if (e.ctrlKey && e.shiftKey && e.key === 'C') {
        e.preventDefault();
        return false;
      }

      // Ctrl+U (View Source)
      if (e.ctrlKey && e.key === 'u') {
        e.preventDefault();
        return false;
      }

      // Ctrl+S (Save)
      if (e.ctrlKey && e.key === 's') {
        e.preventDefault();
        return false;
      }

      return true;
    };

    // Block copy
    const handleCopy = (e: ClipboardEvent) => {
      e.preventDefault();
      if (e.clipboardData) {
        e.clipboardData.setData('text/plain', '🔒 Conteúdo protegido — use um executor Roblox.');
      }
    };

    // Block print
    const handleBeforePrint = () => {
      setBlocked(true);
    };

    // DevTools detection via window size
    const devToolsDetector = () => {
      const threshold = 160;
      if (
        typeof window !== 'undefined' &&
        (window.outerWidth - window.innerWidth > threshold ||
          window.outerHeight - window.innerHeight > threshold)
      ) {
        setBlocked(true);
      }
    };

    // Anti-iframe
    if (typeof window !== 'undefined' && window.top !== window.self) {
      window.top!.location = window.self.location;
    }

    // Check for React DevTools
    const checkReactDevTools = () => {
      if (typeof window !== 'undefined') {
        const hasDevTools = (window as unknown as Record<string, unknown>).__REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (hasDevTools) {
          // Just log warning, don't block (too many false positives)
          console.warn('⚠️ DevTools detectado. Por favor, não tente inspecionar o conteúdo protegido.');
        }
      }
    };

    // Add event listeners
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('copy', handleCopy);
    window.addEventListener('beforeprint', handleBeforePrint);

    // Start detection loops
    const sizeCheckInterval = setInterval(devToolsDetector, 500);
    checkReactDevTools();

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('copy', handleCopy);
      window.removeEventListener('beforeprint', handleBeforePrint);
      clearInterval(sizeCheckInterval);
    };
  }, []);

  if (blocked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center p-8">
          <div className="text-6xl mb-4">🚫</div>
          <h1 className="text-3xl font-bold text-destructive mb-4">Acesso Negado</h1>
          <p className="text-muted-foreground">
            Ferramentas de desenvolvedor detectadas.
            <br />
            Este conteúdo está protegido.
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
