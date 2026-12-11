import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Cog,
  Crosshair,
  Factory,
  Gauge,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import styles from "./page.module.css";

const services = [
  {
    icon: Cog,
    number: "01",
    title: "Mecanizado CNC",
    text: "Fabricación de piezas de precisión mediante procesos de torneado y fresado CNC.",
  },
  {
    icon: Crosshair,
    number: "02",
    title: "Control dimensional",
    text: "Verificación rigurosa de cotas y tolerancias para asegurar cada entrega.",
  },
  {
    icon: Wrench,
    number: "03",
    title: "Series y prototipos",
    text: "Soluciones flexibles para desarrollar prototipos y producir series con garantías.",
  },
];

const strengths = [
  "Precisión en cada operación",
  "Seguimiento de producción",
  "Compromiso con los plazos",
  "Calidad como estándar de trabajo",
];

export default function Home() {
  return (
    <main className={styles.page}>
      <div className={styles.topbar}>
        <div className={styles.container + " " + styles.topbarInner}>
          <span><MapPin size={14} /> Soluciones industriales · País Vasco</span>
          <a href="mailto:info@txirbil.com"><Mail size={14} /> info@txirbil.com</a>
        </div>
      </div>

      <header className={styles.header}>
        <div className={styles.container + " " + styles.nav}>
          <Link href="/" className={styles.brand} aria-label="Txirbil, inicio">
            <span className={styles.brandMark}><Factory size={25} strokeWidth={1.8} /></span>
            <span className={styles.brandText}>TXIRBIL<small>MECANIZADOS</small></span>
          </Link>
          <nav className={styles.links}>
            <a href="#empresa">Empresa</a>
            <a href="#servicios">Servicios</a>
            <a href="#calidad">Calidad</a>
            <a href="#contacto">Contacto</a>
          </nav>
          <Link href="/login" className={styles.access}>Acceso a planta <ArrowRight size={16} /></Link>
          <a className={styles.mobileMenu} href="#menu" aria-label="Ver navegación"><Menu size={25} /></a>
        </div>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <div className={styles.container + " " + styles.heroContent}>
          <div className={styles.eyebrow}><span /> INGENIERÍA · PRECISIÓN · CONFIANZA</div>
          <h1>La precisión que<br /><em>mueve la industria.</em></h1>
          <p className={styles.heroLead}>
            En TXIRBIL transformamos planos y necesidades industriales en piezas
            mecanizadas con precisión, fiabilidad y control en cada fase.
          </p>
          <div className={styles.heroActions}>
            <a href="#servicios" className={styles.primaryButton}>Descubre nuestros servicios <ArrowRight size={18} /></a>
            <a href="#empresa" className={styles.secondaryButton}>Conoce TXIRBIL <ChevronRight size={17} /></a>
          </div>
          <div className={styles.heroFoot}>
            <span><CheckCircle2 size={16} /> Calidad en cada proceso</span>
            <span><CheckCircle2 size={16} /> Tecnología y experiencia</span>
          </div>
        </div>
        <div className={styles.heroTag}><span>01 / 03</span><i /> FABRICACIÓN DE PRECISIÓN</div>
      </section>

      <section className={styles.metrics}>
        <div className={styles.container + " " + styles.metricGrid}>
          <div><strong>±0,01<span> mm</span></strong><small>Precisión como objetivo</small></div>
          <div><strong>100<span>%</span></strong><small>Compromiso con la calidad</small></div>
          <div><strong>360°</strong><small>Visión global de producción</small></div>
          <div className={styles.metricStatement}>Cada detalle cuenta.<br /><b>Cada pieza importa.</b></div>
        </div>
      </section>

      <section id="empresa" className={styles.about}>
        <div className={styles.container + " " + styles.aboutGrid}>
          <div className={styles.aboutVisual}>
            <div className={styles.visualImage} />
            <div className={styles.imageCaption}><span>TXIRBIL</span><small>TECNOLOGÍA AL SERVICIO DE LA INDUSTRIA</small></div>
            <div className={styles.visualBadge}><Gauge size={24} /><span>Precisión<br /><b>en cada pieza</b></span></div>
          </div>
          <div className={styles.aboutCopy}>
            <div className={styles.sectionLabel}>01 — QUIÉNES SOMOS</div>
            <h2>Industria preparada<br />para <em>ir más allá.</em></h2>
            <p>
              Somos TXIRBIL, una empresa de mecanizados orientada a ofrecer
              soluciones industriales fiables. Combinamos conocimiento técnico,
              organización y tecnología para responder a las necesidades de cada cliente.
            </p>
            <p>
              Apostamos por una producción controlada, una comunicación clara y
              la mejora continua en todos nuestros procesos.
            </p>
            <a href="#contacto" className={styles.textLink}>Hablemos de tu proyecto <ArrowRight size={17} /></a>
          </div>
        </div>
      </section>

      <section id="servicios" className={styles.services}>
        <div className={styles.container}>
          <div className={styles.sectionLabel}>02 — QUÉ HACEMOS</div>
          <div className={styles.sectionHeading}>
            <h2>Capacidad técnica.<br /><em>Resultados precisos.</em></h2>
            <p>Un servicio industrial pensado para acompañar cada proyecto, desde la primera idea hasta la pieza final.</p>
          </div>
          <div className={styles.serviceGrid}>
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article className={styles.serviceCard} key={service.number}>
                  <div className={styles.serviceTop}><span>{service.number}</span><Icon size={28} strokeWidth={1.6} /></div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <a href="#contacto" aria-label={`Consultar sobre ${service.title}`}><ArrowRight size={19} /></a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="calidad" className={styles.quality}>
        <div className={styles.qualityImage} />
        <div className={styles.qualityPanel}>
          <div className={styles.sectionLabel}>03 — NUESTRO COMPROMISO</div>
          <h2>La calidad no se revisa al final. <em>Se construye en cada paso.</em></h2>
          <p>Trabajamos con una visión integral del proceso productivo: planificación, ejecución, seguimiento y verificación.</p>
          <ul>{strengths.map((item) => <li key={item}><CheckCircle2 size={17} /> {item}</li>)}</ul>
          <div className={styles.qualityNote}><ShieldCheck size={23} /><span><b>Control y trazabilidad</b><small>Información clara para tomar mejores decisiones.</small></span></div>
        </div>
      </section>

      <section className={styles.cta} id="contacto">
        <div className={styles.container + " " + styles.ctaInner}>
          <div><div className={styles.sectionLabel}>¿TIENES UN PROYECTO?</div><h2>Hagamos que encaje<br /><em>a la primera.</em></h2><p>Cuéntanos qué necesitas. Estamos preparados para estudiar tu próximo proyecto.</p></div>
          <a href="mailto:info@txirbil.com" className={styles.primaryButton}>Contactar con TXIRBIL <ArrowRight size={18} /></a>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.container + " " + styles.footerTop}>
          <Link href="/" className={styles.brand}>
            <span className={styles.brandMark}><Factory size={24} /></span>
            <span className={styles.brandText}>TXIRBIL<small>MECANIZADOS</small></span>
          </Link>
          <p>Precisión, tecnología y confianza<br />para la industria.</p>
          <div className={styles.footerContact}><a href="mailto:info@txirbil.com"><Mail size={15} /> info@txirbil.com</a><a href="tel:+34944000000"><Phone size={15} /> +34 944 000 000</a></div>
        </div>
        <div className={styles.container + " " + styles.footerBottom}><span>© {new Date().getFullYear()} TXIRBIL MECANIZADOS S.L.</span><span>Ingeniería para avanzar.</span><Link href="/login">Acceso a planta <ArrowRight size={13} /></Link></div>
      </footer>
    </main>
  );
}
