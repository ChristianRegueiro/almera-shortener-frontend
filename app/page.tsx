"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast, Toaster } from "sonner";

export default function Home() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState<string | null>(null);
  const API_BASE = "https://api.almera.es";

  const handleShorten = async () => {
    if (!url) {
      toast.error("Introduce una URL válida");
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/shorten`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ original_url: url }),
      });

      if (!res.ok) {
        toast.error("No se pudo acortar la URL");
        return;
      }

      const data = await res.json();
      const generated = `${window.location.origin}/${data.short_code}`;
      setShortUrl(generated);
      toast.success("Enlace generado con éxito");
    } catch (error) {
      console.error(error);
      toast.error("Error conectando con el servidor");
    }
  };

  const handleCopy = async () => {
    if (shortUrl) {
      await navigator.clipboard.writeText(shortUrl);
      toast.success("Enlace copiado al portapapeles");
    }
  };

  return (
    <div className="w-full flex flex-col items-center pt-24 px-4">
      <Toaster />
      <div className="max-w-xl w-full text-center space-y-4">
        <h1 className="text-5xl font-bold tracking-tight">Almera Shortener</h1>
        <p className="text-muted-foreground text-lg">
          Acorta tus enlaces de forma rápida y sencilla. Genera URLs cortas
          para compartir en redes sociales, correos electrónicos y más.
        </p>
        <div className="flex gap-2 w-full max-w-md mx-auto pt-4">
          <Input
            placeholder="https://example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <Button onClick={handleShorten} className="px-6">
            Acortar
          </Button>
        </div>

        {shortUrl && (
          <Card className="w-full max-w-md mx-auto mt-6 shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">Enlace generado</CardTitle>
            </CardHeader>
            <CardDescription>
              Este enlace estará disponible durante 90 días.
            </CardDescription>
            <CardContent className="flex items-center justify-between gap-2">
              <span className="font-medium text-sm break-all">{shortUrl}</span>
              <Button
                variant="outline"
                onClick={handleCopy}
              >
                Copiar
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
