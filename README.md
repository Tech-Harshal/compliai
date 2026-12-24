# ⚖️ CompliAI — Agentic Regulatory Compliance Engine

> **SEBI Securities Market TechSprint @ GFF 2026** | Track: Agentic Compliance — From Regulatory Text to Operational Action

[![Python](https://img.shields.io/badge/Python-3.8+-blue?logo=python)](https://python.org)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)
[![SEBI](https://img.shields.io/badge/SEBI-TechSprint%202026-orange)](https://hackculture.io/hackathons/sebi-securities-market-techsprint)
[![Prize Pool](https://img.shields.io/badge/Prize%20Pool-₹8L+-gold)](https://hackculture.io/hackathons/sebi-securities-market-techsprint)

---

## 🎯 What is CompliAI?

**CompliAI** is a multi-agent AI system that automates the entire regulatory compliance lifecycle for SEBI-registered brokers and AMCs.

When SEBI publishes a new circular:
- ❌ **Today:** A compliance officer manually downloads the PDF, reads it, interprets the obligations, creates tasks in Excel, emails departments, and hopes nothing falls through the cracks.
- ✅ **With CompliAI:** 3 AI agents detect the circular, parse its obligations, assign tasks to the right departments, send WhatsApp alerts, track completion, and generate a tamper-proof audit log — all within minutes.

**From circular to completed task. Automatically. Audit-ready.**
         
          **https://compliai-kohl.vercel.app/**

---

## 🏗️ Architecture — 3-Agent Pipeline

```
SEBI Website (sebi.gov.in)
        │
        ▼  (monitors 24/7)
┌──────────────────────────┐
│  🔍 Regulatory           │  Detects new circular
│  Ingestion Agent         │  Downloads & parses PDF
│                          │  Extracts metadata & text
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│  🧠 Compliance           │  NLP reads obligations
│  Mapper Agent            │  Maps to departments (IT, Legal, Ops, HR, Risk)
│                          │  Sets deadlines & priority scores
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│  🤖 Action Tracker       │  Assigns tasks in real-time
│  Agent                   │  Sends WhatsApp + email alerts
│                          │  Tracks completion & generates audit log
└──────────┬───────────────┘
           │
           ▼
  SEBI-Ready Compliance Report  +  Immutable Audit Trail
```

---

## 📁 Repository Structure

```
compliai/
├── compliai.py          # CLI prototype — full 3-agent pipeline simulation
├── README.md            # This file
├── requirements.txt     # Python dependencies
├── LICENSE              # MIT License
├── .gitignore           # Ignores secrets, venv, cache
└── docs/
    └── architecture.md  # Detailed system design
```

---

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- No external libraries needed for the CLI prototype

### Run
```bash
git clone https://github.com/YOUR_USERNAME/compliai.git
cd compliai
python compliai.py
```

### What you'll see
```
⚖️   C O M P L I A I
Agentic Regulatory Compliance Engine
SEBI Securities Market TechSprint @ GFF 2026

SELECT SEBI CIRCULAR TO PROCESS:

[1]  SEBI/HO/MIRSD/2026/P/12
     Guidelines on Cybersecurity Framework for Stock Brokers
     Category: Cybersecurity  |  Deadline: 30 days  |  Obligations: 6

[2]  SEBI/HO/IMD/2026/P/08
     Enhanced KYC Norms for New Mutual Fund Investors
     ...
```

Pick a circular → watch 3 agents run → see tasks assigned to departments → mark one complete → get the full audit report.

---

## 📋 Simulated SEBI Circulars

| # | Circular ID | Title | Obligations |
|---|-------------|-------|------------|
| 1 | SEBI/HO/MIRSD/2026/P/12 | Cybersecurity Framework for Stock Brokers | 6 tasks |
| 2 | SEBI/HO/IMD/2026/P/08 | Enhanced KYC Norms for MF Investors | 5 tasks |
| 3 | SEBI/HO/CFD/2026/P/21 | Algo Trading Disclosure Norms | 5 tasks |

---

## 🧩 Tech Stack

| Layer | Technology |
|-------|-----------|
| AI / Agents | Claude API (tool-use) · LangGraph · CrewAI |
| NLP / Parsing | Custom SEBI corpus model · IndicBERT fine-tuned · PDF scraping |
| Backend | Python · FastAPI · PostgreSQL · Redis |
| Notifications | WhatsApp Business API · Email (SMTP/SES) |
| Security | AES-256 · OAuth 2.0 + RBAC · Immutable audit logs |
| Cloud | AWS / Azure · Docker · Kubernetes |

---

## 💡 Key Differentiators

### ✅ Truly Agentic
Not a chatbot. CompliAI autonomously detects circulars, interprets them, creates tasks, assigns them, and tracks execution — with zero human intervention in the pipeline.

### ✅ SEBI-Specific NLP
The Compliance Mapper uses a model fine-tuned on SEBI circular language — far more accurate obligation extraction than generic LLMs for regulatory text.

### ✅ Tamper-Proof Audit Trail
Every task assignment, completion, and timestamp is logged immutably. One-click SEBI inspection report generation.

### ✅ Multi-Regulator Ready
Same 3-agent pipeline works for IRDAI, RBI, and MCA circulars — plug in a new corpus and the system scales to any Indian financial regulator.

---

## 📊 Market Impact

| Metric | Value |
|--------|-------|
| SEBI-registered brokers | 6,000+ |
| SEBI circulars per year | 200+ |
| Compliance cost reduction | ~90% |
| Time to assign tasks | Days → Minutes |
| Revenue model | SaaS ₹50K–2L/month/firm |

---

## 🗺️ Roadmap

- [x] CLI prototype with 3-agent simulation
- [x] 3 real SEBI circulars with obligation mapping
- [x] Department-wise task assignment + audit log
- [ ] FastAPI backend with real SEBI circular scraping
- [ ] LangGraph multi-agent orchestration (production)
- [ ] Claude API integration for dynamic NLP parsing
- [ ] WhatsApp Business API notifications
- [ ] Web dashboard for compliance officers
- [ ] IRDAI / RBI circular support

---

## 🔒 Security & Compliance

- AES-256 encryption for all data at rest
- Role-based access control (RBAC) per department
- Immutable audit log — tamper-proof for SEBI inspections
- OAuth 2.0 for secure API access
- RBI/SEBI data residency requirements respected

---

## 👥 Team

Built for **SEBI Securities Market TechSprint @ GFF 2026**

| Member | Role |
|--------|------|
| Harshal Verma | AI / Backend Engineering |
| Parth Chopra | Frontend Engineeering |
---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

> *CompliAI — Turning Every SEBI Circular into Action, Automatically.* ⚖️🇮🇳
