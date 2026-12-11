import { useMemo, useState } from 'react';

type Mood = 'Bien' | 'Tranquilo' | 'Difícil' | 'Agotado';
type Energy = 'Baja' | 'Media' | 'Alta';

export default function App() {
  const [viewMode, setViewMode] = useState<'human' | 'agent'>('human');
  const [copiedAgent, setCopiedAgent] = useState(false);

  // Acto 3: Widget de 1 toque + Detector de cambio de rutina
  const [mood, setMood] = useState<Mood>('Difícil');
  const [energy, setEnergy] = useState<Energy>('Baja');
  const [sleepHours, setSleepHours] = useState<number>(5.2);
  const [savedCheckin, setSavedCheckin] = useState(false);

  // Acto 4: Calculadora de Growth / LTV
  const [activeUsers, setActiveUsers] = useState<number>(8000);
  const [retentionLiftPct, setRetentionLiftPct] = useState<number>(8);
  const [sessionPriceUsd, setSessionPriceUsd] = useState<number>(35);

  const baselineSleep = 7.2;
  const sleepDelta = Number((sleepHours - baselineSleep).toFixed(1));
  const routineShift = sleepDelta <= -1.2 || (energy === 'Baja' && (mood === 'Difícil' || mood === 'Agotado'));

  const extraSessionsMonth = Math.round(activeUsers * (retentionLiftPct / 100));
  const monthlyRevenueUsd = extraSessionsMonth * sessionPriceUsd;
  const annualRevenueUsd = monthlyRevenueUsd * 12;

  const agentMarkdown = useMemo(
    () =>
      [
        '---',
        'title: "Selia Beyond | Hipótesis de Growth, Continuidad e IA"',
        'author: "Juan Enriquez Ramos (Bioquímica · Biología Computacional · Datos & IA)"',
        'format: agent view (live interactive prototype state)',
        '---',
        '',
        '# Selia Beyond — La terapia no termina cuando se cierra la videollamada.',
        '',
        '## Acto 1: Hallazgo real en selia.co (Adquisición con CAC = $0)',
        '- PageSpeed Navegación Agéntica: 2/3.',
        '- Defecto detectado: `<a href="/services/terapia-de-pareja">` sin texto discernible (`aria-label`).',
        '- Impacto: Frena que agentes de IA completen la recomendación y reserva de un servicio pago.',
        '',
        '## Acto 2–3: Continuidad fuera de la app (Estado en vivo)',
        `- Check-in actual: Ánimo=${mood} | Energía=${energy} | Sueño=${sleepHours}h (Línea base: ${baselineSleep}h, Delta: ${sleepDelta}h)`,
        `- Señal de rutina: ${routineShift ? 'CAMBIO DETECTADO — Invitar a agendar sesión o recurso breve (sin diagnóstico clínico)' : 'ESTABLE — Mantener hábito'}`,
        '',
        '## Acto 4: Proyección de Ingreso Incremental (LTV)',
        `- Usuarios activos/mes: ${activeUsers.toLocaleString('es-CO')}`,
        `- Retención +1 sesión: ${retentionLiftPct}% (${extraSessionsMonth.toLocaleString('es-CO')} sesiones extra/mes)`,
        `- Ticket promedio: $${sessionPriceUsd} USD`,
        `- Ingreso mensual recuperado: $${monthlyRevenueUsd.toLocaleString('es-CO')} USD ($${annualRevenueUsd.toLocaleString('es-CO')} USD/año)`,
      ].join('\n'),
    [
      mood,
      energy,
      sleepHours,
      sleepDelta,
      routineShift,
      activeUsers,
      retentionLiftPct,
      extraSessionsMonth,
      sessionPriceUsd,
      monthlyRevenueUsd,
      annualRevenueUsd,
    ]
  );

  if (viewMode === 'agent') {
    return (
      <div className="min-h-screen bg-tile-dark px-6 py-12 text-ink-light">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line-dark pb-6">
            <div>
              <h1 className="text-2xl font-bold text-ink-light">Selia Beyond — Agent View</h1>
              <p className="mt-1 text-base text-ink-light-muted">
                Vista estructurada en Markdown en tiempo real para agentes de IA.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(agentMarkdown);
                setCopiedAgent(true);
                setTimeout(() => setCopiedAgent(false), 2000);
              }}
              className="rounded-full bg-terracotta px-5 py-2 text-base font-semibold text-gutter"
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
          <span className="text-xl font-black tracking-tight text-plum">Selia Beyond</span>
          <nav className="flex items-center gap-7 text-base font-medium text-ink-muted">
            <a href="#hallazgo" className="hover:text-ink">
              Hallazgo
            </a>
            <a href="#continuidad" className="hover:text-ink">
              Continuidad
            </a>
            <a href="#ltv" className="hover:text-ink">
              Impacto LTV
            </a>
          </nav>
        </div>
      </header>

      <main className="space-y-3 px-3 pb-3">
        {/* ACTO 1: HERO EN BLOQUE CIRUELA PROFUNDO */}
        <section className="bg-plum px-6 py-24 text-center sm:py-32">
          <h1 className="font-heavy-native mx-auto max-w-4xl text-5xl text-ink-light sm:text-7xl">
            La terapia no termina al cerrar la videollamada.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-ink-light/90 sm:text-2xl">
            Una hipótesis de Growth, datos y continuidad para llevar a Selia a los canales donde las personas ya viven.
          </p>
        </section>

        {/* ACTO 2: HALLAZGO REAL EN SELIA.CO (ADQUISICIÓN SIN PAUTA) */}
        <section id="hallazgo" className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <div className="bg-tile-light px-8 py-14 sm:px-12">
            <h2 className="font-heavy-native text-4xl text-ink sm:text-5xl">
              Selia ya ganó el descubrimiento. Falta la ejecución.
            </h2>
            <p className="mt-6 text-xl leading-relaxed text-ink-muted">
              <strong className="font-semibold text-ink">selia.co</strong> ya cuenta con un archivo{' '}
              <span className="font-mono-tabular font-semibold text-ink">/llms.txt</span> de 14 KB y a{' '}
              <strong className="font-semibold text-ink">Lía</strong> para especialistas. Sin embargo, al auditar la
              web en PageSpeed Insights aparece un freno directo en el embudo de conversión:
            </p>
          </div>

          <div className="flex flex-col justify-center bg-tile-dark px-8 py-14 text-ink-light sm:px-12">
            <div className="font-mono-tabular text-base font-semibold text-terracotta">
              AUDITORÍA REAL · PAGESPEED NAVEGACIÓN AGÉNTICA (2/3)
            </div>
            <h3 className="mt-3 text-3xl font-bold text-ink-light">
              Enlace pago sin texto accesible para agentes
            </h3>
            <img
              src="/pagespeed-selia.webp"
              alt="Captura real de PageSpeed Insights mostrando Navegación Agéntica 2/3 en selia.co por enlace terapia-de-pareja sin texto discernible"
              width="960"
              height="620"
              className="mt-5 w-full border border-line-dark"
            />
            <p className="mt-5 text-lg text-ink-light-muted">
              Corregir el árbol de accesibilidad y exponer acciones claras para agentes permite capturar demanda directa
              de ChatGPT y Gemini con <strong className="text-ink-light">CAC = $0</strong>.
            </p>
          </div>
        </section>

        {/* ACTO 3: WIDGET DE 1 TOQUE + DETECTOR DE CAMBIO DE RUTINA */}
        <section id="continuidad" className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <div className="bg-tile-light px-8 py-14 sm:px-12">
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Check-in de 1 toque fuera de la app.
            </h2>
            <p className="mt-3 text-lg text-ink-muted">
              Sin obligar al usuario a abrir la aplicación: funciona igual en widget Android, WhatsApp Flows o web.
            </p>

            <div className="mt-8 space-y-6">
              <div>
                <span className="block text-base font-semibold text-ink">¿Cómo vas hoy?</span>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {(['Bien', 'Tranquilo', 'Difícil', 'Agotado'] as Mood[]).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => {
                        setMood(m);
                        setSavedCheckin(false);
                      }}
                      className={`rounded-full px-5 py-2 text-base font-semibold transition-colors ${
                        mood === m
                          ? 'bg-plum text-gutter'
                          : 'border border-line-light bg-gutter text-ink hover:border-ink'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-base font-semibold text-ink">Nivel de energía</span>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {(['Baja', 'Media', 'Alta'] as Energy[]).map((e) => (
                    <button
                      key={e}
                      type="button"
                      onClick={() => {
                        setEnergy(e);
                        setSavedCheckin(false);
                      }}
                      className={`rounded-full px-5 py-2 text-base font-semibold transition-colors ${
                        energy === e
                          ? 'bg-sage text-gutter'
                          : 'border border-line-light bg-gutter text-ink hover:border-ink'
                      }`}
                    >
                      {e}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="sleep-input" className="block text-base font-semibold text-ink">
                  Horas de sueño registradas (Health Connect):{' '}
                  <span className="font-mono-tabular text-plum">{sleepHours} h</span>
                </label>
                <input
                  id="sleep-input"
                  type="range"
                  min="3.5"
                  max="9.5"
                  step="0.1"
                  value={sleepHours}
                  onChange={(e) => {
                    setSleepHours(Number(e.target.value));
                    setSavedCheckin(false);
                  }}
                  className="mt-3 w-full accent-plum"
                />
              </div>

              <button
                type="button"
                onClick={() => setSavedCheckin(true)}
                className="rounded-full bg-plum px-6 py-3 text-base font-semibold text-gutter hover:bg-plum-hover"
              >
                {savedCheckin ? 'Check-in registrado' : 'Registrar momento'}
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between bg-sage px-8 py-14 text-ink-light sm:px-12">
            <div>
              <div className="font-mono-tabular text-base font-semibold text-ink-light/80">
                DIGITAL PHENOTYPING · SIN DIAGNÓSTICO CLÍNICO
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink-light sm:text-4xl">
                {routineShift ? 'Cambio de rutina detectado.' : 'Rutina dentro de tu línea base.'}
              </h2>
              <p className="mt-4 text-lg text-ink-light/90">
                Línea base habitual: <strong className="font-mono-tabular">{baselineSleep} h</strong> de sueño · Hoy:{' '}
                <strong className="font-mono-tabular">{sleepHours} h</strong> ({sleepDelta > 0 ? '+' : ''}
                {sleepDelta} h) · Ánimo: <strong>{mood}</strong> · Energía: <strong>{energy}</strong>.
              </p>
            </div>

            <div className="mt-8 border-t border-ink-light/25 pt-6">
              <p className="text-lg text-ink-light">
                {routineShift
                  ? 'Un modelo ligero local detecta desviación respecto a la rutina habitual (no diagnostica) y ofrece una acción oportuna: reagendar con su especialista real de Selia o una pausa guiada de 2 minutos.'
                  : 'Sin señales de desgaste acumulado. El sistema mantiene un acompañamiento discreto para sostener el hábito entre consultas.'}
              </p>
            </div>
          </div>
        </section>

        {/* ACTO 4: CALCULADORA DE IMPACTO EN LTV */}
        <section id="ltv" className="bg-tile-light px-8 py-14 sm:px-12">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-heavy-native text-4xl text-ink sm:text-5xl">
              El impacto económico de retener +1 sesión.
            </h2>
            <p className="mt-3 text-xl text-ink-muted">
              Datos ilustrativos editables: cuánto ingreso mensual recupera Selia al reducir el abandono entre sesiones.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div>
                <label htmlFor="calc-users" className="block text-base font-semibold text-ink">
                  Usuarios activos mensuales
                </label>
                <input
                  id="calc-users"
                  type="number"
                  value={activeUsers}
                  onChange={(e) => setActiveUsers(Math.max(0, Number(e.target.value)))}
                  className="font-mono-tabular mt-2 w-full border border-line-light bg-gutter px-4 py-3 text-lg text-ink"
                />
              </div>
              <div>
                <label htmlFor="calc-lift" className="block text-base font-semibold text-ink">
                  % que retienen +1 sesión
                </label>
                <input
                  id="calc-lift"
                  type="number"
                  step="1"
                  value={retentionLiftPct}
                  onChange={(e) => setRetentionLiftPct(Math.max(0, Number(e.target.value)))}
                  className="font-mono-tabular mt-2 w-full border border-line-light bg-gutter px-4 py-3 text-lg text-ink"
                />
              </div>
              <div>
                <label htmlFor="calc-price" className="block text-base font-semibold text-ink">
                  Valor promedio de sesión (USD)
                </label>
                <input
                  id="calc-price"
                  type="number"
                  value={sessionPriceUsd}
                  onChange={(e) => setSessionPriceUsd(Math.max(0, Number(e.target.value)))}
                  className="font-mono-tabular mt-2 w-full border border-line-light bg-gutter px-4 py-3 text-lg text-ink"
                />
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-line-light pt-8 sm:grid-cols-3">
              <div>
                <div className="text-base text-ink-muted">Sesiones retenidas / mes</div>
                <div className="font-mono-tabular mt-1 text-4xl font-bold text-ink">
                  +{extraSessionsMonth.toLocaleString('es-CO')}
                </div>
              </div>
              <div>
                <div className="text-base text-ink-muted">Ingreso mensual recuperado</div>
                <div className="font-mono-tabular mt-1 text-4xl font-bold text-plum">
                  ${monthlyRevenueUsd.toLocaleString('es-CO')} USD
                </div>
              </div>
              <div>
                <div className="text-base text-ink-muted">Impacto anualizado (LTV)</div>
                <div className="font-mono-tabular mt-1 text-4xl font-bold text-terracotta">
                  ${annualRevenueUsd.toLocaleString('es-CO')} USD
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-tile-dark px-8 py-10 text-ink-light sm:px-12">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6">
            <div>
              <div className="text-lg font-bold text-ink-light">
                Propuesta experimental por Juan Enriquez Ramos
              </div>
              <p className="mt-1 text-base text-ink-light-muted">
                Bioquímica · Maestría en Biología Computacional (Uniandes) · Datos, QA e IA aplicada a producto.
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
                className="rounded-full bg-terracotta px-5 py-2 text-gutter"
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
