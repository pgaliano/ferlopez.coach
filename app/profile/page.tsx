"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MessageCircle, Calendar, Heart, Users, Brain, Globe } from "lucide-react"
import Image from "next/image"

export default function ProfilePage() {
  const socialLinks = [
    {
      name: "Website",
      icon: Globe,
      href: "https://ferlopezcoach.com",
      color: "bg-blue-500 hover:bg-blue-600",
    },
    {
      name: "WhatsApp",
      icon: MessageCircle,
      href: "https://wa.me/+34604400484",
      color: "bg-green-500 hover:bg-green-600",
    },
  ]

  const serviceLinks = [
    {
      title: "Sesión de Coaching Individual",
      description: "Acompañamiento personalizado para tu proceso de transformación",
      icon: Heart,
      href: "#contact",
    },
    {
      title: "Coaching para Expatriados",
      description: "Te acompaño en tu proceso de adaptación y crecimiento",
      icon: Users,
      href: "#contact",
    },
    {
      title: "Mindfulness y Bienestar",
      description: "Herramientas para una vida más consciente y plena",
      icon: Brain,
      href: "#contact",
    },
  ]

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#EDEBE7" }}>
      {/* Header */}
      <div className="pt-8 pb-6 px-4">
        <div className="max-w-md mx-auto text-center">
          {/* Profile Image */}
          <div className="relative w-32 h-32 mx-auto mb-6">
            <Image
              src="/fernanda-lopez-new.png"
              alt="Fernanda López Coach"
              fill
              className="rounded-full object-cover border-4 border-white shadow-lg"
            />
          </div>

          {/* Name and Title */}
          <h1 className="font-serif text-2xl font-bold mb-2" style={{ color: "#483C30" }}>
            Fernanda López
          </h1>
          <p className="font-serif text-lg mb-4" style={{ color: "#7D786D" }}>
            COACH
          </p>

          {/* Bio */}
          <p className="text-sm leading-relaxed mb-6" style={{ color: "#7D786D" }}>
            Te acompaño en tu vuelo hacia una vida más consciente y plena. Especializada en expatriación, mindfulness y
            transformación personal.
          </p>
        </div>
      </div>

      {/* Social Links */}
      <div className="px-4 mb-8">
        <div className="max-w-md mx-auto space-y-3">
          {socialLinks.map((link) => {
            const Icon = link.icon
            return (
              <Button
                key={link.name}
                asChild
                className={`w-full h-12 text-white font-medium ${link.color} transition-colors`}
              >
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  <Icon className="w-5 h-5 mr-3" />
                  {link.name}
                </a>
              </Button>
            )
          })}
        </div>
      </div>

      {/* Services */}
      <div className="px-4 mb-8">
        <div className="max-w-md mx-auto">
          <h2 className="font-serif text-xl font-bold text-center mb-6" style={{ color: "#483C30" }}>
            Mis Servicios
          </h2>
          <div className="space-y-4">
            {serviceLinks.map((service) => {
              const Icon = service.icon
              return (
                <Card key={service.title} className="border-0 shadow-sm" style={{ backgroundColor: "#D5D2D0" }}>
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <div className="p-2 rounded-full" style={{ backgroundColor: "#9FA292" }}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-serif font-semibold mb-1" style={{ color: "#483C30" }}>
                          {service.title}
                        </h3>
                        <p className="text-sm" style={{ color: "#7D786D" }}>
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <div className="px-4 pb-8">
        <div className="max-w-md mx-auto">
          <Button
            asChild
            className="w-full h-12 text-white font-medium transition-colors"
            style={{ backgroundColor: "#7D786D" }}
          >
            <a href="https://docs.google.com/forms/d/e/1FAIpQLSdEwQEASnXBUGEtOL4_p6rqaTADzJ2ZHUn9InT3AG0wT0I0Kg/viewform?usp=dialog" target="_blank" rel="noopener noreferrer">
              <Calendar className="w-5 h-5 mr-3" />
              Reserva tu Sesión - Formulario de Entrevista
            </a>
          </Button>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center pb-8">
        <p className="text-xs" style={{ color: "#7D786D" }}>
          © 2024 Fernanda López Coach
        </p>
      </div>
    </div>
  )
}
