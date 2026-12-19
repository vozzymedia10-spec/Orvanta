import { Hero } from "@/components/sections/Hero";
import { SeisErrores } from "@/components/sections/SeisErrores";
import { Metodo } from "@/components/sections/Metodo";
import { Portafolio } from "@/components/sections/Portafolio";
import { Paquetes } from "@/components/sections/Paquetes";
import { Preguntas } from "@/components/sections/Preguntas";
import { Contacto } from "@/components/sections/Contacto";
import { Juntura } from "@/components/ui/Juntura";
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
      <SeisErrores />
      <Metodo />
      <Juntura />
      <Portafolio />
      <Juntura />
      <Paquetes />
      <Preguntas />
      <Juntura />
      <Contacto />
      <RevealEngine />
    </>
  );
}
