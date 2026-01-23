"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const messages = [
    "Configurar servidores no es sencillo.",
    "Los errores aparecen cuando menos lo esperas.",
    "El auto-hosting te obliga a entender cada capa.",
    "Pero cuando todo funciona… la satisfacción es total."
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black text-white flex items-center justify-center px-6">
      <div className="max-w-4xl w-full text-center space-y-10">
        
        {/* Hero */}
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          Construir. Romper. Aprender.
        </h1>

        <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto">
          Crear una aplicación desde cero y auto-hostearla no es solo código,
          es entender infraestructura, errores, tiempo y paciencia.
        </p>

        {/* Dynamic message */}
        <div className="h-10 flex items-center justify-center">
          <span className="text-indigo-400 text-xl font-medium transition-all duration-500">
            {messages[index]}
          </span>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {[
            {
              title: "Complejidad",
              text: "Redes, servidores, seguridad y despliegues fallidos forman parte del camino."
            },
            {
              title: "Aprendizaje",
              text: "Cada error te obliga a entender mejor cómo funciona realmente la web."
            },
            {
              title: "Satisfacción",
              text: "Nada se compara con ver todo funcionando gracias a tu propio esfuerzo."
            }
          ].map((card, i) => (
            <div
              key={i}
              className="bg-white/5 backdrop-blur rounded-xl p-6 border border-white/10 hover:border-indigo-500 transition"
            >
              <h3 className="text-xl font-semibold mb-3 text-indigo-400">
                {card.title}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                {card.text}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="pt-10">
          <button className="px-8 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 transition font-medium shadow-lg shadow-indigo-600/30">
            Seguir construyendo 🚀
          </button>
        </div>

      </div>
    </div>
  );
}
