import { useMemo, useState } from 'react';

type CountryId = 'colombia' | 'mexico' | 'us_latinos';
type ExpId = 'exp01' | 'exp02' | 'exp03' | 'exp04';

const COUNTRY_DATA: Record<
  CountryId,
  {
    name: string;
    pain: string;
    stat: string;
    apaCitation: string;
    sourceUrl: string;
    angle: string;
    moment: string;
    defaultSpend: number;
    defaultBookings: number;
    defaultShowRate: number;
    defaultSessions: number;
    defaultPrice: number;
    currency: 'COP' | 'MXN' | 'USD';
  }
> = {
  colombia: {
    name: 'Colombia',
    pain: 'Ansiedad económica, desgaste urbano y baja confianza en clínicas tradicionales.',
    stat: 'La brecha de tratamiento supera el 77.9% en América Latina y el Caribe: más de 3 de cada 4 personas no reciben atención.',
    apaCitation: 'Organización Panamericana de la Salud [OPS]. (2026). Mental Health.',
    sourceUrl: 'https://www.paho.org/en/topics/mental-health',
    angle: '“No tienes que tocar fondo para hablar con alguien que sí te entienda. Precios claros desde el inicio.”',
    moment: 'Domingo en la noche o quincena.',
    defaultSpend: 1800000,
    defaultBookings: 24,
    defaultShowRate: 68,
    defaultSessions: 3.5,
    defaultPrice: 110000,
    currency: 'COP',
  },
  mexico: {
    name: 'México',
    pain: 'Burnout laboral crónico (“siempre conectado”) y ansiedad diaria en grandes ciudades.',
    stat: '3,646,447 registros de trastornos de ansiedad en 2025 (principal causa de atención en el Censo de Salud Mental del IMSS).',
    apaCitation:
      'Instituto Mexicano del Seguro Social [IMSS]. (2026, 15 de octubre). Consolida IMSS modelo interdisciplinario de promoción, prevención, detección y atención de la salud mental (Comunicado No. 543/2026).',
    sourceUrl: 'https://www.imss.gob.mx/prensa/archivo/202610/543',
    angle: '“No es pereza, es agotamiento acumulado. Así funciona tu primera sesión de 50 minutos.”',
    moment: 'Lunes en la mañana y cierre de mes laboral.',
    defaultSpend: 11000,
    defaultBookings: 25,
    defaultShowRate: 70,
    defaultSessions: 4.0,
    defaultPrice: 700,
    currency: 'MXN',
  },
  us_latinos: {
    name: 'Latinos en EE. UU.',
    pain: 'Estigma familiar (“terapia es para locos”), barreras de costo y falta de psicólogos bilingües.',
    stat: 'Solo el 36% de los adultos hispanos con salud mental regular o mala recibió atención en los últimos 3 años (vs. 50% en adultos blancos).',
    apaCitation:
      'KFF. (2024, 23 de mayo). Black and Hispanic Adults with Fair or Poor Mental Health Are Less Likely Than White Adults to Say They Received Mental Health Services.',
    sourceUrl:
      'https://www.kff.org/mental-health/black-and-hispanic-adults-with-fair-or-poor-mental-health-are-less-likely-than-white-adults-to-say-they-received-mental-health-services-reflecting-cost-concerns-and-other-barriers-to-care/',
    angle: '“Terapia en español, con alguien que entiende tu cultura y sin salir de tu casa.”',
    moment: 'Noches entre semana después de turnos largos.',
    defaultSpend: 900,
    defaultBookings: 22,
    defaultShowRate: 72,
    defaultSessions: 4.5,
    defaultPrice: 65,
    currency: 'USD',
  },
};

const KAIZEN_EXPERIMENTS: Record<
  ExpId,
  {
    code: string;
    name: string;
    hypothesis: string;
    metric: string;
    ice: number;
    bookingsBoost: number;
    showRateDelta: number;
    sessionsDelta: number;
  }
> = {
  exp01: {
    code: 'EXP-01',
    name: 'Corregir enlaces rotos para IA (PageSpeed 2/3)',
    hypothesis: 'Agregar texto accesible a los enlaces de servicios pagos permite que ChatGPT/Gemini lleven usuarios a agendar sin pagar pauta.',
    metric: '+6 agendamientos orgánicos / semana (CAC = $0)',
    ice: 9.0,
    bookingsBoost: 6,
    showRateDelta: 0,
    sessionsDelta: 0,
  },
  exp02: {
    code: 'EXP-02',
    name: 'Serie “Qué pasa en tu primera sesión” (5 videos cortos)',
    hypothesis: 'Mostrar paso a paso qué pregunta el psicólogo reduce el miedo a prender la cámara en la primera cita.',
    metric: 'Show rate +12 puntos porcentuales',
    ice: 8.7,
    bookingsBoost: 0,
    showRateDelta: 12,
    sessionsDelta: 0,
  },
  exp03: {
    code: 'EXP-03',
    name: 'Check-in de 1 toque por WhatsApp entre sesión 1 y 2',
    hypothesis: 'Un mensaje corto de ánimo y sueño 48h antes de la siguiente semana frena el abandono temprano.',
    metric: '+1.0 sesión promedio por paciente (LTV)',
    ice: 8.3,
    bookingsBoost: 0,
    showRateDelta: 0,
    sessionsDelta: 1.0,
  },
  exp04: {
    code: 'EXP-04',
    name: 'Landing personalizada por país y dolor (CO / MX / US)',
    hypothesis: 'Cambiar titular, moneda y dolor según país convierte más que una sola página genérica.',
    metric: '+5 agendamientos con el mismo presupuesto',
    ice: 8.0,
    bookingsBoost: 5,
    showRateDelta: 4,
    sessionsDelta: 0,
  },
};

export default function App() {
  const [viewMode, setViewMode] = useState<'human' | 'agent'>('human');
  const [copiedAgent, setCopiedAgent] = useState(false);

  // Hilo conductor unificado: País -> Experimento Kaizen -> Impacto en Embudo
  const [country, setCountry] = useState<CountryId>('colombia');
  const [selectedExp, setSelectedExp] = useState<ExpId>('exp01');

  const base = COUNTRY_DATA[country];
  const exp = KAIZEN_EXPERIMENTS[selectedExp];

  const baseAttended = Math.max(1, Math.round(base.defaultBookings * (base.defaultShowRate / 100)));
  const baseCpa = Math.round(base.defaultSpend / baseAttended);
  const baseLtv = Math.round(base.defaultSessions * base.defaultPrice);

  const expBookings = base.defaultBookings + exp.bookingsBoost;
  const expShowRate = Math.min(95, base.defaultShowRate + exp.showRateDelta);
  const expSessions = Number((base.defaultSessions + exp.sessionsDelta).toFixed(1));
  const expAttended = Math.max(1, Math.round(expBookings * (expShowRate / 100)));
  const expCpa = Math.round(base.defaultSpend / expAttended);
  const expLtv = Math.round(expSessions * base.defaultPrice);
  const expLtvCac = expCpa > 0 ? Number((expLtv / expCpa).toFixed(2)) : 0;
  const expPayback = Number((expCpa / base.defaultPrice).toFixed(1));
  const fmt = (n: number) => `$${n.toLocaleString('es-CO')} ${base.currency}`;

  const agentMarkdown = useMemo(
    () =>
      [
        '---',
        'title: "Beyond Care | Caso de Estudio: Growth, Datos e IA en Salud Mental"',
        'url: https://beyond-care.j-enriquezr.workers.dev/',
        'author: "Juan Enriquez Ramos (Bioquímica · Maestría en Biología Computacional, Uniandes)"',
        'format: agent view (live interactive state)',
        '---',
        '',
        '# Beyond Care — Crecer en salud mental con datos, no con corazonadas.',
        '',
        `## 1. Inicio: Mercado seleccionado (${base.name} · ${base.currency})`,
        `- Dato verificado: ${base.stat}`,
        `- Referencia (APA): ${base.apaCitation} ${base.sourceUrl}`,
        `- Ángulo creativo: ${base.angle}`,
        `- Embudo base: Presupuesto ${fmt(base.defaultSpend)} | Ticket ${fmt(base.defaultPrice)}/sesión | ${base.defaultBookings} agendamientos | Show rate ${base.defaultShowRate}% | Costo base 1ra cita ${fmt(baseCpa)}`,
        '',
        `## 2. Nudo: Experimento Kaizen activo (${exp.code} · ICE ${exp.ice})`,
        `- Experimento: ${exp.name}`,
        `- Hipótesis: ${exp.hypothesis}`,
        `- Métrica objetivo: ${exp.metric}`,
        '- Evidencia pública EXP-01: selia.co en PageSpeed Navegación Agéntica (2/3, enlace sin texto legible; auditoría independiente sin afiliación comercial).',
        '',
        `## 3. Desenlace: Impacto en ${base.name} aplicando ${exp.code}`,
        `- Costo por 1ra sesión asistida: ${fmt(baseCpa)} -> ${fmt(expCpa)}`,
        `- LTV por paciente: ${fmt(baseLtv)} -> ${fmt(expLtv)}`,
        `- Ratio LTV/CAC: ${expLtvCac}x | Payback: ${expPayback} sesiones`,
        '',
        '## 4. Conclusión y Contacto',
        '- Autor: Juan Enriquez Ramos · https://www.linkedin.com/in/juan-enriquez-ramos/ · https://github.com/jdecore',
      ].join('\n'),
    [base, exp, baseCpa, expCpa, baseLtv, expLtv, expLtvCac, expPayback]
  );

  if (viewMode === 'agent') {
    return (
      <div className="min-h-screen bg-tile-dark px-6 py-12 text-ink-light">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line-dark pb-6">
            <div>
              <h1 className="text-2xl font-bold text-ink-light">Beyond Care — Agent View</h1>
              <p className="mt-1 text-base text-ink-light-muted">
                Resumen estructurado en Markdown del experimento activo.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(agentMarkdown);
                setCopiedAgent(true);
                setTimeout(() => setCopiedAgent(false), 2000);
              }}
              className="rounded-full bg-lavender px-5 py-2 text-base font-semibold text-gutter hover:bg-lavender-hover"
            >
              {copiedAgent ? 'Copiado' : 'Copiar Markdown'}
            </button>
          </div>
          <pre className="font-mono-tabular mt-6 overflow-x-auto whitespace-pre-wrap text-sm leading-relaxed text-ink-light-muted">
            {agentMarkdown}
          </pre>
        </div>
        <div className="fixed right-5 bottom-5 z-50 flex rounded-full border border-line-dark bg-tile-dark p-1 shadow-lg">
          <button
            type="button"
            onClick={() => setViewMode('human')}
            className="rounded-full px-4 py-1.5 text-sm font-semibold text-ink-light-muted hover:text-ink-light"
          >
            HUMAN
          </button>
          <button
            type="button"
            onClick={() => setViewMode('agent')}
            className="rounded-full bg-ink-light px-4 py-1.5 text-sm font-semibold text-tile-dark"
          >
            AGENT
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gutter text-ink">
      <header className="sticky top-0 z-10 bg-gutter/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <img src="/logo.svg" alt="Beyond Care" width="28" height="28" className="h-7 w-7" />
            <span className="text-xl font-black tracking-tight text-plum">Beyond Care</span>
          </div>
          <nav className="flex items-center gap-7 text-base font-medium text-ink-muted">
            <a href="#paso1" className="hover:text-ink">
              Inicio
            </a>
            <a href="#paso2" className="hover:text-ink">
              Nudo
            </a>
            <a href="#paso3" className="hover:text-ink">
              Desenlace
            </a>
            <a href="#perfil" className="hover:text-ink">
              Conclusión
            </a>
          </nav>
        </div>
      </header>

      <main className="space-y-3 px-3 pb-3">
        {/* HERO */}
        <section className="bg-tile-dark px-6 py-24 text-center sm:py-32">
          <h1 className="font-heavy-native mx-auto max-w-4xl text-5xl text-ink-light sm:text-7xl">
            Crecer en salud mental con datos, no con corazonadas.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-ink-light-muted sm:text-2xl">
            Elige un mercado, selecciona un experimento Kaizen de 7 días y mira cómo cambia el costo por primera sesión
            asistida.
          </p>
        </section>

        {/* PASO 1: MERCADO Y DOLOR REAL */}
        <section id="paso1" className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <div className="bg-tile-light px-8 py-14 sm:px-12">
            <h2 className="font-heavy-native text-4xl text-ink sm:text-5xl">
              Inicio: la gente sí busca ayuda, pero no todos tienen el mismo dolor.
            </h2>
            <p className="mt-4 text-lg text-ink-muted">
              Cambiar de país actualiza el mensaje creativo y los números reales del embudo en el paso 3:
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {(['colombia', 'mexico', 'us_latinos'] as CountryId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCountry(id)}
                  className={`rounded-full px-5 py-2.5 text-base font-semibold transition-colors ${
                    country === id
                      ? 'bg-plum text-gutter'
                      : 'border border-line-light bg-gutter text-ink hover:border-ink'
                  }`}
                >
                  {COUNTRY_DATA[id].name} (${COUNTRY_DATA[id].defaultPrice.toLocaleString('es-CO')}{' '}
                  {COUNTRY_DATA[id].currency})
                </button>
              ))}
            </div>
            <div className="mt-8 space-y-3 border-t border-line-light pt-6 text-base">
              <div>
                <strong className="text-ink">Dato verificado:</strong>{' '}
                <span className="text-ink-muted">{base.stat}</span>
              </div>
              <div>
                <strong className="text-ink">Ángulo creativo:</strong>{' '}
                <span className="font-semibold text-plum">{base.angle}</span>
              </div>
              <div className="pt-1 text-sm text-ink-muted">
                <strong>Referencia (APA):</strong>{' '}
                <a
                  href={base.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-plum underline hover:text-lavender"
                >
                  {base.apaCitation} ↗
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center bg-tile-dark px-8 py-14 text-ink-light sm:px-12">
            <h3 className="text-3xl font-bold text-ink-light">
              Punto de partida en {base.name} (sin experimento)
            </h3>
            <p className="mt-3 text-lg text-ink-light-muted">
              Con una pauta semanal de <strong className="font-mono-tabular text-ink-light">{fmt(base.defaultSpend)}</strong> y
              ticket de <strong className="font-mono-tabular text-ink-light">{fmt(base.defaultPrice)}</strong>:
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-line-dark pt-6">
              <div>
                <div className="text-sm text-ink-light-muted">Agendamientos base</div>
                <div className="font-mono-tabular mt-1 text-3xl font-bold text-ink-light">{base.defaultBookings}</div>
              </div>
              <div>
                <div className="text-sm text-ink-light-muted">Show rate base</div>
                <div className="font-mono-tabular mt-1 text-3xl font-bold text-ink-light">{base.defaultShowRate}%</div>
              </div>
              <div>
                <div className="text-sm text-ink-light-muted">Costo base 1ra cita</div>
                <div className="font-mono-tabular mt-1 text-3xl font-bold text-lavender">{fmt(baseCpa)}</div>
              </div>
              <div>
                <div className="text-sm text-ink-light-muted">LTV base ({base.defaultSessions} citas)</div>
                <div className="font-mono-tabular mt-1 text-3xl font-bold text-ink-light">{fmt(baseLtv)}</div>
              </div>
            </div>
          </div>
        </section>

        {/* PASO 2: ELEGIR EXPERIMENTO KAIZEN (CONECTADO AL PASO 3) */}
        <section id="paso2" className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <div className="bg-tile-lavender px-8 py-14 sm:px-12">
            <h2 className="font-heavy-native text-4xl text-ink sm:text-5xl">
              Nudo: el embudo se rompe antes de la primera cita.
            </h2>
            <p className="mt-4 text-lg text-ink-muted">
              Haz clic en cualquiera para ver su impacto directo en la calculadora de <strong>{base.name}</strong>{' '}
              abajo:
            </p>
            <div className="mt-6 space-y-3">
              {(Object.keys(KAIZEN_EXPERIMENTS) as ExpId[]).map((id) => {
                const item = KAIZEN_EXPERIMENTS[id];
                const active = selectedExp === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelectedExp(id)}
                    className={`block w-full border p-4 text-left transition-colors ${
                      active
                        ? 'border-plum bg-plum text-ink-light'
                        : 'border-line-light bg-gutter text-ink hover:border-plum'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <strong className="text-base">
                        <span className="font-mono-tabular mr-2">{item.code}</span>
                        {item.name}
                      </strong>
                      <span className="font-mono-tabular shrink-0 text-sm font-bold">ICE {item.ice}</span>
                    </div>
                    <p className={`mt-1 text-sm ${active ? 'text-ink-light-muted' : 'text-ink-muted'}`}>
                      {item.hypothesis}
                    </p>
                    <p className="font-mono-tabular mt-1.5 text-sm font-semibold">Métrica: {item.metric}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col justify-center bg-tile-dark px-8 py-14 text-ink-light sm:px-12">
            {selectedExp === 'exp01' && (
              <>
                <h3 className="text-2xl font-bold text-ink-light">
                  Evidencia real del EXP-01: PageSpeed (2/3)
                </h3>
                <img
                  src="/pagespeed-selia.webp"
                  alt="Captura real de PageSpeed Insights mostrando enlace de servicio sin texto legible"
                  width="960"
                  height="620"
                  className="mt-5 w-full border border-line-dark"
                />
                <p className="mt-5 text-lg text-ink-light-muted">
                  Ejemplo técnico público analizado: <strong className="text-ink-light">selia.co</strong> (auditoría
                  propia en PageSpeed Insights, dic 2026; sin afiliación comercial). Arreglar este enlace toma 10
                  minutos y evita perder personas que llegan desde ChatGPT o Gemini.
                </p>
              </>
            )}

            {selectedExp === 'exp02' && (
              <>
                <h3 className="text-2xl font-bold text-ink-light">
                  Guion de 30s del EXP-02: “Qué pasa en tu primera sesión”
                </h3>
                <div className="mt-6 space-y-4 border-l-4 border-lavender bg-gutter/10 p-6 text-base text-ink-light-muted">
                  <p>
                    <strong className="text-ink-light">0–5s (Gancho):</strong> “Si te da pena prender la cámara en tu
                    primera cita de terapia, mira exactamente qué pasa en esos 50 minutos.”
                  </p>
                  <p>
                    <strong className="text-ink-light">5–20s (Cero misterio):</strong> “No tienes que contar tu vida
                    entera el primer día. El psicólogo solo te ayuda a ordenar qué te está pesando hoy.”
                  </p>
                  <p>
                    <strong className="text-ink-light">20–30s (Cierre):</strong> “Si no conectas con tu especialista,
                    puedes cambiar sin costo. Agenda tu primera sesión en {base.name} desde {fmt(base.defaultPrice)}.”
                  </p>
                </div>
              </>
            )}

            {selectedExp === 'exp03' && (
              <>
                <h3 className="text-2xl font-bold text-ink-light">
                  Mensaje real del EXP-03: Check-in por WhatsApp (48h antes)
                </h3>
                <div className="mt-6 rounded-xl bg-whatsapp p-6 text-base text-ink">
                  <div className="font-mono-tabular text-sm font-semibold text-sage">WhatsApp · 08:15</div>
                  <p className="mt-3">
                    Hola 👋 ¿Cómo va tu semana en {base.name} después de tu primera sesión?
                  </p>
                  <p className="mt-2 font-medium">Responde con un toque: 1) Bien · 2) Pesada · 3) Agotado</p>
                  <p className="mt-3 text-sm text-ink-muted">
                    Si respondes 2 o 3, te enviamos un enlace directo para confirmar o adelantar tu segunda cita con tu
                    psicólogo.
                  </p>
                </div>
              </>
            )}

            {selectedExp === 'exp04' && (
              <>
                <h3 className="text-2xl font-bold text-ink-light">
                  Vista previa del EXP-04: Landing localizada para {base.name}
                </h3>
                <div className="mt-6 border border-line-dark bg-plum p-6 text-ink-light">
                  <div className="font-mono-tabular text-sm text-ink-light-muted">
                    {base.name} · {fmt(base.defaultPrice)} / sesión
                  </div>
                  <p className="mt-3 text-2xl font-bold text-ink-light">{base.angle}</p>
                  <p className="mt-3 text-base text-ink-light-muted">Momento de pauta: {base.moment}</p>
                </div>
              </>
            )}
          </div>
        </section>

        {/* PASO 3: RESULTADO COMPARATIVO (BASE VS. CON EXPERIMENTO) */}
        <section id="paso3" className="bg-tile-light px-8 py-14 sm:px-12">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-heavy-native text-4xl text-ink sm:text-5xl">
              Desenlace: así cambia {base.name} al aplicar {exp.code}.
            </h2>
            <p className="mt-3 text-xl text-ink-muted">
              Presupuesto semanal de prueba: <strong className="font-mono-tabular text-ink">{fmt(base.defaultSpend)}</strong> ·
              Ticket: <strong className="font-mono-tabular text-ink">{fmt(base.defaultPrice)}/sesión</strong>.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-line-light pt-8 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <div className="text-base text-ink-muted">Costo por 1ra sesión asistida</div>
                <div className="font-mono-tabular mt-1 text-lg text-ink-muted line-through">{fmt(baseCpa)}</div>
                <div className="font-mono-tabular text-3xl font-bold text-ink">{fmt(expCpa)}</div>
              </div>
              <div>
                <div className="text-base text-ink-muted">LTV por paciente</div>
                <div className="font-mono-tabular mt-1 text-lg text-ink-muted line-through">{fmt(baseLtv)}</div>
                <div className="font-mono-tabular text-3xl font-bold text-plum">{fmt(expLtv)}</div>
              </div>
              <div>
                <div className="text-base text-ink-muted">Ratio LTV / CAC</div>
                <div className="font-mono-tabular mt-1 text-sm text-ink-muted">Meta saludable ≥ 3.0x</div>
                <div className="font-mono-tabular text-4xl font-bold text-sage">{expLtvCac}x</div>
              </div>
              <div>
                <div className="text-base text-ink-muted">Payback</div>
                <div className="font-mono-tabular mt-1 text-sm text-ink-muted">Sesiones para recuperar pauta</div>
                <div className="font-mono-tabular text-4xl font-bold text-lavender">{expPayback} sesiones</div>
              </div>
            </div>
          </div>
        </section>

        {/* PASO 4: QUIÉN ESTÁ DETRÁS */}
        <section id="perfil" className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <div className="bg-tile-lavender px-8 py-14 sm:px-12">
            <h2 className="font-heavy-native text-4xl text-ink sm:text-5xl">
              Conclusión: crecer sin quemar presupuesto, desde la ciencia y los datos.
            </h2>
            <p className="mt-5 text-xl leading-relaxed text-ink-muted">
              La conclusión es simple: en salud mental no gana quien grita más fuerte en anuncios, sino quien combina{' '}
              <strong className="font-semibold text-ink">
                datos verificados, experimentos pequeños cada semana y una marca cercana
              </strong>
              . Estudié Bioquímica y cursé la Maestría en Biología Computacional en Uniandes; esa es exactamente la
              disciplina que quiero sumar al equipo.
            </p>
          </div>

          <div className="flex flex-col justify-center bg-tile-dark px-8 py-14 text-ink-light sm:px-12">
            <h3 className="text-3xl font-bold tracking-tight text-ink-light">Lo que puedo sumar al equipo</h3>
            <div className="mt-6 divide-y divide-line-dark text-base text-ink-light-muted">
              <div className="py-4">
                <strong className="text-ink-light">Contenido con ciencia real:</strong> explicar sueño, estrés y
                agotamiento desde la biología en lenguaje cotidiano, sin humo.
              </div>
              <div className="py-4">
                <strong className="text-ink-light">Ojo técnico y de datos:</strong> auditar embudos, detectar errores
                reales (como el enlace de PageSpeed) y medir con números.
              </div>
              <div className="py-4">
                <strong className="text-ink-light">Velocidad con IA:</strong> pasar de una hipótesis a una prueba
                interactiva en 24 horas.
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-tile-dark px-8 pt-10 pb-24 text-ink-light sm:px-12 sm:pb-20">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6">
            <div>
              <div className="text-lg font-bold text-ink-light">
                Caso de estudio independiente · Juan Enriquez Ramos
              </div>
              <p className="mt-1 text-base text-ink-light-muted">
                Bioquímica · Biología Computacional (Uniandes) · Datos, QA e IA. Sin afiliación comercial.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 text-base font-medium">
              <a
                href="https://www.linkedin.com/in/juan-enriquez-ramos/"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-ink-light px-5 py-2 text-ink-light hover:bg-ink-light hover:text-tile-dark"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/jdecore"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-lavender px-5 py-2 text-gutter hover:bg-lavender-hover"
              >
                GitHub
              </a>
            </div>
          </div>
        </footer>
      </main>

      <div className="fixed right-5 bottom-5 z-50 flex rounded-full border border-line-light bg-gutter p-1 shadow-md">
        <button
          type="button"
          onClick={() => setViewMode('human')}
          className="rounded-full bg-plum px-4 py-1.5 text-sm font-semibold text-gutter"
        >
          HUMAN
        </button>
        <button
          type="button"
          onClick={() => setViewMode('agent')}
          className="rounded-full px-4 py-1.5 text-sm font-semibold text-ink-muted hover:text-ink"
        >
          AGENT
        </button>
      </div>
    </div>
  );
}
