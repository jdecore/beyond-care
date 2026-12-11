# Beyond Care

Caso de estudio interactivo sobre **Growth, Datos e IA en Salud Mental** para Colombia, México y latinos en EE. UU., optimizado para **Cloudflare Pages**.

## Estructura Narrativa (Inicio → Nudo → Desenlace → Conclusión)
1. **Inicio (Mercado y datos verificados con citas APA 7):**
   - **Colombia (`COP`):** Brecha de tratamiento > 77.9% en América Latina y el Caribe (OPS / PAHO).
   - **México (`MXN`):** 3,646,447 registros de trastornos de ansiedad en 2025 (IMSS, Comunicado 543/2026).
   - **Latinos en EE. UU. (`USD`):** 36% de acceso a servicios de salud mental vs. 50% en adultos blancos (KFF).
2. **Nudo (Experimentos Kaizen de 7 días con puntaje ICE):**
   - `EXP-01`: Corrección de enlaces sin texto legible para agentes de IA (evidencia pública PageSpeed `2/3`).
   - `EXP-02`: Serie de 5 videos cortos “Qué pasa en tu primera sesión” (Show rate).
   - `EXP-03`: Check-in de 1 toque por WhatsApp entre sesión 1 y 2 (Retención / LTV).
   - `EXP-04`: Landing localizada por país, dolor y moneda.
3. **Desenlace:** Simulador comparativo **Base vs. Con Experimento** en moneda local (`COP`, `MXN`, `USD`) mostrando Costo por 1ra sesión asistida, LTV, LTV/CAC y Payback.
4. **Conclusión:** Enfoque científico desde Bioquímica y Biología Computacional (Uniandes) aplicado a producto y growth.

## Optimización Agéntica y Rendimiento
- Toggle **`HUMAN | AGENT`** (vista estructurada en Markdown en tiempo real) + [`public/llms.txt`](public/llms.txt).
- Fuentes nativas del sistema, imágenes WebP y headers de seguridad/caché para Cloudflare Pages en [`public/_headers`](public/_headers).

## Desarrollo local
```bash
npm install
npm run dev
npm run build
```
