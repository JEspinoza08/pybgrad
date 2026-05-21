import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import {
  Award, Camera, Film, GraduationCap, ScrollText, Sparkles, Theater, Video,
  Instagram, Facebook, MessageCircle, MapPin, Mail, Phone, Menu, X, ChevronRight, Quote, Play
} from "lucide-react";

import logo from "@/assets/logo.jpg";
import hero from "@/assets/hero.jpg";
import g1 from "@/assets/g1.jpg";
import g2 from "@/assets/g2.jpg";
import g3 from "@/assets/g3.jpg";
import g4 from "@/assets/g4.jpg";
import g5 from "@/assets/g5.jpg";
import g6 from "@/assets/g6.jpg";
import g7 from "@/assets/g7.jpg";
import cta from "@/assets/cta.jpg";


const WHATSAPP = "51960942204";
const waLink = (msg: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#nosotros", label: "Nosotros" },
    { href: "#servicios", label: "Servicios" },
    { href: "#galeria", label: "Galería" },
    { href: "#proceso", label: "Proceso" },
    { href: "#contacto", label: "Contacto" },
  ];
  return (
    <header className="fixed top-0 z-50 w-full">
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-transparent backdrop-blur-[2px]" />
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a href="#" className="flex items-center gap-3">
          <img src={logo} alt="PyB Graduaciones" className="h-10 w-10 rounded-sm bg-white object-contain p-0.5" />
          <div className="leading-tight text-cream">
            <div className="font-display text-lg tracking-wide">PyB</div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-gold">Graduaciones</div>
          </div>
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-xs uppercase tracking-[0.2em] text-cream/80 transition hover:text-gold">{l.label}</a>
            </li>
          ))}
        </ul>
        <a href={waLink("Hola PyB, quisiera información sobre sus ceremonias.")} target="_blank" rel="noopener noreferrer"
           className="hidden md:inline-flex items-center gap-2 border border-gold/60 px-5 py-2 text-xs uppercase tracking-[0.2em] text-cream transition hover:bg-gold hover:text-ink">
          Cotizar <ChevronRight className="h-3 w-3" />
        </a>
        <button onClick={() => setOpen(!open)} className="md:hidden text-cream" aria-label="Menú">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>
      {open && (
        <div className="relative md:hidden bg-ink/95 backdrop-blur-lg">
          <ul className="flex flex-col gap-4 px-6 py-6">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} onClick={() => setOpen(false)} className="block text-cream uppercase tracking-[0.2em] text-sm">{l.label}</a></li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] w-full overflow-hidden bg-ink">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img src={hero} alt="Ceremonia de graduación PyB" className="h-full w-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/90" />
        <div className="absolute inset-0 vignette" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 1 }}
          className="mb-6 flex items-center gap-3 text-gold">
          <span className="h-px w-10 bg-gold/60" />
          <span className="text-[10px] uppercase tracking-[0.4em]">Desde 1992 · Lima, Perú</span>
          <span className="h-px w-10 bg-gold/60" />
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl font-light leading-[1.02] text-cream sm:text-7xl md:text-8xl">
          Celebramos tus metas,<br />
          <span className="italic gold-gradient">bendecimos tus sueños</span>
        </motion.h1>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1 }}
          className="mt-8 max-w-2xl text-base font-light leading-relaxed text-cream/80 sm:text-lg">
          Más de 33 años creando ceremonias de graduación inolvidables para las principales universidades del Perú.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 1 }}
          className="mt-12 flex flex-col items-center gap-4 sm:flex-row">
          <a href={waLink("Hola PyB, quisiera solicitar información sobre sus ceremonias de graduación.")} target="_blank" rel="noopener noreferrer"
             className="group inline-flex items-center gap-2 bg-gold px-8 py-4 text-xs uppercase tracking-[0.25em] text-ink transition hover:bg-gold-soft">
            Solicitar Información
            <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
          <a href="#galeria"
             className="inline-flex items-center gap-2 border border-cream/40 px-8 py-4 text-xs uppercase tracking-[0.25em] text-cream transition hover:border-gold hover:text-gold">
            Ver Galería
          </a>
        </motion.div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-cream/60">
        <div className="flex flex-col items-center gap-2">
          <span className="text-[9px] uppercase tracking-[0.4em]">Scroll</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }} className="h-8 w-px bg-gold/60" />
        </div>
      </motion.div>
    </section>
  );
}

function Section({ id, children, className = "" }: { id?: string; children: React.ReactNode; className?: string }) {
  return <section id={id} className={`relative px-6 py-24 sm:py-32 ${className}`}>{children}</section>;
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-center gap-3 text-gold">
      <span className="h-px w-8 bg-gold" />
      <span className="text-[10px] uppercase tracking-[0.4em]">{children}</span>
    </div>
  );
}

function About() {
  return (
    <Section id="nosotros" className="bg-cream">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
          <Eyebrow>Sobre Nosotros</Eyebrow>
          <h2 className="font-display text-4xl font-light leading-tight text-ink sm:text-5xl md:text-6xl">
            Tres décadas honrando<br /><span className="italic text-gold">los momentos que importan.</span>
          </h2>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-ink/75">
            <p>
              Desde 1992, en <strong className="text-ink">PyB Graduaciones</strong> hemos tenido el privilegio de acompañar a miles de familias peruanas en uno de los días más significativos de su vida: el momento en que sus hijos se convierten en profesionales.
            </p>
            <p>
              Diseñamos y producimos ceremonias universitarias y protocolares con la elegancia, el rigor y la sensibilidad emocional que merece un logro de esa magnitud. Cada detalle —desde la toga hasta el último aplauso— está pensado para quedar en la memoria.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-ink/10 pt-8">
            {[
              { n: "33+", l: "Años" },
              { n: "500+", l: "Ceremonias" },
              { n: "40+", l: "Universidades" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-4xl text-gold sm:text-5xl">{s.n}</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.25em] text-ink/60">{s.l}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}
          className="relative">
          <div className="relative aspect-[4/5] overflow-hidden">
            <img src={g1} alt="Momento emocional en ceremonia" loading="lazy" className="h-full w-full object-cover" width={1024} height={1280} />
          </div>
          <div className="absolute -bottom-8 -left-8 hidden aspect-square w-48 overflow-hidden border-8 border-cream sm:block">
            <img src={g5} alt="Diploma con cinta dorada" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="absolute -top-6 -right-6 hidden border border-gold bg-cream px-6 py-4 sm:block">
            <div className="font-display text-3xl text-ink">1992</div>
            <div className="text-[9px] uppercase tracking-[0.3em] text-ink/60">Año de fundación</div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

const services = [
  { icon: GraduationCap, title: "Organización de Ceremonias", desc: "Producción integral de ceremonias universitarias y protocolares." },
  { icon: Film, title: "Producción Audiovisual", desc: "Pantallas LED, sonido profesional y dirección técnica en vivo." },
  { icon: Camera, title: "Fotografía Profesional", desc: "Cobertura completa con fotógrafos especializados en ceremonias." },
  { icon: ScrollText, title: "Toga y Birrete", desc: "Vestuario académico de alta calidad con servicio personalizado." },
  { icon: Theater, title: "Escenarios y Protocolo", desc: "Escenografía elegante, protocolo formal y atención a cada detalle." },
  { icon: Award, title: "Diplomas y Reconocimientos", desc: "Diseño e impresión premium de diplomas, medallas y placas." },
  { icon: Sparkles, title: "Cobertura en Universidades", desc: "Logística y montaje en los principales auditorios y campus del país." },
  { icon: Video, title: "Videos Resumen Cinematic", desc: "Edición cinematográfica que captura la emoción del momento." },
];

function Services() {
  return (
    <Section id="servicios" className="bg-ink text-cream">
      <div className="mx-auto max-w-7xl">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-3xl text-center">
          <Eyebrow>Nuestros Servicios</Eyebrow>
          <h2 className="font-display text-4xl font-light leading-tight sm:text-5xl md:text-6xl">
            Todo lo que tu ceremonia necesita,<br /><span className="italic text-gold">en un solo equipo.</span>
          </h2>
        </motion.div>

        <div className="mt-20 grid gap-px bg-cream/10 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <motion.div key={s.title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.05, duration: 0.6 }}
              className="group relative bg-ink p-8 transition hover:bg-ink-soft">
              <s.icon className="h-7 w-7 text-gold transition group-hover:scale-110" strokeWidth={1.2} />
              <h3 className="mt-6 font-display text-xl font-medium text-cream">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/60">{s.desc}</p>
              <div className="mt-6 h-px w-8 bg-gold/40 transition group-hover:w-16" />
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

const gallery = [
  { src: g4, span: "row-span-2", alt: "Birretes al aire" },
  { src: g6, span: "", alt: "Promoción graduada" },
  { src: g3, span: "", alt: "Entrega de diploma" },
  { src: g1, span: "row-span-2", alt: "Abrazo familiar emocional" },
  { src: g2, span: "", alt: "Escenario ceremonial" },
  { src: g7, span: "", alt: "Producción audiovisual" },
  { src: g5, span: "", alt: "Diploma con cinta dorada" },
  { src: hero, span: "col-span-2", alt: "Promoción celebrando" },
];

function Gallery() {
  const [lightbox, setLightbox] = useState<string | null>(null);
  return (
    <Section id="galeria" className="bg-cream">
      <div className="mx-auto max-w-7xl">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Eyebrow>Galería Premium</Eyebrow>
            <h2 className="font-display text-4xl font-light leading-tight text-ink sm:text-5xl md:text-6xl">
              Instantes que<br /><span className="italic text-gold">cuentan historias.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink/60">
            Una selección de momentos capturados a lo largo de nuestras ceremonias —el orgullo, la emoción, la huella.
          </p>
        </motion.div>

        <div className="mt-16 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:grid-cols-3 md:grid-cols-4">
          {gallery.map((g, i) => (
            <motion.button key={i} onClick={() => setLightbox(g.src)}
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ delay: i * 0.05, duration: 0.6 }}
              className={`group relative overflow-hidden bg-ink ${g.span}`}>
              <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
              <div className="absolute bottom-0 left-0 p-4 text-cream opacity-0 transition group-hover:opacity-100">
                <Sparkles className="h-4 w-4 text-gold" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {lightbox && (
        <div onClick={() => setLightbox(null)} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-6 backdrop-blur-md">
          <button className="absolute top-6 right-6 text-cream"><X className="h-8 w-8" /></button>
          <img src={lightbox} alt="" className="max-h-[90vh] max-w-full object-contain" />
        </div>
      )}
    </Section>
  );
}

function MomentosVideo() {
  return (
    <Section className="relative overflow-hidden bg-ink text-cream">
      <div className="absolute inset-0 opacity-40">
        <img src={g4} alt="" className="h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/60 to-ink" />
      </div>
      <div className="relative mx-auto max-w-5xl text-center">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <Eyebrow>Cinematic Storytelling</Eyebrow>
          <h2 className="font-display text-4xl font-light leading-[1.05] sm:text-6xl md:text-7xl">
            Momentos que quedan<br /><span className="italic gold-gradient">para siempre.</span>
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-cream/70">
            Filmamos cada ceremonia como una pieza cinematográfica. Porque el día que recuerdas para toda la vida merece contarse como tal.
          </p>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
          className="relative mt-16 aspect-video overflow-hidden border border-gold/30">
          <img src={g7} alt="Producción cinematográfica" loading="lazy" className="h-full w-full object-cover" />
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <button className="group flex h-20 w-20 items-center justify-center rounded-full border border-gold bg-ink/60 backdrop-blur-md transition hover:bg-gold">
              <Play className="ml-1 h-8 w-8 text-gold transition group-hover:text-ink" fill="currentColor" />
            </button>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

const testimonials = [
  { q: "Una ceremonia impecable. Mi familia no paraba de emocionarse. PyB convirtió un día importante en un recuerdo eterno.", a: "Valeria Salazar", r: "Egresada · Derecho" },
  { q: "33 años de experiencia se notan en cada detalle. Desde la coordinación hasta el video final, todo fue de otro nivel.", a: "Luis Cárdenas", r: "Padre de familia" },
  { q: "Profesionalismo, elegancia y emoción. No imaginé que graduarme se pudiera sentir tan especial.", a: "Andrea Quispe", r: "Egresada · Ingeniería" },
];

function Testimonials() {
  const [i, setI] = useState(0);
  return (
    <Section className="bg-champagne">
      <div className="mx-auto max-w-5xl">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center">
          <Eyebrow>Experiencias</Eyebrow>
          <h2 className="font-display text-4xl font-light leading-tight text-ink sm:text-5xl md:text-6xl">
            Lo que dicen <span className="italic text-gold">nuestras familias.</span>
          </h2>
        </motion.div>

        <div className="relative mt-16">
          <Quote className="mx-auto h-12 w-12 text-gold/40" strokeWidth={1} />
          <motion.blockquote key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="mx-auto mt-6 max-w-3xl text-center font-display text-2xl font-light italic leading-relaxed text-ink sm:text-3xl md:text-4xl">
            "{testimonials[i].q}"
          </motion.blockquote>
          <div className="mt-10 text-center">
            <div className="font-medium text-ink">{testimonials[i].a}</div>
            <div className="mt-1 text-[10px] uppercase tracking-[0.3em] text-ink/60">{testimonials[i].r}</div>
          </div>
          <div className="mt-10 flex justify-center gap-3">
            {testimonials.map((_, idx) => (
              <button key={idx} onClick={() => setI(idx)} aria-label={`Testimonio ${idx + 1}`}
                className={`h-px transition-all ${idx === i ? "w-12 bg-gold" : "w-6 bg-ink/30"}`} />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

const universidades = [
  "UNMSM", "PUCP", "U. de Lima", "UPC", "USIL", "UTP", "URP", "USMP", "UNI", "UAP", "UCV", "UNFV",
];
const timeline = [
  { y: "1992", t: "Fundación", d: "Nace PyB Graduaciones con la primera ceremonia en Lima." },
  { y: "2005", t: "Expansión nacional", d: "Producimos ceremonias en universidades de provincias." },
  { y: "2015", t: "Producción cinematográfica", d: "Incorporamos pantallas LED y video cinematic." },
  { y: "2025", t: "33 años", d: "Más de 500 ceremonias y 40 universidades a lo largo del país." },
];

function Universities() {
  return (
    <Section className="bg-cream">
      <div className="mx-auto max-w-7xl">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <Eyebrow>Universidades & Promociones</Eyebrow>
          <h2 className="font-display text-4xl font-light leading-tight text-ink sm:text-5xl md:text-6xl">
            Han confiado en <span className="italic text-gold">PyB.</span>
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-3 gap-px bg-ink/10 sm:grid-cols-4 md:grid-cols-6">
          {universidades.map((u) => (
            <div key={u} className="flex aspect-[3/2] items-center justify-center bg-cream p-4 transition hover:bg-champagne">
              <span className="font-display text-lg text-ink/70 sm:text-xl">{u}</span>
            </div>
          ))}
        </div>

        <div className="mt-24 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {timeline.map((m, i) => (
            <motion.div key={m.y} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="relative border-t border-gold pt-6">
              <div className="font-display text-3xl text-gold">{m.y}</div>
              <div className="mt-2 text-sm font-medium uppercase tracking-widest text-ink">{m.t}</div>
              <p className="mt-3 text-sm leading-relaxed text-ink/60">{m.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

const process = [
  { n: "01", t: "Coordinación", d: "Reunión inicial para entender la visión de la promoción y la universidad." },
  { n: "02", t: "Planeamiento", d: "Diseño del evento, cronograma, escenografía y producción técnica." },
  { n: "03", t: "Producción", d: "Montaje, ensayos y coordinación con autoridades académicas." },
  { n: "04", t: "Ceremonia", d: "Ejecución protocolar impecable, dirección técnica en vivo." },
  { n: "05", t: "Entrega de recuerdos", d: "Fotografía, video cinematic y diplomas listos para la posteridad." },
];

function Process() {
  return (
    <Section id="proceso" className="bg-ink text-cream">
      <div className="mx-auto max-w-7xl">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center">
          <Eyebrow>Nuestro Proceso</Eyebrow>
          <h2 className="font-display text-4xl font-light leading-tight sm:text-5xl md:text-6xl">
            Cinco pasos hacia una <span className="italic text-gold">ceremonia inolvidable.</span>
          </h2>
        </motion.div>

        <div className="mt-20 grid gap-12 md:grid-cols-5">
          {process.map((p, i) => (
            <motion.div key={p.n} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="relative">
              <div className="font-display text-6xl text-gold/30">{p.n}</div>
              <div className="mt-4 h-px w-12 bg-gold" />
              <h3 className="mt-4 font-display text-xl text-cream">{p.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/60">{p.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function CTA() {
  return (
    <section className="relative overflow-hidden bg-ink py-32 text-cream sm:py-40">
      <div className="absolute inset-0 opacity-30">
        <img src={cta} alt="" className="h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/70 to-ink" />
      </div>
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <div className="mx-auto mb-8 h-px w-16 bg-gold" />
          <h2 className="font-display text-4xl font-light italic leading-tight sm:text-6xl md:text-7xl">
            "Cada graduación merece<br />
            <span className="gold-gradient">ser inolvidable."</span>
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-base text-cream/70">
            Coordina tu ceremonia con el equipo de mayor experiencia del Perú. Te respondemos por WhatsApp en minutos.
          </p>
          <a href={waLink("Hola PyB, quiero coordinar una ceremonia de graduación. ¿Pueden enviarme información?")}
             target="_blank" rel="noopener noreferrer"
             className="group mt-12 inline-flex items-center gap-3 bg-gold px-10 py-5 text-xs uppercase tracking-[0.3em] text-ink transition hover:bg-gold-soft">
            <MessageCircle className="h-5 w-5" />
            Escribir por WhatsApp
            <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <Section id="contacto" className="bg-cream">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <Eyebrow>Contacto</Eyebrow>
          <h2 className="font-display text-4xl font-light leading-tight text-ink sm:text-5xl md:text-6xl">
            Hablemos de tu <span className="italic text-gold">ceremonia.</span>
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-ink/70">
            Estamos en Lima, Perú. Atendemos universidades en todo el país. Escríbenos y diseñamos juntos una propuesta a la medida.
          </p>

          <div className="mt-10 space-y-5">
            <a href={waLink("Hola PyB, me gustaría más información.")} target="_blank" rel="noopener noreferrer"
               className="flex items-center gap-4 group">
              <div className="flex h-12 w-12 items-center justify-center border border-gold text-gold transition group-hover:bg-gold group-hover:text-ink">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-ink/50">WhatsApp</div>
                <div className="font-display text-xl text-ink">+51 960 942 204</div>
              </div>
            </a>
            <a href="tel:+51960942204" className="flex items-center gap-4 group">
              <div className="flex h-12 w-12 items-center justify-center border border-gold text-gold transition group-hover:bg-gold group-hover:text-ink">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-ink/50">Teléfono</div>
                <div className="font-display text-xl text-ink">960 942 204</div>
              </div>
            </a>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center border border-gold text-gold">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-ink/50">Ubicación</div>
                <div className="font-display text-xl text-ink">Lima, Perú</div>
              </div>
            </div>
            <div className="flex gap-3 pt-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                 className="flex h-11 w-11 items-center justify-center border border-ink/20 text-ink transition hover:border-gold hover:text-gold">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"
                 className="flex h-11 w-11 items-center justify-center border border-ink/20 text-ink transition hover:border-gold hover:text-gold">
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>

        <motion.form variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const msg = `Hola PyB, soy ${f.get("name")}.\n${f.get("message")}\nContacto: ${f.get("email")}`;
            window.open(waLink(msg), "_blank");
          }}
          className="space-y-6 border border-ink/10 bg-white p-8 sm:p-12">
          {[
            { n: "name", l: "Nombre completo", t: "text" },
            { n: "email", l: "Correo o teléfono", t: "text" },
            { n: "university", l: "Universidad / Promoción", t: "text" },
          ].map((f) => (
            <div key={f.n}>
              <label className="block text-[10px] uppercase tracking-[0.3em] text-ink/60">{f.l}</label>
              <input name={f.n} type={f.t} required
                     className="mt-2 w-full border-b border-ink/20 bg-transparent py-3 text-ink outline-none transition focus:border-gold" />
            </div>
          ))}
          <div>
            <label className="block text-[10px] uppercase tracking-[0.3em] text-ink/60">Mensaje</label>
            <textarea name="message" rows={4} required
                      className="mt-2 w-full border-b border-ink/20 bg-transparent py-3 text-ink outline-none transition focus:border-gold" />
          </div>
          <button type="submit"
                  className="group inline-flex w-full items-center justify-center gap-3 bg-ink py-4 text-xs uppercase tracking-[0.3em] text-cream transition hover:bg-gold hover:text-ink">
            Enviar mensaje <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </button>
        </motion.form>
      </div>

      <div className="mx-auto mt-20 max-w-7xl overflow-hidden border border-ink/10">
        <iframe
          title="Lima, Perú"
          src="https://www.openstreetmap.org/export/embed.html?bbox=-77.15%2C-12.15%2C-76.95%2C-11.95&layer=mapnik"
          className="h-[360px] w-full grayscale" loading="lazy"
        />
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <img src={logo} alt="PyB" className="h-12 w-12 rounded-sm bg-white object-contain p-1" />
              <div>
                <div className="font-display text-2xl">PyB Graduaciones</div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-gold">Desde 1992</div>
              </div>
            </div>
            <p className="mt-6 max-w-md font-display text-2xl italic leading-snug text-cream/80">
              "Celebramos tus metas,<br />bendecimos tus sueños."
            </p>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-gold">Navegación</h4>
            <ul className="mt-5 space-y-3 text-sm text-cream/70">
              {["Nosotros","Servicios","Galería","Proceso","Contacto"].map((l) => (
                <li key={l}><a href={`#${l.toLowerCase().replace("í","i").replace("ó","o")}`} className="hover:text-gold">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-gold">Contacto</h4>
            <ul className="mt-5 space-y-3 text-sm text-cream/70">
              <li className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-gold" /> 960 942 204</li>
              <li className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-gold" /> contacto@pybgraduaciones.pe</li>
              <li className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-gold" /> Lima, Perú</li>
            </ul>
            <div className="mt-5 flex gap-3">
              <a href="https://instagram.com" aria-label="Instagram" className="text-cream/60 hover:text-gold"><Instagram className="h-4 w-4" /></a>
              <a href="https://facebook.com" aria-label="Facebook" className="text-cream/60 hover:text-gold"><Facebook className="h-4 w-4" /></a>
              <a href={waLink("Hola PyB")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="text-cream/60 hover:text-gold"><MessageCircle className="h-4 w-4" /></a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 text-[10px] uppercase tracking-[0.25em] text-cream/40 sm:flex-row">
          <span>© {new Date().getFullYear()} PyB Graduaciones · Lima, Perú</span>
          <span>33+ años honrando tus logros</span>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppFloat() {
  return (
    <a href={waLink("Hola PyB, quisiera información.")} target="_blank" rel="noopener noreferrer"
       aria-label="WhatsApp"
       className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-black/30 transition hover:scale-110">
      <MessageCircle className="h-6 w-6" fill="currentColor" />
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-30" />
    </a>
  );
}

export default function App() {
  return (
    <main className="bg-cream">
      <Nav />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <MomentosVideo />
      <Testimonials />
      <Universities />
      <Process />
      <CTA />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
