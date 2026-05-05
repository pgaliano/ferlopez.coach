"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { MessageCircle, Instagram, Star, Heart, Target, Users, ArrowRight, CheckCircle } from "lucide-react"
import Image from "next/image"

export default function HomePage() {
  const [openModal, setOpenModal] = useState<string | null>(null)

  const services = [
    {
      id: "expatriacion",
      title: "Coaching para Expatriación",
      description:
        "Apoyo especializado para personas que piensan en migrar o han migrado y buscan adaptarse a su nueva vida",
      features: ["Adaptación cultural", "Gestión del cambio", "Construcción de nueva identidad"],
      icon: Users,
      detailedContent: {
        description:
          "La expatriación es mucho más que cambiar de país. Es un proceso profundo de transformación personal que requiere acompañamiento especializado.",
        benefits: [
          "Gestión emocional del proceso migratorio",
          "Adaptación cultural y social",
          "Reconstrucción de la identidad profesional",
          "Manejo de la nostalgia y el duelo migratorio",
          "Construcción de nuevas redes de apoyo",
          "Integración familiar en el nuevo entorno",
        ],
        approach:
          "Mi enfoque se basa en mis conocimientos teóricos, lo aprendido en distintos campos holísticos y, por supuesto, en mi propia experiencia como expatriada. Entiendo las emociones, los miedos y las oportunidades que surgen en este proceso. Te acompaño con herramientas prácticas y contención emocional.",
      },
    },
    {
      id: "familia",
      title: "Coaching Familiar y Parejas",
      description: "Acompañamiento para familias y parejas en procesos de transformación",
      features: ["Comunicación efectiva", "Resolución de conflictos", "Fortalecimiento de vínculos"],
      icon: Heart,
      detailedContent: {
        description:
          "Las relaciones familiares y de pareja son el núcleo de nuestro bienestar. Cuando atraviesan crisis o cambios, necesitan atención especializada.",
        benefits: [
          "Mejora de la comunicación familiar",
          "Resolución constructiva de conflictos",
          "Fortalecimiento de vínculos afectivos",
          "Gestión de crisis familiares",
          "Adaptación a cambios vitales en familia",
          "Construcción de dinámicas saludables",
        ],
        approach:
          "Trabajo desde la vincularidad saludable, promoviendo el diálogo, la honestidad emocional y la construcción conjunta, especialmente en contextos de cambio y expatriación.",
      },
    },
    {
      id: "mindfulness",
      title: "Mindfulness y Bienestar",
      description: "Técnicas de mindfulness y psicología positiva para el bienestar integral",
      features: ["Técnicas de mindfulness", "Psicología positiva", "Gestión emocional"],
      icon: Target,
      detailedContent: {
        description:
          "El mindfulness y la psicología positiva son herramientas poderosas para vivir una vida más consciente, presente y plena.",
        benefits: [
          "Reducción del estrés y la ansiedad",
          "Mejora de la concentración y claridad mental",
          "Desarrollo de la inteligencia emocional",
          "Cultivo de la gratitud y el optimismo",
          "Fortalecimiento de la resiliencia",
          "Conexión con el momento presente",
        ],
        approach:
          "Integro técnicas de mindfulness con psicología positiva para ayudarte a desarrollar una vida más consciente, auténtica y conectada contigo misma.",
      },
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="font-sans font-bold text-lg sm:text-xl text-foreground">
                Fernanda López
                <span className="block text-xs font-serif text-muted-foreground">COACH</span>
              </div>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-foreground hover:text-primary transition-colors font-serif">
                Sobre Mí
              </a>
              <a href="#services" className="text-foreground hover:text-primary transition-colors font-serif">
                Servicios
              </a>
              <a href="#testimonials" className="text-foreground hover:text-primary transition-colors font-serif">
                Testimonios
              </a>
              <a href="#contact" className="text-foreground hover:text-primary transition-colors font-serif">
                Contacto
              </a>
            </div>
            <div className="flex items-center space-x-4">
              <a
                href="https://wa.me/+34604400484"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-secondary transition-colors"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/ferlopez_coach"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-secondary transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-12 sm:pt-24 sm:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6 sm:space-y-8">
              <div className="space-y-4">
                <Badge
                  variant="secondary"
                  className="w-fit text-xs sm:text-sm px-3 py-1"
                  style={{ backgroundColor: "#bca093", color: "#483c30" }}
                >
                  Te acompaño en tu vuelo
                </Badge>
                <h1 className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl text-foreground leading-tight lg:text-5xl">
                  Reconecta con vos
                  <span style={{ color: "#9fa292" }} className="block">
                    y crea tu nueva historia
                  </span>
                </h1>
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed font-serif">
                  Acompañamiento emocional especializado en expatriación y transformación vital. Brindo herramientas
                  prácticas y un espacio seguro para reconectar con tu identidad y bienestar.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row sm:gap-4">
                <Button
                  size="lg"
                  className="font-serif text-base px-6 py-3 h-auto"
                  style={{ backgroundColor: "#7d786d", color: "#edebe7" }}
                >
                  <span className="hidden sm:inline">Comienza Tu Transformación</span>
                  <span className="sm:hidden">Comienza Tu Transformación</span>
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="font-serif bg-transparent text-base px-6 py-3 h-auto"
                  style={{ borderColor: "#9fa292", color: "#7d786d" }}
                  asChild
                >
                  <a href="#about">Conoce Mi Historia</a>
                </Button>
              </div>
              <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:space-y-0 sm:space-x-6 pt-4">
                <div className="flex items-center space-x-3">
                  <div className="flex -space-x-2">
                    {[{ bg: "#d5d2d0" }, { bg: "#bca093" }, { bg: "#9fa292" }, { bg: "#7d786d" }].map((avatar, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full border-2 border-background"
                        style={{ backgroundColor: avatar.bg }}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground font-serif">
                    Personas de todo el mundo transformadas
                  </span>
                </div>
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                  <span className="text-sm text-muted-foreground ml-2 font-serif">Especialista certificada</span>
                </div>
              </div>
            </div>
            <div className="relative order-first lg:order-last">
              <div
                className="aspect-square rounded-2xl overflow-hidden"
                style={{ background: "linear-gradient(135deg, #9fa292, #bca093)" }}
              >
                <Image
                  src="/fernanda-lopez-new.png"
                  alt="Fernanda López - Life Coach Profesional"
                  width={600}
                  height={600}
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 border border-border rounded-xl p-4 shadow-lg"
                style={{ backgroundColor: "#bca093" }}
              >
                <div className="flex items-center space-x-3">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "#9fa292" }}
                  >
                    <Heart className="h-6 w-6" style={{ color: "#edebe7" }} />
                  </div>
                  <div>
                    <p className="font-medium font-serif text-base" style={{ color: "#483c30" }}>
                      Desde Málaga
                    </p>
                    <p className="text-sm font-serif" style={{ color: "#7d786d" }}>
                      Para el Mundo
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 sm:py-20" style={{ backgroundColor: "#d5d2d0" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-4">
                <h2 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground">Mi Historia</h2>
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed font-serif">
                  Mi propósito nace desde la experiencia personal de haber transitado mudanzas internas y externas,
                  cambios profundos de vida, y haber acompañado a otros en sus propios procesos de transformación.
                </p>
              </div>
              <div className="space-y-4">
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed font-serif">
                  Soy mamá de tres, estudié Derecho y trabajé muchos años en el Poder Judicial. Me animé a dar un giro y
                  me mudé con mi familia a España. Desde Málaga, me formé como Life Coach en la Escuela Internacional de
                  Coaching de Gisela Gilges, con quien trabajo actualmente.
                </p>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed font-serif">
                  Entiendo que migrar no es solo cambiar de geografía: es reinventarse, es soltar viejos roles, es
                  descubrir nuevas fortalezas, es encontrarse en nuevas versiones. Desde un enfoque empático y
                  profundamente humano, mi trabajo se basa en acompañar con herramientas concretas.
                </p>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed font-serif">
                  Me especialicé en mindfulness y psicología positiva. Creo comunidad en torno al proceso de la
                  expatriación, resignificándolo como una oportunidad de crecimiento personal y conexión interior.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                <div className="text-center p-4 rounded-lg" style={{ backgroundColor: "#edebe7" }}>
                  <div className="text-xl font-bold font-sans" style={{ color: "#7d786d" }}>
                    Empatía
                  </div>
                  <div className="text-sm font-serif" style={{ color: "#9fa292" }}>
                    Activa
                  </div>
                </div>
                <div className="text-center p-4 rounded-lg" style={{ backgroundColor: "#bca093" }}>
                  <div className="text-lg font-bold font-sans" style={{ color: "#483c30" }}>
                    Transformación
                  </div>
                  <div className="text-sm font-serif" style={{ color: "#7d786d" }}>
                    Consciente
                  </div>
                </div>
                <div className="text-center p-4 rounded-lg" style={{ backgroundColor: "#9fa292" }}>
                  <div className="text-xl font-bold font-sans" style={{ color: "#edebe7" }}>
                    Vincularidad
                  </div>
                  <div className="text-sm font-serif" style={{ color: "#edebe7" }}>
                    Saludable
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <Card className="p-4 sm:p-6 border-border" style={{ backgroundColor: "#bca093" }}>
                <CardContent className="space-y-4 p-0">
                  <div className="flex items-center space-x-3">
                    <div
                      className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: "#9fa292" }}
                    >
                      <Target className="h-5 w-5 sm:h-6 sm:w-6" style={{ color: "#edebe7" }} />
                    </div>
                    <div>
                      <h3 className="font-semibold font-sans text-sm sm:text-base" style={{ color: "#483c30" }}>
                        Mi Enfoque
                      </h3>
                      <p className="text-xs sm:text-sm font-serif" style={{ color: "#7d786d" }}>
                        Protagonistas de nuestra historia
                      </p>
                    </div>
                  </div>
                  <p className="leading-relaxed font-serif text-sm sm:text-base" style={{ color: "#483c30" }}>
                    "Te acompaño en tu vuelo" no es solo un lema: es una declaración de presencia, de contención y de
                    guía en los momentos de mayor incertidumbre.
                  </p>
                  <div className="space-y-2 pt-2">
                    {["Expatriación", "Familias y parejas", "Mindfulness y Bienestar"].map((item, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4" style={{ color: "#9fa292" }} />
                        <span className="text-xs sm:text-sm font-serif" style={{ color: "#483c30" }}>
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-12 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12 sm:mb-16">
            <h2 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground">
              Servicios de Coaching
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto font-serif">
              Acompañamiento emocional especializado con herramientas prácticas, contención empática y un espacio seguro
              para reconectar contigo misma.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border bg-card">
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl sm:text-2xl font-sans text-card-foreground">{service.title}</CardTitle>
                  <CardDescription className="text-base sm:text-lg text-muted-foreground font-serif">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-2 text-base">
                        <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground font-serif">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Dialog
                    open={openModal === service.id}
                    onOpenChange={(open) => setOpenModal(open ? service.id : null)}
                  >
                    <DialogTrigger asChild>
                      <Button className="w-full font-serif bg-transparent text-base px-4 py-3 h-auto" variant="outline">
                        Conoce Más
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto mx-4">
                      <DialogHeader>
                        <DialogTitle className="text-2xl sm:text-3xl font-sans flex items-center gap-3">
                          <service.icon className="h-6 w-6 text-primary" />
                          {service.title}
                        </DialogTitle>
                        <DialogDescription className="text-lg sm:text-xl font-serif">
                          {service.detailedContent.description}
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-6 mt-6">
                        <div>
                          <h4 className="font-semibold text-lg sm:text-xl mb-3 font-sans">
                            ¿Qué incluye este servicio?
                          </h4>
                          <ul className="space-y-2">
                            {service.detailedContent.benefits.map((benefit, idx) => (
                              <li key={idx} className="flex items-start space-x-2">
                                <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                <span className="font-serif text-base sm:text-lg">{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold text-lg sm:text-xl mb-3 font-sans">Mi Enfoque</h4>
                          <p className="font-serif leading-relaxed text-base sm:text-lg">
                            {service.detailedContent.approach}
                          </p>
                        </div>
                        <div className="flex flex-col gap-3 pt-4">
                          <Button
                            size="lg"
                            className="font-serif text-base px-6 py-3 h-auto"
                            style={{ backgroundColor: "#7d786d", color: "#edebe7" }}
                            asChild
                          >
                            <a href="https://wa.me/+34604400484" target="_blank" rel="noopener noreferrer">
                              <MessageCircle className="mr-2 h-5 w-5" />
                              Consulta por WhatsApp
                            </a>
                          </Button>
                          <Button
                            variant="outline"
                            size="lg"
                            className="font-serif bg-transparent text-base px-6 py-3 h-auto"
                            onClick={() => setOpenModal(null)}
                          >
                            Cerrar
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-12 sm:py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12 sm:mb-16">
            <h2 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground">
              Testimonios de grandes procesos
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto font-serif">
              Transformaciones reales de personas reales que dieron el salto para invertir en sí mismas.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                name: "Sofía M.",
                role: "Ejecutiva de Marketing",
                content:
                  "Fernanda me ayudó a hacer la transición de un trabajo corporativo que odiaba a comenzar mi propio negocio de consultoría exitoso. Su orientación fue invaluable.",
                rating: 5,
              },
              {
                name: "Matías R.",
                role: "Expatriado en Australia",
                content:
                  "Emigrar con mi familia a Australia fue abrumador hasta que encontré a Fernanda. Me ayudó a gestionar la incertidumbre, adaptarme a la nueva cultura y reconstruir mi identidad profesional. Ahora me siento en casa.",
                rating: 5,
              },
              {
                name: "Lucía K.",
                role: "Profesional Creativa",
                content:
                  "Estuve atrapada en parálisis de análisis durante años. Fernanda me ayudó a romper eso y finalmente lanzar mi proyecto soñado.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <Card key={index} className="border-border">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-4 font-serif">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <p className="font-semibold text-card-foreground font-serif text-base sm:text-lg">
                      {testimonial.name}
                    </p>
                    <p className="text-sm sm:text-base text-muted-foreground font-serif">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6 sm:space-y-8">
            <div className="space-y-4">
              <h2 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground">
                ¿Lista para Comenzar Tu Vuelo?
              </h2>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto font-serif">
                Da el primer paso hacia la vida consciente, conectada y plena que mereces. Conectemos y exploremos cómo
                podemos trabajar juntas en tu transformación.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:gap-4 justify-center items-center">
              <Button
                size="lg"
                className="font-serif text-base w-full sm:w-auto px-6 py-3 h-auto"
                style={{ backgroundColor: "#7d786d", color: "#edebe7" }}
                asChild
              >
                <a href="https://wa.me/+34604400484" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Mensaje por WhatsApp
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="font-serif bg-transparent text-base w-full sm:w-auto px-6 py-3 h-auto"
                style={{ borderColor: "#9fa292", color: "#9fa292" }}
                asChild
              >
                <a href="https://www.instagram.com/ferlopez_coach" target="_blank" rel="noopener noreferrer">
                  <Instagram className="mr-2 h-5 w-5" />
                  Sígueme en Instagram
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 sm:py-12" style={{ backgroundColor: "#d5d2d0" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4">
            <div className="font-sans font-bold text-2xl sm:text-3xl" style={{ color: "#483c30" }}>
              Fernanda López
              <span className="block text-base font-serif" style={{ color: "#7d786d" }}>
                COACH
              </span>
            </div>
            <p className="font-serif text-base sm:text-lg" style={{ color: "#483c30" }}>
              Te acompaño en tu vuelo hacia una vida consciente, conectada y plena
            </p>
            <p className="text-sm sm:text-base pt-4 font-serif" style={{ color: "#7d786d" }}>
              © 2025 Fernanda López Coach. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
