"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Trophy, Users,
  ShieldCheck, Target, Instagram, Facebook, Youtube, MapPin,
  Mail, Phone, ChevronRight, CalendarDays, Play, Star, Zap
} from "lucide-react";

const navItems = [
  ["Inicio", "#inicio"], ["El club", "#club"], ["Academia", "#academia"],
  ["Noticias", "#noticias"], ["Galería", "#galeria"], ["Contacto", "#contacto"]
];

const categories = [
  { name: "Formación", age: "Iniciación deportiva", description: "Aprender las bases del fútbol en un entorno positivo, dinámico y formativo.", tag: "PRIMEROS PASOS" },
  { name: "Desarrollo", age: "Técnica y crecimiento", description: "Potenciamos habilidades, inteligencia de juego y confianza dentro de la cancha.", tag: "EVOLUCIÓN" },
  { name: "Competencia", age: "Alto compromiso", description: "Preparamos deportistas para competir con disciplina, carácter y juego en equipo.", tag: "DESAFÍO" }
];

const news = [
  { category: "CLUB", date: "ACTUALIDAD", title: "La pasión por el fútbol nos mueve", desc: "Conoce la identidad, los valores y el compromiso que impulsan a Madison SC.", image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1000&q=85" },
  { category: "ACADEMIA", date: "FORMACIÓN", title: "Cada entrenamiento cuenta", desc: "Un espacio para aprender, crecer y disfrutar el fútbol en equipo.", image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1000&q=85" },
  { category: "COMUNIDAD", date: "NUESTRO EQUIPO", title: "Un club que se construye juntos", desc: "Familias, deportistas y cuerpo técnico forman parte de una misma comunidad.", image: "https://images.unsplash.com/photo-1518604666860-9ed391f76460?auto=format&fit=crop&w=1000&q=85" }
];

const gallery = [
  "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1518604666860-9ed391f76460?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=85"
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(0);
  const [activePhoto, setActivePhoto] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const selectedCategory = useMemo(() => categories[activeCategory], [activeCategory]);

  function submitContact(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (email.trim()) setSent(true);
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Madison SC, inicio">
          <Image src="/madison-logo.png" alt="Escudo Madison Sporting Club" width={52} height={76} priority />
          <span><b>MADISON</b><small>SPORTING CLUB</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Navegación principal">
          {navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className="header-cta" href="#contacto">ÚNETE AL CLUB <ArrowUpRight size={16} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && <motion.nav className="mobile-nav" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
          {navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}<ChevronRight size={18}/></a>)}
          <a className="mobile-join" href="#contacto" onClick={() => setMenuOpen(false)}>ÚNETE AL CLUB <ArrowUpRight size={16}/></a>
        </motion.nav>}
      </AnimatePresence>

      <section className="hero" id="inicio">
        <div className="hero-bg" />
        <div className="hero-grain" />
        <div className="hero-content">
          <motion.div className="eyebrow" initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .1 }}>
            <span className="eyebrow-line" /> QUITO · ECUADOR <span className="eyebrow-dot" /> PASIÓN POR EL FÚTBOL
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .2 }}>
            EL FUTURO<br/>SE JUEGA <em>HOY.</em>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .4 }}>
            Formamos deportistas. Construimos futuro.<br className="desktop-break"/> Vivimos el fútbol con pasión, disciplina y equipo.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .55 }}>
            <a className="btn btn-gold" href="#academia">DESCUBRE LA ACADEMIA <ArrowRight size={17}/></a>
            <a className="btn btn-outline" href="#club"><span className="play-icon"><Play size={12} fill="currentColor"/></span> CONOCE MADISON</a>
          </motion.div>
        </div>
        <div className="hero-side-label">MADISON SPORTING CLUB / 01</div>
        <div className="hero-bottom">
          <div className="hero-scroll"><span><ArrowDown size={14}/></span> DESLIZA PARA DESCUBRIR</div>
          <div className="hero-coordinates">DISCIPLINA <i/> PASIÓN <i/> EQUIPO</div>
        </div>
        <div className="hero-watermark">MSC</div>
      </section>

      <section className="ticker" aria-label="Valores del club">
        <div className="ticker-track">{Array.from({length: 2}).map((_, i) => <div className="ticker-set" key={i}>
          {["PASIÓN", "DISCIPLINA", "IDENTIDAD", "TRABAJO EN EQUIPO", "FUTURO"].map((word) => <span key={word}>{word}<b>✳</b></span>)}
        </div>)}</div>
      </section>

      <section className="intro section-pad" id="club">
        <div className="section-kicker"><span>01 / NUESTRA IDENTIDAD</span><span className="kicker-rule"/></div>
        <div className="intro-grid">
          <div>
            <p className="overline">MÁS QUE UN CLUB</p>
            <h2>EL FÚTBOL NOS<br/>UNE. <em>EL FUTURO</em><br/>NOS INSPIRA.</h2>
          </div>
          <div className="intro-copy">
            <p className="lead">En Madison SC creemos que cada entrenamiento es una oportunidad para crecer.</p>
            <p>Promovemos una formación deportiva donde el esfuerzo, el respeto y el trabajo en equipo acompañan cada paso dentro y fuera de la cancha.</p>
            <a className="text-link" href="#academia">CONOCE NUESTRA PROPUESTA <ArrowUpRight size={17}/></a>
          </div>
        </div>
        <div className="values-grid">
          <div className="value-card"><span className="value-icon"><Target/></span><span className="value-number">01</span><h3>DISCIPLINA</h3><p>El compromiso diario nos impulsa a dar lo mejor.</p></div>
          <div className="value-card"><span className="value-icon"><Users/></span><span className="value-number">02</span><h3>COMUNIDAD</h3><p>Crecemos cuando jugamos y avanzamos juntos.</p></div>
          <div className="value-card"><span className="value-icon"><Trophy/></span><span className="value-number">03</span><h3>SUPERACIÓN</h3><p>Buscamos aprender, mejorar y superar desafíos.</p></div>
          <div className="value-card"><span className="value-icon"><ShieldCheck/></span><span className="value-number">04</span><h3>IDENTIDAD</h3><p>Representamos nuestros colores con orgullo.</p></div>
        </div>
      </section>

      <section className="academy section-pad" id="academia">
        <div className="academy-photo" />
        <div className="academy-content">
          <div className="section-kicker light"><span>02 / FORMACIÓN DEPORTIVA</span><span className="kicker-rule"/></div>
          <p className="overline gold-text">TU CAMINO COMIENZA AQUÍ</p>
          <h2>CRECE EN<br/>LA <em>CANCHA.</em></h2>
          <p className="academy-desc">Cada jugador tiene su propio camino. En Madison SC impulsamos el desarrollo deportivo a través de experiencias que inspiran, enseñan y fortalecen.</p>
          <div className="category-tabs" role="tablist" aria-label="Etapas de formación">
            {categories.map((c, i) => <button key={c.name} className={activeCategory === i ? "active" : ""} onClick={() => setActiveCategory(i)} role="tab" aria-selected={activeCategory === i}>{c.name}</button>)}
          </div>
          <AnimatePresence mode="wait">
            <motion.div className="category-detail" key={selectedCategory.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
              <span>{selectedCategory.tag}</span><h3>{selectedCategory.age}</h3><p>{selectedCategory.description}</p>
            </motion.div>
          </AnimatePresence>
          <a className="btn btn-gold" href="#contacto">QUIERO MÁS INFORMACIÓN <ArrowRight size={17}/></a>
        </div>
      </section>

      <section className="news section-pad" id="noticias">
        <div className="section-kicker"><span>03 / ACTUALIDAD MADISON</span><span className="kicker-rule"/></div>
        <div className="section-heading">
          <div><p className="overline">LO QUE NOS MUEVE</p><h2>VIVE EL <em>CLUB.</em></h2></div>
          <a className="text-link" href="#contacto">MANTENTE EN CONTACTO <ArrowUpRight size={17}/></a>
        </div>
        <div className="news-grid">
          {news.map((item, i) => <motion.article className="news-card" key={item.title} whileHover={{ y: -7 }} transition={{ duration: .2 }}>
            <div className="news-image" style={{ backgroundImage: `url(${item.image})` }}><span>{item.category}</span><b>0{i+1}</b></div>
            <div className="news-meta"><CalendarDays size={13}/>{item.date}</div>
            <h3>{item.title}</h3><p>{item.desc}</p>
            <a href="#contacto" aria-label={`Más información: ${item.title}`} className="round-arrow"><ArrowUpRight size={19}/></a>
          </motion.article>)}
        </div>
      </section>

      <section className="statement">
        <div className="statement-bg"/>
        <div className="statement-inner"><span className="statement-mark">“</span><p>NO SOLO JUGAMOS<br/>PARA <em>GANAR.</em><br/>JUGAMOS PARA CRECER.</p><span className="statement-caption">MADISON SPORTING CLUB · QUITO</span></div>
      </section>

      <section className="gallery section-pad" id="galeria">
        <div className="section-kicker"><span>04 / MOMENTOS MADISON</span><span className="kicker-rule"/></div>
        <div className="section-heading"><div><p className="overline">DENTRO Y FUERA DE LA CANCHA</p><h2>EN <em>ACCIÓN.</em></h2></div><span className="gallery-note">LA PASIÓN SE VIVE<br/>EN CADA MOMENTO.</span></div>
        <div className="gallery-grid">
          {gallery.map((src, i) => <button key={src} className={`gallery-item gallery-${i+1}`} onClick={() => setActivePhoto(src)} aria-label={`Ampliar fotografía ${i+1}`} style={{ backgroundImage: `url(${src})` }}><span>0{i+1} / MADISON SC <ArrowUpRight size={16}/></span></button>)}
        </div>
      </section>

      <section className="join" id="contacto">
        <div className="join-bg"/>
        <div className="join-content">
          <p className="overline gold-text">EL SIGUIENTE PASO ES TUYO</p>
          <h2>¿LISTO PARA<br/>SER PARTE DE <em>MADISON?</em></h2>
          <p>Conoce más sobre nuestra propuesta deportiva y descubre cómo formar parte de nuestra comunidad.</p>
          <form className="join-form" onSubmit={submitContact}>
            <label htmlFor="email">Déjanos tu correo y nos pondremos en contacto</label>
            <div className="form-row"><input id="email" type="email" placeholder="Tu correo electrónico" value={email} onChange={e => {setEmail(e.target.value); setSent(false);}} required/><button type="submit" aria-label="Enviar correo"><ArrowRight/></button></div>
            {sent && <span className="form-feedback">¡Gracias! Este prototipo registró tu interés visualmente. Conectaremos el formulario a un servicio real en producción.</span>}
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-top">
          <a className="footer-brand" href="#inicio"><Image src="/madison-logo.png" alt="Madison SC" width={66} height={98}/><span><b>MADISON</b><small>SPORTING CLUB</small></span></a>
          <p>FORMAMOS DEPORTISTAS.<br/><em>CONSTRUIMOS FUTURO.</em></p>
          <a className="back-top" href="#inicio">VOLVER ARRIBA <ArrowUpRight size={16}/></a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} MADISON SPORTING CLUB. TODOS LOS DERECHOS RESERVADOS.</span>
          <div className="socials"><a href="#contacto" aria-label="Instagram"><Instagram/></a><a href="#contacto" aria-label="Facebook"><Facebook/></a><a href="#contacto" aria-label="YouTube"><Youtube/></a></div>
          <span>DISEÑADO PARA EL JUEGO. HECHO PARA EL FUTURO.</span>
        </div>
      </footer>

      <AnimatePresence>
        {activePhoto && <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActivePhoto(null)}>
          <button className="lightbox-close" onClick={() => setActivePhoto(null)} aria-label="Cerrar fotografía"><X/></button>
          <motion.div className="lightbox-image" style={{ backgroundImage: `url(${activePhoto})` }} initial={{ scale: .94 }} animate={{ scale: 1 }} />
        </motion.div>}
      </AnimatePresence>
    </main>
  );
}
