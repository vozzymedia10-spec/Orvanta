import { Hero } from "@/components/sections/Hero";
import { Problema } from "@/components/sections/Problema";
import { Metodo } from "@/components/sections/Metodo";
import { MomentoInteractivo } from "@/components/sections/MomentoInteractivo";
import { Servicios } from "@/components/sections/Servicios";
import { Portafolio } from "@/components/sections/Portafolio";
import { Paquetes } from "@/components/sections/Paquetes";
import { Preguntas } from "@/components/sections/Preguntas";
import { Contacto } from "@/components/sections/Contacto";
import { RevealEngine } from "@/components/ui/Reveal";
import { recursos } from "@/lib/recursos";

export default function Home() {
  return (
    <>
      <Hero
        hayVideo={recursos.heroVideo}
        hayVideo720={recursos.heroVideo720}
        hayPoster={recursos.heroPoster}
      />
      <Problema />
      <Metodo />
      <MomentoInteractivo />
      <Servicios />
      <Portafolio />
      <Paquetes />
      <Preguntas />
      <Contacto />
      <RevealEngine />
    </>
  );
}
