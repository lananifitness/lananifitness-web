import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronDown, Flame } from 'lucide-react';
import { RETOS } from '../data';
import { useReveal } from '../hooks/useReveal';
import styles from './Retos.module.css';

interface Props {
  variant?: 'preview' | 'full';
}

export default function Retos({ variant = 'full' }: Props) {
  const ref = useReveal<HTMLDivElement>();
  const retos = variant === 'preview' ? RETOS.slice(0, 1) : RETOS;

  return (
    <section className={styles.section} ref={ref}>
      <div className="container">
        {variant === 'full' && (
          <header className={`reveal ${styles.header}`}>
            <p className={styles.eyebrow}>Mis retos</p>
            <h1>Elige por dónde quieres empezar</h1>
            <p className={styles.lead}>
              Cada reto está pensado para un problema real: piernas débiles, falta de equilibrio o
              esa energía que sientes que ya no tienes. Tú decides tu punto de partida.
            </p>
          </header>
        )}

        {variant === 'preview' && (
          <p className={`reveal ${styles.eyebrow}`}>Empieza aquí</p>
        )}

        <div className={styles.grid}>
          {retos.map((reto) => (
            <article key={reto.id} className={`reveal ${styles.card}`}>
              <div className={styles.cardHeader}>
                <Flame className={styles.iconFondo} />
                {reto.destacado && <span className={styles.badge}>El más elegido</span>}
                <h3>{reto.nombre}</h3>
                <p className={styles.problema}>Para ti si sientes: {reto.problema}</p>
              </div>

              <div className={styles.cardBody}>
                <ul className={styles.beneficios}>
                  {reto.beneficios.map((b) => (
                    <li key={b}>
                      <CheckCircle2 size={20} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                {reto.diasIncluidos && (
                  <details className={styles.diasAcordeon}>
                    <summary>
                      Ver los {reto.diasIncluidos.length} días del reto
                      <ChevronDown size={18} />
                    </summary>
                    <ol className={styles.diasLista}>
                      {reto.diasIncluidos.map((dia) => (
                        <li key={dia.dia}>
                          <span className={styles.diaNumero}>Día {dia.dia}</span>
                          <span>{dia.titulo}</span>
                        </li>
                      ))}
                    </ol>
                  </details>
                )}

                <div className={styles.footer}>
                  <div>
                    {reto.precioAntes && (
                      <>
                        <span className={styles.precioAntes}>
                          {reto.precioAntes.toFixed(2).replace('.', ',')}€
                        </span>{' '}
                        <span className={styles.descuento}>
                          -{Math.round((1 - reto.precio / reto.precioAntes) * 100)}%
                        </span>{' '}
                      </>
                    )}
                    <span className={styles.precio}>
                      {reto.precio.toFixed(2).replace('.', ',')}€
                    </span>
                    <span className={styles.duracion}> · {reto.duracionDias} días</span>
                  </div>
                  {reto.paypalLink ? (
                    <a
                      href={reto.paypalLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.cta}
                    >
                      Quiero este reto
                    </a>
                  ) : (
                    <Link to="/contacto" className={styles.cta}>
                      Quiero este reto
                    </Link>
                  )}
                </div>

                {variant === 'full' && (
                  <div className={styles.ayuda}>
                    <a
                      href="https://wa.me/34614605283?text=Hola%20Nani%2C%20quiero%20empezar%20el%20Reto%20Vuelvo%20a%20Moverme.%20%C2%BFMe%20ayudas%20a%20entrar%3F"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.whatsapp}
                    >
                      Quiero empezar, ayúdame 🌸
                    </a>
                    <p className={styles.ayudaTexto}>
                      Escríbeme por WhatsApp y te acompaño paso a paso, sin prisa.
                    </p>
                  </div>
                )}
              </div>
            </article>
          ))}
          {variant === 'full' && (
            <article className={`reveal ${styles.card}`}>
              <div className={styles.cardHeader}>
                <Flame className={styles.iconFondo} />
                <span className={styles.badge}>Guía gratuita</span>
                <h3>Guía gratuita — 7 días para volver a moverte sentada</h3>
                <p className={styles.problema}>Te preparé esta guía de 7 días con mis rutinas suaves sentada en casa, letra grande y a tu ritmo, para que vuelvas a moverte poco a poco conmigo. Te la envío gratis por WhatsApp.</p>
              </div>
              <div className={styles.cardBody}>
                <ul className={styles.beneficios}>
                  <li>
                    <CheckCircle2 size={20} />
                    <span>Una rutina suave sentada cada día, en letra grande</span>
                  </li>
                  <li>
                    <CheckCircle2 size={20} />
                    <span>A tu ritmo, sin salir de casa</span>
                  </li>
                  <li>
                    <CheckCircle2 size={20} />
                    <span>Te la envío por WhatsApp, sin prisa</span>
                  </li>
                </ul>
                <div className={styles.footer}>
                  <div>
                    <span className={styles.precio}>Gratis</span>
                    <span className={styles.duracion}> · 7 días</span>
                  </div>
                  <a
                    href="https://wa.me/34614605283?text=Hola%20Nani%2C%20quiero%20mi%20gu%C3%ADa%20gratuita%20de%207%20d%C3%ADas%20%F0%9F%8C%B8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${styles.cta} ${styles.ctaWhatsapp}`}
                  >
                    Recíbela por WhatsApp
                  </a>
                </div>
              </div>
            </article>
          )}
        </div>


        {variant === 'preview' && (
          <div className={`reveal ${styles.verMas}`}>
            <Link to="/retos">Ver todos los retos →</Link>
            <p className={styles.guiaEnlaceHome}>
              ¿Empiezas desde cero?{' '}
              <a
                href="https://wa.me/34614605283?text=Hola%20Nani%2C%20quiero%20mi%20gu%C3%ADa%20gratuita%20de%207%20d%C3%ADas%20%F0%9F%8C%B8"
                target="_blank"
                rel="noopener noreferrer"
              >
                Pide tu guía gratuita de 7 días por WhatsApp
              </a>
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
