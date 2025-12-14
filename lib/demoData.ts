import { Project } from '@/types/project';
import { Deliverable } from '@/types/deliverable';

export const getDemoProject = (): Project => {
    const projectId = 'freightos-demo-1';

    // 1. Problem Framing: Unreliable Spot Rates
    const deliverable1: Deliverable = {
        id: 'del-1',
        projectId,
        type: 'problem-framing',
        title: 'Problem Framing: Unreliable Spot Rate Visibility',
        content: `# Problem Framing: Unreliable Spot Rate Visibility

## 1. Current Problem Framing (Restated)
Forwarders struggle to provide accurate, real-time spot rates to shippers because carrier pricing changes dynamically and manual verification is too slow.

## 2. Problem Statement (Draft)
> **Mid-size freight forwarders** experience **uncertainty and delay** when quoting spot rates to shippers during peak seasons, resulting in a **30% quote rejection rate** and lost revenue.
> They currently **rely on email or phone calls to carriers**, which is **slow, error-prone, and unscalable**.

## 3. Who / When / Why (Context)
- **Who**: Air Freight Pricing Managers at mid-size forwarding companies.
- **When**: Preparing ad-hoc quotes for urgent shipments (spot market).
- **Why**: Speed is the primary differentiator. If they can't quote instantly, the shipper goes elsewhere.

## 4. Assumptions & Unknowns
| Assumption | Why it matters | Risk/Impact | Validation Method |
| :--- | :--- | :--- | :--- |
| Carriers expose reliable APIs | Without APIs, automation is impossible | High | Technical feasibility audit |
| Forwarders trust auto-rates | If they don't trust it, they won't use it | High | User interviews |
| Shippers accept dynamic pricing | If shippers demand fixed validity, spot rates fail | Medium | Market analysis |

## 5. Risks & Anti-Goals
- **Risk**: Carriers might block aggressive API polling.
- **Anti-Goal**: We are **not** trying to solve for long-term contract rates (static pricing) in this phase.

## 6. Discovery Goals
- We want to learn whether **Pricing Managers are willing to book automatically based on system rates without manual check**.
- So that we can decide **whether to build a fully automated booking flow or just a "Rate View" tool**.

## 7. Discovery Plan
- **Method**: 5 Contextual Inquiries with partner forwarders.
- **Key Question**: "Show me the last time you lost a quote because you couldn't get a rate fast enough."

## 8. Decision Criteria
- **Go**: If >3/5 users say they would trust a system-generated quote for shipments <$5k.
- **No-Go**: If users insist on calling the airline for every single spot shipment.

## 9. Next Steps
1. Schedule interviews with 3 key customers.
2. Request API documentation from Lufthansa and Emirates Cargo.
`,
        userInput: 'Forwarders struggle to get accurate spot rates for air cargo in real-time, leading to lost bookings.',
        createdAt: new Date('2023-11-20T09:00:00Z'),
    };

    // 2. User Stories: Automated Rate Ingestion
    const deliverable2: Deliverable = {
        id: 'del-2',
        projectId,
        type: 'user-stories',
        title: 'User Stories: Automated Rate Ingestion',
        content: `# User Stories: Automated Rate Ingestion

## 1. Context & Intent
Enable the system to automatically fetch and update air freight spot rates from connected carrier APIs so that forwarders always see the reliable buy rate.

## 2. User Story
> **As a** Pricing Manager
> **I want** the system to automatically fetch air cargo spot rates from connected carrier APIs every hour
> **So that** my quotes to shippers always reflect the latest market reality without manual checks

## 3. Acceptance Criteria

### Scenario 1: Successful Rate Update
- **Given** the integration with "Lufthansa Cargo" is active
- **When** the scheduled hourly job runs
- **Then** the system should fetch the latest spot rates for all configured O&D (Origin-Destination) pairs
- **And** update the internal database with the new validity period

### Scenario 2: Significant Rate Change Flag
- **Given** a new rate is fetched
- **When** the price difference is >10% compared to the previous hour
- **Then** the system should flag this rate as "Volatile" in the UI
- **And** send a notification to the Pricing Manager

### Scenario 3: API Failure
- **Given** the carrier API returns a 500 error
- **When** the job runs
- **Then** the system should keep the last known good rate but mark it as "Stale (>1h)"
- **And** retry in 15 minutes

## 4. Edge Cases & Constraints
- **Constraint**: Carrier APIs have rate limits (e.g., 1000 calls/hour). We must implement rate limiting or batching.
- **Edge Case**: Carrier removes a route entirely. System must soft-delete the rate.

## 5. Notes for Engineering / Design
- Use a background worker (e.g., BullMQ) for the fetching jobs.
- Design the "Stale" indicator to be very visible so users don't quote expired rates.

## 6. Traceability
- **PRD Goal**: "Reduce Quote Turnaround Time by 50%"
- **User Need**: Speed and accuracy in quoting.
`,
        userInput: 'Create user stories for a system that ingests spot rates from carrier APIs automatically every hour.',
        createdAt: new Date('2023-11-21T14:30:00Z'),
    };

    // 3. Prototyping: Rate Comparison Dashboard
    const deliverable3: Deliverable = {
        id: 'del-3',
        projectId,
        type: 'prototyping-prompt',
        title: 'Prompt: Rate Comparison Dashboard',
        content: `# Prompt para Nuevo Proyecto: Air Freight Rate Dashboard

Copia y pega este prompt completo cuando inicies un nuevo proyecto en Cursor / Antigravity / Claude Opus:

---

## Contexto del Proyecto
Necesito crear un **prototipo funcional** de un Dashboard de Comparación de Tarifas Aéreas (Air Freight). Es una herramienta para que los "Freight Forwarders" vean opciones de envío de diferentes aerolíneas (Lufthansa, Emirates, Qatar, etc.) una al lado de la otra y elijan la mejor opción.

**Referencia de diseño**: Similar a Skyscanner o Google Flights, pero para carga aérea profesional (más denso, datos técnicos).

## Requisitos Principales

### 1. Sistema de Búsqueda (Search Bar)
- Inputs:
  - **Origin** (Airport Code, e.g., PVG)
  - **Destination** (Airport Code, e.g., FRA)
  - **Weight** (kg)
  - **Volume** (cbm)
  - **Ready Date** (DatePicker)
- Botón "Search Rates"

### 2. Tabla de Resultados (Rate Card)
- Lista de resultados donde cada tarjeta incluye:
  - **Carrier** (Logo + Nombre)
  - **Route** (Direct vs Transshipment)
  - **Transit Time** (e.g., "3-5 days")
  - **Price/kg** (e.g., "$3.50/kg")
  - **Total Cost** (Calculado)
  - **Validity** (Hasta cuándo es válida la oferta)
- Ordenamiento (Sort by): Price (Low-High), Transit Time (Fast-Slow)

### 3. Filtros Laterales
- **Airlines**: Checkboxes (e.g., LH, EK, QR)
- **Service Level**: Express vs General Cargo
- **Price Range**: Slider

### 4. Datos Demo
- Generar un JSON con 20-30 resultados ficticios pero realistas para rutas comunes (e.g., Shanghai -> Frankfurt, New York -> London).

## Stack Tecnológico Preferido
- **Framework**: Next.js 14 (App Router)
- **UI**: shadcn/ui + Tailwind CSS
- **Iconos**: Lucide React
- **Estado**: React State simple (es un prototipo)

## Estructura de Datos (TypeScript)

\`\`\`typescript
type RateOption = {
  id: string;
  carrier: {
    name: string;
    code: string; // e.g. "LH"
    logoUrl: string;
  };
  route: {
    origin: string;
    destination: string;
    stops: number; // 0 = direct
  };
  serviceLevel: 'General' | 'Express';
  transitTimeDays: string; // "2-3 days"
  pricePerKg: number;
  validityDate: string;
}
\`\`\`

## Flujo de Funcionamiento
1. Usuario entra y ve la Search Bar vacía.
2. Ingresa "PVG" a "LHR", 500kg. Click Buscar.
3. Se muestra "Loading..." (skeleton state).
4. Aparecen los resultados ordenados por precio.
5. Usuario filtra por "Express" -> La lista se actualiza.

## Nota Final
Priorizar la visualización clara de datos complejos. La tabla debe ser legible y profesional.
`,
        userInput: 'Prototipo de un dashboard para comparar tarifas de carga aérea (air freight) entre diferentes aerolíneas en tiempo real.',
        createdAt: new Date('2023-11-22T10:15:00Z'),
    };

    return {
        id: projectId,
        name: 'Freightos (Demo)',
        description: 'Global freight booking platform connecting carriers and forwarders.',
        createdAt: new Date('2023-11-20T08:00:00Z'),
        deliverables: [deliverable1, deliverable2, deliverable3],
    };
};
