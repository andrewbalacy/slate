# slate.

**Fatigue-aware execution operating system**

🔗 **[Try the interactive demo →](https://slate-xi-vert.vercel.app/?demo=true)**
No sign-up required. Demo mode loads with seeded sample data so every feature — analytics, execution health, pattern detection — is immediately visible.

> Capacity → Rules → Execution

A capacity-aware execution system that determines what you can realistically accomplish given your current energy, cognitive load, and constraints — rather than simply tracking tasks.

<!-- Place hero screenshot at: docs/images/dashboard.png -->
<p align="center">
  <img src="./docs/images/dashboard.png" alt="Slate Dashboard" width="900" />
</p>

---

## Philosophy

Slate follows a simple framework:

```
Capacity
↓
Rules
↓
Execution
```

The system first evaluates the user's current state, applies rule-based recommendations, and returns an executable plan that respects recovery, workload, and cognitive constraints.

Low capacity is not failure. It triggers a smaller, intentional execution protocol.

---

# Platform Capabilities

- Capacity-aware decision support
- Adaptive execution protocols
- Explainable recommendations
- Recovery intelligence
- Recommendation confidence scoring
- Pattern detection and historical insights
- Execution tradeoff analysis
- Modular architecture and reusable intelligence layer

---

## Screenshots

### Dashboard
![Dashboard](./docs/images/dashboard.png)

*OS-inspired interface featuring recovery intelligence, system insights, and execution analytics.*

---

### Daily Execution — Configuration
![Daily Execution Configuration](./docs/images/daily-execution-config.png)

*Configure energy, workload, and constraints to generate capacity-aware recommendations.*

---

### Daily Execution — Generated Plan
![Daily Execution Plan](./docs/images/daily-execution-plan.png)

*Slate translates system state into actionable recommendations and structured execution plans.*

---

### Logs & Analytics
![Logs & Analytics](./docs/images/logs-analytics.png)

*Historical logging, behavioral trends, and execution health analytics that surface patterns across recovery and workload.*

---

### Focus Mode
![Focus Mode](./docs/images/focus-mode.png)

*An immersive, distraction-reduced environment that surfaces a single objective and encourages deliberate execution.*

---

## Features

### Command Center

* Premium operating system-inspired dashboard
* System online indicator
* Global clock
* Quick actions
* System insights
* Energy trends
* Recent activity
* Next Action card

### Daily Execution

* Auto-filled date and day
* Interactive energy selector
* Cognitive load tracking
* Work and training constraints
* Live system state preview
* Rule explanation panel
* Dynamic recommendation protocol
* Plan generation
* Log saving
* Toast notifications

### Intelligence

* Execution health score
* Recovery risk trend analysis
* Recommendation distribution insights
* Execution pattern detection

### Logs

* Local execution memory
* Weekly review panel
* Average energy metrics
* Work and training summaries
* Energy trends
* Saved plans and historical logs

### Focus Mode

* Distraction-free execution environment
* Current objective display
* Recommendation summary
* Live session timer
* Exit and completion actions

### System Features

* Command Palette (Cmd+K / Ctrl+K)
* Toast notification system
* Premium dark OS aesthetic
* Glass panels and ambient backgrounds
* Boot animation
* Cursor aura

---

## Technology Stack

* Next.js (App Router)
* React
* TypeScript
* Tailwind CSS
* localStorage persistence

---

## Project Structure

```
app/
components/
lib/
public/
docs/images/
ARCHITECTURE.md
DECISIONS.md
TODO.md
```

---

## Current Version

### Slate v0.6.x — Adaptive Execution Intelligence

#### Architecture
- Shared types extracted into `types/`
- Business logic centralized in `lib/`
- Homepage decomposed into `components/home/`
- Daily Execution decomposed into `components/daily/`
- Shell components organized into `components/shell/`
- Shared protocol derivation extracted into a single source of truth

#### Intelligence Layer
- Health score and recovery trend analysis
- Pattern detection and recommendation insights
- Recommendation confidence scoring
- Tomorrow capacity projection

#### Explainability
- Inspect Decision panel
- Transparent recommendation reasoning
- Decision analysis and limiting factor detection
- Tradeoff analysis (recommended plan vs. attempting everything)
- System rationale and adaptive opportunity recommendations

#### UX
- Focus Mode
- Command palette
- Toast notifications
- Frontend performance audit and optimization

---

## Next

Slate v0.7 — Completion Tracking

---

## Roadmap

### v0.7 — Completion Tracking

* Planned vs executed comparison
* Completion status tracking
* Adherence metrics

### v0.8 — Cloud Sync

* User accounts
* Cross-device memory
* Execution log backups

### v0.9 — Domain Modules

* School
* Training
* Finance
* Career
* Recovery

### v1.0 — Agent Layer

* Execution Agent
* School Agent
* Training Agent
* Finance Agent
* Recovery Agent

---

## Why I Built Slate

Working in healthcare and studying health informatics exposed me to a recurring problem: most productivity systems assume capacity is constant.

In reality, workload, cognitive fatigue, recovery, and competing demands fluctuate every day.

Slate was built as an adaptive execution system that treats energy and constraints as first-class inputs and recommends the minimum effective plan for the current state instead of encouraging maximum output.

---

Built by Andrew Balacy
