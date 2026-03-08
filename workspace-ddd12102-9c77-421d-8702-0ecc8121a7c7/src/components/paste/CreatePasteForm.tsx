'use client';

import { useState } from 'react';
import { Shield, Copy, Check, Link, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface CreatePasteFormProps {
  onSuccess?: (id: string) => void;
}

export function CreatePasteForm({ onSuccess }: CreatePasteFormProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [expiresIn, setExpiresIn] = useState('never');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    id: string;
    url: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!content.trim()) {
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/paste', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: title || undefined,
          content,
          expiresIn: expiresIn !== 'never' ? parseInt(expiresIn) : undefined,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setResult({
          id: data.id,
          url: data.url,
        });
        onSuccess?.(data.id);
      } else {
        alert(data.error || 'Erro ao criar paste');
      }
    } catch {
      alert('Erro ao criar paste');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (result) {
    return (
      <div className="w-full max-w-3xl mx-auto">
        <div className="code-block p-6">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Lock className="w-6 h-6 text-primary pulse-glow" />
            <h2 className="text-xl font-semibold gradient-text">Paste Criado com Sucesso!</h2>
          </div>

          <div className="space-y-4">
            {/* Paste URL */}
            <div className="bg-background/80 rounded-lg p-4 border border-border/50">
              <Label className="text-sm text-muted-foreground mb-2 block">URL do Paste</Label>
              <div className="flex items-center gap-2">
                <code className="flex-1 font-mono text-sm text-primary truncate">
                  {typeof window !== 'undefined' ? window.location.origin : ''}{result.url}
                </code>
                <Button
                  onClick={() => handleCopy(`${typeof window !== 'undefined' ? window.location.origin : ''}${result.url}`)}
                  variant="outline"
                  size="sm"
                  className="shrink-0"
                >
                  {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>
            </div>

            {/* Executor code */}
            <div className="bg-background/80 rounded-lg p-4 border border-border/50">
              <Label className="text-sm text-muted-foreground mb-2 block">Código para Executor</Label>
              <div className="flex items-center gap-2">
                <code className="flex-1 font-mono text-sm text-green-400 truncate">
                  loadstring(game:HttpGet("{typeof window !== 'undefined' ? window.location.origin : ''}/api/raw/{result.id}"))()
                </code>
                <Button
                  onClick={() => handleCopy(`loadstring(game:HttpGet("${typeof window !== 'undefined' ? window.location.origin : ''}/api/raw/${result.id}"))()`)}
                  variant="outline"
                  size="sm"
                  className="shrink-0"
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button
                onClick={() => window.open(result.url, '_blank')}
                className="flex-1 btn-primary"
              >
                <Link className="w-4 h-4 mr-2" />
                Ver Paste
              </Button>
              <Button
                onClick={() => {
                  setResult(null);
                  setTitle('');
                  setContent('');
                }}
                variant="outline"
                className="flex-1"
              >
                Criar Novo
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto space-y-4">
      {/* Title */}
      <div>
        <Label htmlFor="title" className="text-sm text-muted-foreground">
          Título (opcional)
        </Label>
        <Input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Meu Script Incrível"
          className="bg-card border-border focus:border-primary focus:ring-primary/20"
          maxLength={100}
        />
      </div>

      {/* Content */}
      <div>
        <Label htmlFor="content" className="text-sm text-muted-foreground">
          Código / Script
        </Label>
        <Textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="-- Cole seu script aqui..."
          className="min-h-[300px] font-mono text-sm bg-card border-border focus:border-primary focus:ring-primary/20 resize-y"
          required
        />
        <div className="flex justify-between items-center mt-1">
          <span className="text-xs text-muted-foreground">
            {content.length.toLocaleString()} caracteres
          </span>
          <span className="text-xs text-muted-foreground">
            Máximo: 500KB
          </span>
        </div>
      </div>

      {/* Expiration */}
      <div>
        <Label htmlFor="expires" className="text-sm text-muted-foreground">
          Expiração
        </Label>
        <Select value={expiresIn} onValueChange={setExpiresIn}>
          <SelectTrigger className="bg-card border-border focus:border-primary">
            <SelectValue placeholder="Selecione..." />
          </SelectTrigger>
          <SelectContent className="bg-card border-border">
            <SelectItem value="never">Nunca</SelectItem>
            <SelectItem value="1">1 hora</SelectItem>
            <SelectItem value="24">24 horas</SelectItem>
            <SelectItem value="168">7 dias</SelectItem>
            <SelectItem value="720">30 dias</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Submit */}
      <Button
        type="submit"
        disabled={loading || !content.trim()}
        className="w-full btn-primary py-6 text-lg"
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Salvando...
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Salvar & Proteger
          </span>
        )}
      </Button>

      {/* Info */}
      <p className="text-xs text-center text-muted-foreground">
        Seu script será protegido e só poderá ser acessado por executores Roblox autorizados.
      </p>
    </form>
  );
}
