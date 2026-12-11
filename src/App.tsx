import { useMemo, useState } from 'react';

type Mood = 'Bien' | 'Tranquilo' | 'Difícil' | 'Agotado';
type Energy = 'Baja' | 'Media' | 'Alta';
type Channel = 'widget' | 'whatsapp';

export default function App() {
  const [viewMode, setViewMode] = useState<'human' | 'agent'>('human');
  const [copiedAgent, setCopiedAgent] = useState(false);

  // Acto 3: Canal real (Widget Android vs WhatsApp Flow) + Check-in
  const [channel, setChannel] = useState<Channel>('widget');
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
        'title: "Beyond Care | Caso de Estudio: Growth, Continuidad e IA en Salud Mental"',
        'author: "Juan Enriquez Ramos (Bioquímica · Biología Computacional · Datos & IA)"',
        'format: agent view (live interactive pitch state)',
        '---',
        '',
        '# Beyond Care — La terapia no termina al cerrar la videollamada.',
        '',
        '## 1. Adquisición Agéntica (CAC = $0)',
        '- Evidencia pública de PageSpeed Navegación Agéntica: 2/3 por enlace de servicio sin texto discernible.',
        '- Corregir el árbol de accesibilidad y exponer acciones claras convierte recomendaciones de IA en reservas.',
        '',
        '## 2. Producto: Continuidad fuera de la app (Estado en vivo)',
        `- Canal simulado: ${channel === 'widget' ? 'Widget Android' : 'WhatsApp Flow'}`,
        `- Check-in actual: Ánimo=${mood} | Energía=${energy} | Sueño=${sleepHours}h (Base: ${baselineSleep}h, Delta: ${sleepDelta}h)`,
        `- Señal de rutina: ${routineShift ? 'CAMBIO DETECTADO — Disparar invitación a reagendar (sin diagnóstico clínico)' : 'ESTABLE'}`,
        '',
        '## 3. Impacto Económico (LTV)',
        `- Usuarios activos/mes: ${activeUsers.toLocaleString('es-CO')}`,
        `- Retención +1 sesión: ${retentionLiftPct}% (+${extraSessionsMonth.toLocaleString('es-CO')} sesiones/mes)`,
        `- Ingreso mensual recuperado: $${monthlyRevenueUsd.toLocaleString('es-CO')} USD ($${annualRevenueUsd.toLocaleString('es-CO')} USD/año)`,
      ].join('\n'),
    [
      channel,
      mood,
      energy,
      sleepHours,
      sleepDelta,
      routineShift,
      activeUsers,
      retentionLiftPct,
      extraSessionsMonth,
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
              <h1 className="text-2xl font-bold text-ink-light">Beyond Care — Agent View</h1>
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
            <a href="#hallazgo" className="hover:text-ink">
              Growth &amp; IA
            </a>
            <a href="#marca" className="hover:text-ink">
              Marca &amp; Contenido
            </a>
            <a href="#continuidad" className="hover:text-ink">
              Consumidor
            </a>
            <a href="#ltv" className="hover:text-ink">
              Rentabilidad
            </a>
          </nav>
        </div>
      </header>

      <main className="space-y-3 px-3 pb-3">
        {/* ACTO 1: HERO */}
        <section className="bg-tile-dark px-6 py-24 text-center sm:py-32">
          <h1 className="font-heavy-native mx-auto max-w-4xl text-5xl text-ink-light sm:text-7xl">
            Acercar la terapia a la gente sin empujar otra app.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-ink-light-muted sm:text-2xl">
            Tres ideas simples que probé sobre enlaces rotos para IA, marca cercana y seguimiento entre sesiones.
          </p>
        </section>

        {/* ACTO 2: HALLAZGO REAL */}
        <section id="hallazgo" className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <div className="flex flex-col justify-center bg-tile-light px-8 py-14 sm:px-12">
            <h2 className="font-heavy-native text-4xl text-ink sm:text-5xl">
              Si alguien busca ayuda en ChatGPT, el enlace tiene que funcionar.
            </h2>
            <p className="mt-6 text-xl leading-relaxed text-ink-muted">
              Hoy muchas personas le preguntan a ChatGPT o Gemini dónde encontrar psicólogo. Al revisar páginas de
              salud mental con PageSpeed, aparecen enlaces de servicios pagos sin texto legible para esos asistentes:{' '}
              <strong className="font-semibold text-ink">la IA recomienda el sitio, pero no puede llevar al usuario a agendar.</strong>
            </p>
          </div>

          <div className="flex flex-col justify-center bg-tile-dark px-8 py-14 text-ink-light sm:px-12">
            <h3 className="text-2xl font-bold text-ink-light">
              Ejemplo real en PageSpeed (2/3): enlace sin texto legible
            </h3>
            <img
              src="/pagespeed-selia.webp"
              alt="Captura pública de PageSpeed Insights mostrando enlace sin texto legible"
              width="960"
              height="620"
              className="mt-5 w-full border border-line-dark"
            />
            <p className="mt-5 text-lg text-ink-light-muted">
              Es un ajuste técnico de 10 minutos que evita perder personas que ya tomaron la decisión de pedir ayuda.
            </p>
          </div>
        </section>

        {/* MARCA Y CONTENIDO */}
        <section id="marca" className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <div className="bg-tile-lavender px-8 py-14 sm:px-12">
            <h2 className="font-heavy-native text-4xl text-ink sm:text-5xl">
              Hablar de salud mental sin sonar a consultorio.
            </h2>
            <p className="mt-5 text-xl leading-relaxed text-ink-muted">
              Mucha gente evita pedir ayuda porque siente que ir al psicólogo es algo lejano o frío. Un{' '}
              <strong className="font-semibold text-ink">personaje cercano y colombiano (como un chigüiro tranquilo)</strong>{' '}
              puede acompañar videos cortos, consejos de sueño y recordatorios — nunca para reemplazar a un psicólogo,
              sino para hacer más amable el primer paso.
            </p>
          </div>

          <div className="bg-tile-light px-8 py-14 sm:px-12">
            <h3 className="text-3xl font-bold tracking-tight text-ink">
              Tres pruebas simples para redes y retención
            </h3>
            <div className="mt-6 divide-y divide-line-light text-base">
              <div className="py-4">
                <strong className="text-ink">1. Arreglar enlaces para buscadores e IA:</strong> corregir los links de
                cada servicio y medir cuántas citas llegan desde recomendaciones orgánicas.
              </div>
              <div className="py-4">
                <strong className="text-ink">2. Videos cortos de ciencia cotidiana:</strong> explicar en 45 segundos
                cómo el sueño o el estrés cambian el ánimo, en lenguaje normal y sin tecnicismos.
              </div>
              <div className="py-4">
                <strong className="text-ink">3. Preguntar cómo va la semana por WhatsApp:</strong> un mensaje corto de
                1 toque entre sesiones para que el paciente no abandone el proceso a la segunda cita.
              </div>
            </div>
          </div>
        </section>

        {/* ACTO 3: PRODUCTO REAL (WIDGET ANDROID / WHATSAPP FLOW + SEÑAL DE RUTINA) */}
        <section id="continuidad" className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <div className="bg-tile-light px-8 py-14 sm:px-12">
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Check-in de 1 toque donde el usuario ya está.
            </h2>
            <p className="mt-3 text-lg text-ink-muted">
              Cambia el canal para ver cómo el mismo flujo vive sin obligar a abrir una app:
            </p>

            <div className="mt-5 flex gap-2.5">
              <button
                type="button"
                onClick={() => setChannel('widget')}
                className={`rounded-full px-5 py-2 text-sm font-semibold ${
                  channel === 'widget'
                    ? 'bg-ink text-gutter'
                    : 'border border-line-light bg-gutter text-ink hover:border-ink'
                }`}
              >
                Widget Android
              </button>
              <button
                type="button"
                onClick={() => setChannel('whatsapp')}
                className={`rounded-full px-5 py-2 text-sm font-semibold ${
                  channel === 'whatsapp'
                    ? 'bg-sage text-gutter'
                    : 'border border-line-light bg-gutter text-ink hover:border-ink'
                }`}
              >
                WhatsApp Flow
              </button>
            </div>

            {/* SIMULADOR VISUAL DEL CANAL (WIDGET O WHATSAPP) */}
            <div
              className={`mt-6 border p-6 ${
                channel === 'widget'
                  ? 'border-line-light bg-gutter'
                  : 'border-sage/30 bg-whatsapp'
              }`}
            >
              <div className="flex items-center justify-between border-b border-line-light pb-3">
                <span className="font-semibold text-ink">
                  {channel === 'widget' ? 'Tu espacio · Widget 4×2' : 'WhatsApp · Recordatorio de bienestar'}
                </span>
                <span className="font-mono-tabular text-sm text-ink-muted">08:15</span>
              </div>

              <div className="mt-5 space-y-5">
                <div>
                  <span className="block text-base font-semibold text-ink">¿Cómo arrancas hoy?</span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {(['Bien', 'Tranquilo', 'Difícil', 'Agotado'] as Mood[]).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => {
                          setMood(m);
                          setSavedCheckin(false);
                        }}
                        className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                          mood === m
                            ? 'bg-plum text-gutter'
                            : 'border border-line-light bg-tile-light text-ink hover:border-ink'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-base font-semibold text-ink">Energía</span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {(['Baja', 'Media', 'Alta'] as Energy[]).map((e) => (
                      <button
                        key={e}
                        type="button"
                        onClick={() => {
                          setEnergy(e);
                          setSavedCheckin(false);
                        }}
                        className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                          energy === e
                            ? 'bg-sage text-gutter'
                            : 'border border-line-light bg-tile-light text-ink hover:border-ink'
                        }`}
                      >
                        {e}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="sleep-input" className="block text-base font-semibold text-ink">
                    Sueño registrado (Health Connect):{' '}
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
                    className="mt-2 w-full accent-plum"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setSavedCheckin(true)}
                  className="w-full rounded-full bg-lavender px-5 py-2.5 text-base font-semibold text-gutter hover:bg-lavender-hover"
                >
                  {savedCheckin ? 'Listo, guardado' : 'Guardar en 1 toque'}
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between bg-sage px-8 py-14 text-ink-light sm:px-12">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-ink-light sm:text-4xl">
                {routineShift ? 'Esta semana cambió tu rutina.' : 'Tu semana va estable.'}
              </h2>
              <p className="mt-4 text-lg text-ink-light/90">
                Normalmente duermes <strong className="font-mono-tabular">{baselineSleep} h</strong> · Hoy registraste{' '}
                <strong className="font-mono-tabular">{sleepHours} h</strong> ({sleepDelta > 0 ? '+' : ''}
                {sleepDelta} h) · Ánimo: <strong>{mood}</strong> · Energía: <strong>{energy}</strong>.
              </p>

              <div className="mt-8 border-l-4 border-ink-light bg-gutter/10 p-5">
                <p className="text-lg text-ink-light">
                  {routineShift
                    ? 'Sin diagnosticar nada: cuando el sueño y la energía bajan varios días seguidos, enviar un mensaje simple por el mismo canal para adelantar o agendar cita con su psicólogo evita que la persona abandone el proceso.'
                    : 'Todo va dentro de lo normal. No hace falta interrumpir ni mandar notificaciones innecesarias.'}
                </p>
              </div>
            </div>

            <div className="mt-8 border-t border-ink-light/25 pt-6">
              <p className="text-base text-ink-light/90">
                Si este recordatorio logra que apenas un{' '}
                <strong className="font-mono-tabular">{retentionLiftPct}%</strong> de las personas tome una sesión más
                al mes, este es el impacto abajo ↓
              </p>
            </div>
          </div>
        </section>

        {/* ACTO 4: CALCULADORA DE IMPACTO */}
        <section id="ltv" className="bg-tile-light px-8 py-14 sm:px-12">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-heavy-native text-4xl text-ink sm:text-5xl">
              Qué pasa si se retiene una sesión más.
            </h2>
            <p className="mt-3 text-xl text-ink-muted">
              Cambia los números para ver una estimación simple del ingreso mensual que se deja de perder.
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
                <div className="font-mono-tabular mt-1 text-4xl font-bold text-lavender">
                  ${annualRevenueUsd.toLocaleString('es-CO')} USD
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* QUIÉN ESTÁ DETRÁS (TU TOQUE Y BACKGROUND REAL) */}
        <section className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <div className="bg-tile-lavender px-8 py-14 sm:px-12">
            <h2 className="font-heavy-native text-4xl text-ink sm:text-5xl">
              Vengo de la bioquímica y los datos, no de una agencia.
            </h2>
            <p className="mt-5 text-xl leading-relaxed text-ink-muted">
              Estudié Bioquímica y cursé la Maestría en Biología Computacional en Uniandes. En ciencia aprendí a medir
              cambios reales en rutinas (sueño, energía, hábitos) sin inventar diagnósticos y a validar datos antes de
              sacar conclusiones. Hoy uso esa misma disciplina para probar ideas de producto, contenido con base real y
              herramientas con IA.
            </p>
          </div>

          <div className="flex flex-col justify-center bg-tile-dark px-8 py-14 text-ink-light sm:px-12">
            <h3 className="text-3xl font-bold tracking-tight text-ink-light">
              Lo que puedo sumar al equipo
            </h3>
            <div className="mt-6 divide-y divide-line-dark text-base text-ink-light-muted">
              <div className="py-4">
                <strong className="text-ink-light">Contenido con ciencia real:</strong> explicar sueño, estrés y
                hábitos desde la biología en lenguaje normal, sin vender humo.
              </div>
              <div className="py-4">
                <strong className="text-ink-light">Ojo técnico y de datos:</strong> auditar embudos, detectar fallos
                reales (como el enlace de PageSpeed arriba) y medir qué sí retiene.
              </div>
              <div className="py-4">
                <strong className="text-ink-light">Velocidad para experimentar:</strong> pasar de una idea a una prueba
                interactiva en 24 horas, como esta página.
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
                Bioquímica · Biología Computacional (Uniandes) · Datos, QA e IA aplicada a Growth. Sin afiliación
                comercial.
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
