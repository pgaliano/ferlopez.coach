"use client";

import { Quote } from "lucide-react";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

const testimonials: Testimonial[] = [
  {
    quote: "Fernanda me ayudó a hacer la transición de un trabajo corporativo que odiaba a comenzar mi propio negocio de consultoría exitoso. Su orientación fue invaluable.",
    name: "Sofía M.",
    role: "Ejecutiva de Marketing",
  },
  {
    quote: "Emigrar con mi familia a Australia fue abrumador hasta que encontré a Fernanda. Me ayudó a gestionar la incertidumbre, adaptarme a la nueva cultura y reconstruir mi identidad profesional. Ahora me siento en casa.",
    name: "Matías R.",
    role: "Expatriado en Australia",
  },
  {
    quote: "Estuve atrapada en parálisis de análisis durante años. Fernanda me ayudó a romper eso y finalmente lanzar mi proyecto soñado.",
    name: "Lucía K.",
    role: "Profesional Creativa",
  },
  {
    quote: "Llegué agotada y sin saber quién era fuera del hospital. Fer me acompañó a reconectarme conmigo misma y a poner límites que cuidan mi energía. Hoy ejerzo con pasión y sin perderme.",
    name: "Elena V.",
    role: "Médica",
  },
  {
    quote: "Fer tiene la capacidad de hacerte las preguntas que nadie más se atreve a hacer. Gracias a su proceso tomé la decisión más importante de mi carrera con total claridad y sin miedo.",
    name: "Rodrigo P.",
    role: "Director Comercial",
  },
];

// Duplicate once — CSS animation moves -50% (= one full set) for a seamless loop
const track = [...testimonials, ...testimonials];

function TestimonialCard({ quote, name, role }: Testimonial) {
  return (
    <div className="flex-shrink-0 w-96 rounded-2xl border-2 bg-card border-border p-8 flex flex-col gap-4">
      <Quote size={24} className="text-accent-foreground opacity-60" />
      <p className="text-foreground text-base leading-relaxed italic flex-1">&ldquo;{quote}&rdquo;</p>
      <div className="pt-3 border-t border-border">
        <div className="font-semibold text-foreground text-base">{name}</div>
        <div className="text-muted-foreground text-sm">{role}</div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-12 sm:py-20 bg-muted/30 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12 sm:mb-16">
          <h2 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground">
            Testimonios de grandes procesos
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto font-serif">
            Transformaciones reales de personas reales que dieron el salto para invertir en sí mismas.
          </p>
        </div>
      </div>

      {/* Full-bleed marquee */}
      <div
        className="relative"
        style={{
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          maskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
        }}
      >
        <div className="flex gap-6 w-max animate-marquee">
          {track.map((card, i) => (
            <TestimonialCard key={i} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
}
