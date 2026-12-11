import { useMemo, useState } from 'react';

type CountryId = 'colombia' | 'mexico' | 'us_latinos';

const COUNTRY_DATA: Record<
  CountryId,
  {
    name: string;
    pain: string;
    source: string;
    angle: string;
    moment: string;
  }
> = {
  colombia: {
    name: 'Colombia',
    pain: 'Ansiedad económica, desgaste urbano y baja confianza en clínicas tradicionales.',
    source: 'OPS / GMHAN 2026 (>70% brecha de atención en LatAm)',
    angle: '“No tienes que tocar fondo para hablar con alguien que sí te entienda. Precios claros desde el inicio.”',
    moment: 'Domingo en la noche o quincena (cuando sube el estrés financiero y laboral).',
  },
  mexico: {
    name: 'México',
    pain: 'Burnout laboral crónico (“siempre conectado”) y ansiedad diaria en grandes ciudades.',
    source: 'AXA / Ipsos Mind Health Report 2026',
    angle: '“No es pereza, es agotamiento acumulado. Así funciona tu primera sesión de 50 minutos.”',
    moment: 'Lunes en la mañana y cierre de mes laboral.',
  },
  us_latinos: {
    name: 'Latinos en EE. UU.',
    pain: 'Estigma familiar (“terapia es para locos”), estrés migratorio y falta de psicólogos bilingües.',
    source: 'APA / GWU Latino Mental Health 2026',
    angle: '“Terapia en español, con alguien que entiende tu cultura y sin salir de tu casa.”',
    moment: 'Noches entre semana después de turnos largos.',
  },
};

const KAIZEN_EXPERIMENTS = [
  {
    id: 'EXP-01',
    name: 'Corregir enlaces rotos para IA (PageSpeed 2/3)',
    hypothesis: 'Si agregamos texto accesible a los enlaces de servicios pagos, agentes como ChatGPT podrán llevar al usuario directo a agendar.',
    metric: 'Agendamientos orgánicos desde IA (CAC = $0)',
    ice: 9.0,
  },
  {
    id: 'EXP-02',
    name: 'Serie “Qué pasa en tu primera sesión” (5 videos cortos)',
    hypothesis: 'Mostrar paso a paso qué pregunta y qué no pregunta el psicólogo baja el miedo a prender la cámara.',
    metric: 'Show rate (% que sí asiste a la 1ra cita)',
    ice: 8.7,
  },
  {
    id: 'EXP-03',
    name: 'Check-in de 1 toque por WhatsApp entre sesión 1 y 2',
    hypothesis: 'Un mensaje corto de ánimo y sueño 48h antes de la siguiente semana reduce el abandono temprano.',
    metric: 'Retención a sesión 2 y 3',
    ice: 8.3,
  },
  {
    id: 'EXP-04',
    name: 'Landing personalizada por país y dolor (CO / MX / US)',
    hypothesis: 'Cambiar titular, precio local y ejemplo según país mejora conversión frente a una sola página genérica.',
    metric: 'Costo por 1ra sesión asistida',
    ice: 8.0,
  },
];

export default function App() {
  const [viewMode, setViewMode] = useState<'human' | 'agent'>('human');
  const [copiedAgent, setCopiedAgent] = useState(false);
  const [country, setCountry] = useState<CountryId>('colombia');

  // Calculadora REAL de embudo de Growth (sin números inventados)
  const [adSpendUsd, setAdSpendUsd] = useState<number>(500);
  const [bookings, setBookings] = useState<number>(25);
  const [showRatePct, setShowRatePct] = useState<number>(72);
  const [avgSessions, setAvgSessions] = useState<number>(4);
  const [netPerSessionUsd, setNetPerSessionUsd] = useState<number>(35);

  const attendedFirst = Math.max(1, Math.round(bookings * (showRatePct / 100)));
  const costPerAttended = Number((adSpendUsd / attendedFirst).toFixed(1));
  const ltvUsd = Number((avgSessions * netPerSessionUsd).toFixed(1));
  const ltvCacRatio = costPerAttended > 0 ? Number((ltvUsd / costPerAttended).toFixed(2)) : 0;
  const paybackSessions = netPerSessionUsd > 0 ? Number((costPerAttended / netPerSessionUsd).toFixed(1)) : 0;

  const activeCountry = COUNTRY_DATA[country];

  const agentMarkdown = useMemo(
    () =>
      [
        '---',
        'title: "Beyond Care | Growth, Datos e IA en Salud Mental"',
        'author: "Juan Enriquez Ramos (Bioquímica · Biología Computacional · Datos & QA)"',
        '---',
        '',
        '# Beyond Care — Crecimiento rentable con datos, experimentos Kaizen e IA',
        '',
        `## País seleccionado: ${activeCountry.name}`,
        `- Dolor real: ${activeCountry.pain} (${activeCountry.source})`,
        `- Ángulo creativo: ${activeCountry.angle}`,
        '',
        '## Simulador de Embudo (Unit Economics en vivo)',
        `- Inversión: $${adSpendUsd} USD | Agendamientos: ${bookings} | Show Rate: ${showRatePct}% (${attendedFirst} asistencias)`,
        `- Costo por 1ra sesión asistida: $${costPerAttended} USD`,
        `- LTV (${avgSessions} sesiones × $${netPerSessionUsd}): $${ltvUsd} USD`,
        `- Ratio LTV/CAC: ${ltvCacRatio}x | Payback: ${paybackSessions} sesiones`,
      ].join('\n'),
    [
      activeCountry,
      adSpendUsd,
      bookings,
      showRatePct,
      attendedFirst,
      costPerAttended,
      avgSessions,
      netPerSessionUsd,
      ltvUsd,
      ltvCacRatio,
      paybackSessions,
    ]
  );

  if (viewMode === 'agent') {
    return (
      <div className="min-h-screen bg-tile-dark px-6 py-12 text-ink-light">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line-dark pb-6">
            <div>
              <h1 className="text-2xl font-bold text-ink-light">Beyond Care — Agent View</h1>
              <p className="mt-1 text-base text-ink-light-muted">
                Resumen estructurado en Markdown con datos reales del simulador.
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
        <div className="fixed left-5 bottom-5 z-50 flex rounded-full border border-line-dark bg-tile-dark p-1 shadow-lg">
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
          <span className="text-xl font-black tracking-tight text-plum">Beyond Care</span>
          <nav className="flex items-center gap-7 text-base font-medium text-ink-muted">
            <a href="#dolor" className="hover:text-ink">
              Dolor por país
            </a>
            <a href="#kaizen" className="hover:text-ink">
              Experimentos Kaizen
            </a>
            <a href="#embudo" className="hover:text-ink">
              Calculadora Embudo
            </a>
            <a href="#perfil" className="hover:text-ink">
              Mi aporte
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
            Mensajes por país, experimentos semanales Kaizen y matemática real de costo por primera sesión asistida.
          </p>
        </section>

        {/* MENSAJE POR PAÍS, DOLOR Y MOMENTO (DATOS REALES 2026-2027) */}
        <section id="dolor" className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <div className="bg-tile-light px-8 py-14 sm:px-12">
            <h2 className="font-heavy-native text-4xl text-ink sm:text-5xl">
              Un mensaje por dolor, país y momento.
            </h2>
            <p className="mt-4 text-lg text-ink-muted">
              Un anuncio genérico quema presupuesto. Selecciona el mercado para ver el dolor real (datos OPS, APA y
              AXA/Ipsos 2026) y el ángulo creativo que sí baja el costo por cita:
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
                  {COUNTRY_DATA[id].name}
                </button>
              ))}
            </div>
            <div className="mt-8 space-y-4 border-t border-line-light pt-6 text-base">
              <div>
                <strong className="text-ink">Dolor dominante:</strong>{' '}
                <span className="text-ink-muted">{activeCountry.pain}</span>
              </div>
              <div>
                <strong className="text-ink">Momento clave:</strong>{' '}
                <span className="text-ink-muted">{activeCountry.moment}</span>
              </div>
              <div>
                <strong className="text-ink">Ángulo creativo:</strong>{' '}
                <span className="font-semibold text-plum">{activeCountry.angle}</span>
              </div>
              <div className="font-mono-tabular text-sm text-ink-muted">Fuente: {activeCountry.source}</div>
            </div>
          </div>

          <div className="flex flex-col justify-center bg-tile-dark px-8 py-14 text-ink-light sm:px-12">
            <h3 className="text-3xl font-bold text-ink-light">
              3 marcas rentables de EE. UU. donde la marca vende
            </h3>
            <div className="mt-6 divide-y divide-line-dark text-base text-ink-light-muted">
              <div className="py-4">
                <strong className="text-ink-light">Hims &amp; Hers (payback &lt; 7 meses):</strong> desestigmatizó
                temas tabú con lenguaje directo y cruza servicios para multiplicar el LTV.
              </div>
              <div className="py-4">
                <strong className="text-ink-light">Spring Health (CAC $0 en B2B):</strong> vende a empresas con ROI
                claro (menos ausentismo) y evita depender solo de pauta cara en redes.
              </div>
              <div className="py-4">
                <strong className="text-ink-light">Oura (~60% orgánico):</strong> une ciencia real (Stanford) con
                seguimiento diario de sueño y estrés para que el producto se recomiende solo.
              </div>
            </div>
          </div>
        </section>

        {/* HALLAZGO REAL PAGESPEED + BACKLOG KAIZEN */}
        <section id="kaizen" className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <div className="bg-tile-lavender px-8 py-14 sm:px-12">
            <h2 className="font-heavy-native text-4xl text-ink sm:text-5xl">
              Kaizen: experimentos de 7 días ordenados por ICE.
            </h2>
            <p className="mt-4 text-lg text-ink-muted">
              En vez de una campaña gigante cada 3 meses, pruebas pequeñas cada semana con hipótesis, métrica real y
              decisión rápida (escalar, iterar o matar):
            </p>
            <div className="mt-6 divide-y divide-line-light">
              {KAIZEN_EXPERIMENTS.map((exp) => (
                <div key={exp.id} className="py-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <strong className="text-base text-ink">
                      <span className="font-mono-tabular mr-2 text-plum">{exp.id}</span>
                      {exp.name}
                    </strong>
                    <span className="font-mono-tabular shrink-0 text-sm font-bold text-sage">ICE {exp.ice}</span>
                  </div>
                  <p className="mt-1 text-base text-ink-muted">{exp.hypothesis}</p>
                  <p className="font-mono-tabular mt-1 text-sm text-ink">Métrica: {exp.metric}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center bg-tile-dark px-8 py-14 text-ink-light sm:px-12">
            <h3 className="text-2xl font-bold text-ink-light">
              Ejemplo EXP-01 en vivo: PageSpeed Navegación Agéntica (2/3)
            </h3>
            <img
              src="/pagespeed-selia.webp"
              alt="Captura real de PageSpeed Insights mostrando enlace de servicio sin texto legible"
              width="960"
              height="620"
              className="mt-5 w-full border border-line-dark"
            />
            <p className="mt-5 text-lg text-ink-light-muted">
              Arreglar este enlace toma 10 minutos y evita perder pacientes que llegan recomendados por ChatGPT o
              Gemini.
            </p>
          </div>
        </section>

        {/* CALCULADORA REAL DE EMBUDO (COSTO POR 1RA SESIÓN ASISTIDA, LTV Y PAYBACK) */}
        <section id="embudo" className="bg-tile-light px-8 py-14 sm:px-12">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-heavy-native text-4xl text-ink sm:text-5xl">
              Calculadora real de embudo (sin números inventados).
            </h2>
            <p className="mt-3 text-xl text-ink-muted">
              Pon el presupuesto real de un experimento de 7 días y verifica si el costo por primera sesión asistida es
              rentable.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
              <div>
                <label htmlFor="f-spend" className="block text-sm font-semibold text-ink">
                  Inversión pauta (USD)
                </label>
                <input
                  id="f-spend"
                  type="number"
                  value={adSpendUsd}
                  onChange={(e) => setAdSpendUsd(Math.max(0, Number(e.target.value)))}
                  className="font-mono-tabular mt-2 w-full border border-line-light bg-gutter px-3 py-2.5 text-base text-ink"
                />
              </div>
              <div>
                <label htmlFor="f-book" className="block text-sm font-semibold text-ink">
                  Agendamientos
                </label>
                <input
                  id="f-book"
                  type="number"
                  value={bookings}
                  onChange={(e) => setBookings(Math.max(1, Number(e.target.value)))}
                  className="font-mono-tabular mt-2 w-full border border-line-light bg-gutter px-3 py-2.5 text-base text-ink"
                />
              </div>
              <div>
                <label htmlFor="f-show" className="block text-sm font-semibold text-ink">
                  Show rate (%)
                </label>
                <input
                  id="f-show"
                  type="number"
                  min="1"
                  max="100"
                  value={showRatePct}
                  onChange={(e) => setShowRatePct(Math.min(100, Math.max(1, Number(e.target.value))))}
                  className="font-mono-tabular mt-2 w-full border border-line-light bg-gutter px-3 py-2.5 text-base text-ink"
                />
              </div>
              <div>
                <label htmlFor="f-sess" className="block text-sm font-semibold text-ink">
                  Sesiones promedio
                </label>
                <input
                  id="f-sess"
                  type="number"
                  step="0.5"
                  value={avgSessions}
                  onChange={(e) => setAvgSessions(Math.max(1, Number(e.target.value)))}
                  className="font-mono-tabular mt-2 w-full border border-line-light bg-gutter px-3 py-2.5 text-base text-ink"
                />
              </div>
              <div>
                <label htmlFor="f-net" className="block text-sm font-semibold text-ink">
                  Ingreso / sesión (USD)
                </label>
                <input
                  id="f-net"
                  type="number"
                  value={netPerSessionUsd}
                  onChange={(e) => setNetPerSessionUsd(Math.max(1, Number(e.target.value)))}
                  className="font-mono-tabular mt-2 w-full border border-line-light bg-gutter px-3 py-2.5 text-base text-ink"
                />
              </div>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-line-light pt-8 lg:grid-cols-4">
              <div>
                <div className="text-base text-ink-muted">Costo por 1ra sesión asistida</div>
                <div className="font-mono-tabular mt-1 text-3xl font-bold text-ink">${costPerAttended} USD</div>
              </div>
              <div>
                <div className="text-base text-ink-muted">LTV por paciente</div>
                <div className="font-mono-tabular mt-1 text-3xl font-bold text-plum">${ltvUsd} USD</div>
              </div>
              <div>
                <div className="text-base text-ink-muted">Ratio LTV / CAC</div>
                <div className="font-mono-tabular mt-1 text-3xl font-bold text-sage">{ltvCacRatio}x</div>
              </div>
              <div>
                <div className="text-base text-ink-muted">Payback</div>
                <div className="font-mono-tabular mt-1 text-3xl font-bold text-lavender">
                  {paybackSessions} sesiones
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MI BACKGROUND REAL */}
        <section id="perfil" className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <div className="bg-tile-lavender px-8 py-14 sm:px-12">
            <h2 className="font-heavy-native text-4xl text-ink sm:text-5xl">
              Vengo de la bioquímica y los datos, no de una agencia.
            </h2>
            <p className="mt-5 text-xl leading-relaxed text-ink-muted">
              Estudié Bioquímica y cursé la Maestría en Biología Computacional en Uniandes. En ciencia aprendí a
              diseñar experimentos, medir cambios reales sin inventar conclusiones y validar datos. Hoy aplico esa
              misma disciplina para bajar el costo de adquisición y subir retención con IA.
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
        <footer className="bg-tile-dark px-8 py-10 text-ink-light sm:px-12">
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

      <div className="fixed left-5 bottom-5 z-50 flex rounded-full border border-line-light bg-gutter p-1 shadow-md">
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
