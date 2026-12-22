import { Code2, Mail, MessageCircleMore, FolderGit2, ArrowUpRight, ArrowDown, Link2, FileDown } from "lucide-react";
import jhonPhoto from "./assets/jhon.png";

function SectionLabel({ index, name }) {
  return (
    <div className="flex items-center gap-3 mb-8">
      <span className="font-mono text-cyan text-sm">{index}</span>
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-muted">{name}</span>
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}

const LINKS = [
  {
    n: "01",
    group: "PROYECTOS",
    label: "Ver proyectos",
    icon: FolderGit2,
    scrollTo: "log",
  },
  {
    n: "02",
    group: "CÓDIGO",
    label: "GitHub",
    icon: Code2,
    href: "https://github.com/JhonOlivera",
    external: true,
  },
  {
    n: "03",
    group: "REDES",
    label: "LinkedIn",
    icon: Link2,
    href: "https://www.linkedin.com/in/jhon-edwin-olivera-duarte-25a05b344/",
    external: true,
  },
  {
    n: "04",
    group: "CONTACTO",
    label: "Escríbeme",
    icon: MessageCircleMore,
    scrollTo: "contacto",
  },
  {
    n: "05",
    group: "EMAIL",
    label: "Enviar correo",
    icon: Mail,
    href: "mailto:jhonedwinolivera2018@gmail.com",
    external: true,
  },
    {
    n: "06",
    group: "DOCUMENTO",
    label: "Descargar CV (PDF)",
    icon: FileDown,
    href: "/CV-Jhon-Olivera.pdf",
    external: true,
  },
];

function LinkCard({ n, group, label, icon: Icon, href, scrollTo, external }) {
  const inner = (
    <div className="flex items-center gap-4 bg-panel border border-line rounded-lg px-5 py-4 hover:border-cyan/50 transition-colors">
      <span className="w-10 h-10 shrink-0 rounded-md border border-line flex items-center justify-center text-cyan">
        <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
      </span>
      <span className="flex-1 text-left">
        <span className="block font-mono text-[10px] tracking-[0.2em] text-muted mb-1">
          {n} — {group}
        </span>
        <span className="block font-display font-bold text-base text-ink">{label}</span>
      </span>
      {external ? (
        <ArrowUpRight size={18} className="text-muted shrink-0" aria-hidden="true" />
      ) : (
        <ArrowDown size={18} className="text-muted shrink-0" aria-hidden="true" />
      )}
    </div>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer">
        {inner}
      </a>
    );
  }
  return <a href={`#${scrollTo}`}>{inner}</a>;
}

function ProfileLanding() {
  return (
    <section
      id="inicio"
      className="min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center relative overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-60"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <p className="relative font-mono text-[11px] tracking-[0.4em] text-muted mb-14">
        JEOD.DEV — CV
      </p>

      <div className="relative mb-8">
        <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full border-[6px] border-panel2 bg-panel2 overflow-hidden shadow-2xl shadow-black/60">
          <img
            src={jhonPhoto}
            alt="Jhon Edwin Olivera Duarte"
            className="w-full h-full object-cover grayscale contrast-125"
          />
        </div>
        <span className="absolute bottom-2 right-2 w-4 h-4 rounded-full bg-cyan border-4 border-void" />
      </div>

      <h1 className="relative font-display font-extrabold text-4xl sm:text-5xl text-ink mb-3">
        Jhon Edwin Olivera Duarte
      </h1>
      <p className="relative font-mono text-xs text-muted tracking-widest mb-2">@JhonOlivera</p>
      <p className="relative font-mono text-xs text-muted tracking-wide mb-16">
        Estudiante Full-Stack · Ibagué, Colombia
      </p>

      <p className="relative font-mono text-[11px] tracking-[0.3em] text-muted mb-6">
        ¿QUÉ QUIERES CONOCER?
      </p>

      <div className="relative w-full max-w-lg flex flex-col gap-3">
        {LINKS.map((l) => (
          <LinkCard key={l.label} {...l} />
        ))}
      </div>
    </section>
  );
}

const STACK = [
  {
    group: "backend",
    items: ["Java","Python", "Spring Boot","Django","Node.js"],
  },
  {
    group: "frontend",
    items: ["Angular","React", "Vite", "Tailwind CSS", "HTML / CSS / JS"],
  },
  {
    group:"Datos  y nube",
    items:["MYSQL","PostgreSQL","MongoDB","Redis","AWS","Docker","Kubernetes"]
  },
  {
    group: "herramientas",
    items: ["Git & GitHub", "Vercel", "Render","Railway"],
  },
];

function Stack() {
  return (
    <section id="stack" className="px-6 md:px-16 py-24 border-t border-line">
      <SectionLabel index="01" name="Stack técnico" />
      <div className="grid md:grid-cols-4 gap-6">
        {STACK.map((s) => (
          <div key={s.group} className="bg-panel border border-line rounded-lg p-6 hover:border-cyan/40 transition-colors">
            <p className="font-mono text-xs text-red mb-4">// {s.group}</p>
            <ul className="space-y-2.5">
              {s.items.map((item) => (
                <li key={item} className="font-sans text-sm text-ink flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-cyan rounded-full shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
const GH = "https://github.com/JhonOlivera/";
const COMMITS = [
  {
    hash: "b71d3e9",
    ref: "HEAD",
    title: "InvenPro",
    body: "Sistema de inventario full-stack. Backend en Spring Boot con arquitectura por capas y autenticación; frontend en Angular 19 con MySQL. Módulos de productos, categorías, ventas (con descuento automático de stock) y dashboard.",
    tags: ["Spring Boot", "Angular 19", "MySQL"],
    repo: GH + "InvenPro",
  },
  {
    hash: "e4a90c2",
    ref: "HEAD~1",
    title: "gestor-productos — Docker Compose",
    body: "API REST con Spring Boot, MySQL y seguridad JWT, con Swagger, validaciones y manejo global de errores. Orquestada con Docker Compose.",
    tags: ["Spring Boot", "MySQL", "JWT", "Docker"],
    repo: GH + "proyecto03-docker-compose-gestor-productos",
  },
  {
    hash: "2f8b6d1",
    ref: "HEAD~2",
    title: "taller-chat-socketio",
    body: "Chat en tiempo real con Node.js y Socket.IO, completando la lógica de servidor y cliente del taller.",
    tags: ["Node.js", "Socket.IO"],
    repo: GH + "taller-chat-socketio",
  },
  {
    hash: "5e21a44",
    ref: "HEAD~3",
    title: "sistema-gestion-tienda-barrio",
    body: "Sistema de gestión para una tienda de barrio, desarrollado en Java como proyecto final de Programación Orientada a Objetos y Estructuras de Datos.",
    tags: ["Java", "POO", "Estructuras de datos"],
    repo: GH + "sistema-gestion-tienda-barrio",
  },
  {
    hash: "c98b2f0",
    ref: "HEAD~4",
    title: "DS_JAVA_IA — gestor de inventario",
    body: "Proyecto de gestión de inventario en Java con arquitectura de cuatro clases (App, Menu, Operaciones, Validador).",
    tags: ["Java"],
    repo: GH + "DS_JAVA_IA",
  },
  {
    hash: "71fa9c3",
    ref: "HEAD~5",
    title: "Sistema-Gestor-Reservas",
    body: "Gestor de reservas en Java (CLI). Práctica de fundamentos: arreglos paralelos, validación y lógica de negocio.",
    tags: ["Java"],
    repo: GH + "Sistema-Gestor-Reservas",
  },
  {
    hash: "a3f9c1e",
    ref: "HEAD~6",
    title: "landing-tienda — Maurotex",
    body: "Landing de producto para la tienda de ropa de un familiar. Primer proyecto frontend: scaffolding con Vite, estructura de componentes y despliegue en Vercel.",
    tags: ["React", "Vite", "Tailwind", "Vercel"],
    repo: GH + "landing-tienda",
    link: "landing-tienda-ufey.vercel.app",
  },
  {
    hash: "4d0e7b2",
    ref: "HEAD~7",
    title: "barbershop-system",
    body: "Sistema de reservas para barberías. En desarrollo: por ahora corre solo en local.",
    tags: ["En desarrollo"],
    repo: GH + "barbershop-system",
  },
  {
    hash: "8c15af6",
    ref: "HEAD~8",
    title: "Sistema-Gestión-Citas-Medicas",
    body: "Sistema de gestión de citas médicas: administra pacientes, médicos y citas, con validación de disponibilidad y un dashboard de estadísticas.",
    tags: ["Java", "POO", "Citas médicas"],
    repo: GH + "Sistema-Gesti-n-Citas-Medicas",
  },
];

function GitLog() {
  return (
    <section id="log" className="px-6 md:px-16 py-24 border-t border-line">
      <SectionLabel index="02" name="git log --projects" />
      <div className="relative pl-8 md:pl-10">
        <div className="absolute left-[9px] md:left-[11px] top-2 bottom-2 w-px bg-line" />
        <div className="space-y-10">
          {COMMITS.map((c) => (
            <div key={c.hash} className="relative">
              <span className="absolute -left-8 md:-left-10 top-1.5 w-[18px] h-[18px] rounded-full bg-void border-2 border-red flex items-center justify-center">
                <span className="w-1.5 h-1.5 bg-red rounded-full" />
              </span>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-xs mb-2">
                <span className="text-cyan">commit {c.hash}</span>
                <span className="text-muted border border-line rounded px-1.5 py-0.5">{c.ref}</span>
              </div>
              <h3 className="font-mono font-bold text-lg sm:text-xl text-ink mb-2">{c.title}</h3>
              <p className="font-sans text-sm text-muted leading-relaxed max-w-2xl mb-3">{c.body}</p>
              <div className="flex flex-wrap gap-2">
                {c.tags.map((t) => (
                  <span key={t} className="font-mono text-[11px] px-2 py-1 rounded bg-panel2 border border-line text-cyan/90">
                    {t}
                  </span>
                ))}
                                {c.repo && (
                  <a
                    href={c.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-[11px] px-2 py-1 rounded bg-panel2 border border-line text-red/90 hover:border-red/60 transition-colors"
                  >
                    ↗ GitHub
                  </a>
                )}
                {c.link && (
                  <a
                    href={`https://${c.link}`}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-[11px] px-2 py-1 rounded bg-panel2 border border-line text-red/90 hover:border-red/60 transition-colors"
                  >
                    ↗ demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  const pct = Math.round((94 / 172) * 100);
  return (
    <section id="educacion" className="px-6 md:px-16 py-24 border-t border-line">
      <SectionLabel index="03" name="Educación" />
      <div className="bg-panel border border-line rounded-lg p-6 md:p-8 max-w-2xl">
        <div className="flex flex-wrap justify-between items-start gap-2 mb-1">
          <h3 className="font-mono font-bold text-lg text-ink">Ingeniería de Sistemas</h3>
          <span className="font-mono text-xs text-cyan">7° semestre</span>
        </div>
        <p className="font-sans text-sm text-muted mb-6">Universidad de Ibagué — Ibagué, Colombia</p>
        <div className="flex justify-between font-mono text-xs text-muted mb-2">
          <span>progreso del pensum</span>
          <span className="text-ink">94 / 172 créditos</span>
        </div>
        <div className="h-2 w-full bg-panel2 rounded-full overflow-hidden border border-line">
          <div
            className="h-full bg-gradient-to-r from-red to-cyan rounded-full"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="font-mono text-[11px] text-muted mt-2">{pct}% completado</p>
                <p className="font-sans text-sm text-muted mt-6 pt-6 border-t border-line">
          <span className="font-mono text-xs text-cyan">aws</span> · Curso de AWS con labs prácticos — completado (~95%)
        </p>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contacto" className="px-6 md:px-16 py-24 border-t border-line">
      <SectionLabel index="04" name="Contacto" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-3xl">
        <a
          href="mailto:jhonedwinolivera2018@gmail.com"
          className="bg-panel border border-line rounded-lg p-5 hover:border-red/50 transition-colors group"
        >
          <p className="font-mono text-[11px] text-muted mb-1">email</p>
          <p className="font-sans text-sm text-ink break-all group-hover:text-red transition-colors">
            jhonedwinolivera2018@gmail.com
          </p>
        </a>
        <a
          href="tel:+573125337983"
          className="bg-panel border border-line rounded-lg p-5 hover:border-cyan/50 transition-colors group"
        >
          <p className="font-mono text-[11px] text-muted mb-1">teléfono</p>
          <p className="font-sans text-sm text-ink group-hover:text-cyan transition-colors">+57 312 533 7983</p>
        </a>
        <a
          href="https://github.com/JhonOlivera"
          target="_blank"
          rel="noreferrer"
          className="bg-panel border border-line rounded-lg p-5 hover:border-red/50 transition-colors group"
        >
          <p className="font-mono text-[11px] text-muted mb-1">github</p>
          <p className="font-sans text-sm text-ink group-hover:text-red transition-colors">JhonOlivera</p>
        </a>
        <a
          href="https://www.linkedin.com/in/jhon-edwin-olivera-duarte-25a05b344/"
          target="_blank"
          rel="noreferrer"
          className="bg-panel border border-line rounded-lg p-5 hover:border-cyan/50 transition-colors group"
        >
          <p className="font-mono text-[11px] text-muted mb-1">linkedin</p>
          <p className="font-sans text-sm text-ink group-hover:text-cyan transition-colors">Jhon Edwin Olivera Duarte</p>
        </a>
      </div>
      <p className="mt-10 font-mono text-[11px] text-muted">
      </p>
    </section>
  );
}

export default function App() {
  return (
    <div className="bg-void min-h-screen text-ink selection:bg-red">
      <ProfileLanding />
      <Stack />
      <GitLog />
      <Education />
      <Contact />
      <footer className="px-6 md:px-16 py-8 border-t border-line font-mono text-[11px] text-muted flex justify-between">
        <span>© {new Date().getFullYear()} Jhon Edwin Olivera Duarte</span>
        <span>Ibagué, Colombia</span>
      </footer>
    </div>
  );
}
