"use client";

import { useEffect } from "react";
import React from "react";
import { useState } from "react";

export default function RedirectPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = React.use(params);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const API_BASE = "https://api.almera.es";

  useEffect(() => {
    const redirect = async () => {
      try {
        const res = await fetch(`${API_BASE}/${code}`, {
          method: "GET",
        });

        setLoading(false);

        if (!res.ok) {
          setError("El enlace no existe o ha expirado.")
          return;
        }

        const data = await res.json();
        window.location.href = data.original_url;
      } catch (error) {
        setError("Error al redirigir a la URL original");
      }
    };

    redirect();
  }, [code]);

  return (
    <div className="w-full h-screen flex justify-center text-lg">
      {loading ? <div className="animate-spin"></div> : error ? <p className="text-red-500">{error}</p> : ""}
    </div>
  );
}
