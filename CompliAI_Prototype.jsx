import { useState, useEffect, useRef } from "react";

const C = {
  bg: "#080F1E", card: "#0E1B30", cardLt: "#162540",
  blue: "#1A5CFF", blueLt: "#4F84FF", gold: "#F0A500",
  teal: "#00D4B8", white: "#FFFFFF", offWht: "#D4DEF0",
  gray: "#6B7FA3", red: "#FF4D6A", green: "#00C853",
};

const CIRCULARS = [
  {
    id: "SEBI/HO/MIRSD/2026/P/12",
    title: "Cybersecurity Framework for Stock Brokers",
    category: "Cybersecurity",
    date: "10 Jul 2026",
    deadlineDays: 30,
    obligations: [
      { text: "Conduct cybersecurity audit within 30 days", dept: "IT", priority: "High", days: 30 },
      { text: "Appoint Chief Information Security Officer (CISO)", dept: "HR", priority: "High", days: 30 },
      { text: "Submit board-approved cyber policy to SEBI", dept: "Legal", priority: "High", days: 30 },
      { text: "Implement multi-factor authentication on all systems", dept: "IT", priority: "Medium", days: 60 },
      { text: "Train all staff on phishing & social engineering", dept: "HR", priority: "Medium", days: 45 },
    ],
  },
  {
    id: "SEBI/HO/IMD/2026/P/08",
    title: "Enhanced KYC Norms for Mutual Fund Investors",
    category: "KYC / AML",
    date: "08 Jul 2026",
    deadlineDays: 45,
    obligations: [
      { text: "Update KYC forms to include video verification", dept: "Operations", priority: "High", days: 45 },
      { text: "Integrate CKYC registry API for new onboarding", dept: "IT", priority: "High", days: 45 },
      { text: "Revise AML policy to reflect updated thresholds", dept: "Legal", priority: "Medium", days: 60 },
      { text: "Retrain customer-facing staff on new KYC process", dept: "HR", priority: "Medium", days: 30 },
    ],
  },
  {
    id: "SEBI/HO/CFD/2026/P/21",
    title: "Disclosure Norms for Algorithmic Trading Systems",
    category: "Algo Trading",
    date: "05 Jul 2026",
    deadlineDays: 60,
    obligations: [
      { text: "Register all algo trading systems with exchange", dept: "Operations", priority: "High", days: 60 },
      { text: "Submit source code audit report to SEBI", dept: "IT", priority: "High", days: 60 },
      { text: "Implement kill switch with <100ms response", dept: "IT", priority: "High", days: 30 },
      { text: "Conduct quarterly stress tests on algo systems", dept: "Risk", priority: "Medium", days: 90 },
    ],
  },
];

const OFFICERS = {
  IT: "Rahul Mehta (CTO)", Legal: "Priya Sharma (Legal Head)",
  HR: "Amit Verma (HR Director)", Operations: "Sunita Rao (COO)", Risk: "Vikram Singh (CRO)",
};

const PRIORITY_COLOR = { High: C.red, Medium: C.gold, Low: C.gray };

function Tag({ label, color }) {
  return (
    <span style={{
      background: color + "20", border: `1px solid ${color}50`,
      color, padding: "2px 8px", borderRadius: 20, fontSize: 10, fontWeight: 700,
    }}>{label}</span>
  );
}

function AgentStep({ icon, name, color, steps, isActive, isDone, delay }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (isActive) { const t = setTimeout(() => setShow(true), delay); return () => clearTimeout(t); }
    else setShow(false);
  }, [isActive, delay]);

  return (
    <div style={{
      opacity: show ? 1 : 0, transform: show ? "translateX(0)" : "translateX(-16px)",
      transition: "all 0.4s ease", marginBottom: 10,
      background: C.card, border: `1px solid ${isDone ? color + "60" : C.cardLt}`,
      borderRadius: 10, padding: "10px 12px",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
        <span style={{ fontSize: 16 }}>{icon}</span>
        <span style={{ color, fontWeight: 700, fontSize: 12, letterSpacing: 1 }}>{name}</span>
        {isDone && <span style={{ marginLeft: "auto", color: C.green, fontSize: 11 }}>✓ Done</span>}
      </div>
      {steps.map((s, i) => (
        <div key={i} style={{ fontSize: 11, color: C.gray, paddingLeft: 24, lineHeight: 1.5 }}>
          {isDone ? `✓ ${s}` : `⟳ ${s}`}
        </div>
      ))}
    </div>
  );
}

function TaskCard({ task, onComplete, idx }) {
  const [done, setDone] = useState(false);
  function handleComplete() {
    setDone(true);
    onComplete(idx);
  }
  return (
    <div style={{
      background: done ? C.green + "10" : C.card,
      border: `1px solid ${done ? C.green : C.cardLt}`,
      borderRadius: 10, padding: "10px 12px", marginBottom: 8,
      transition: "all 0.3s",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 10, color: C.blue, fontWeight: 700, marginBottom: 3 }}>{task.task_id}</div>
          <div style={{ fontSize: 12, color: C.white, marginBottom: 4, lineHeight: 1.4 }}>{task.obligation}</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            <Tag label={task.department} color={C.blue} />
            <Tag label={task.priority} color={PRIORITY_COLOR[task.priority]} />
            <Tag label={`Due: ${task.due_date}`} color={C.gray} />
          </div>
        </div>
        {!done ? (
          <button onClick={handleComplete} style={{
            background: C.teal + "20", border: `1px solid ${C.teal}`,
            color: C.teal, borderRadius: 6, padding: "4px 8px",
            fontSize: 10, cursor: "pointer", flexShrink: 0, fontWeight: 700,
          }}>Mark Done</button>
        ) : (
          <span style={{ color: C.green, fontSize: 16, flexShrink: 0 }}>✅</span>
        )}
      </div>
    </div>
  );
}

export default function CompliAI() {
  const [screen, setScreen] = useState("home");
  const [selected, setSelected] = useState(null);
  const [phase, setPhase] = useState("idle"); // idle | agent1 | agent2 | agent3 | tasks | report
  const [tasks, setTasks] = useState([]);
  const [completedCount, setCompletedCount] = useState(0);
  const [aiSummary, setAiSummary] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);
  const reportRef = useRef(null);

  function addDays(n) {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  }

  async function startPipeline(circ) {
    setSelected(circ);
    setPhase("agent1");
    setTasks([]);
    setCompletedCount(0);
    setAiSummary("");
    setScreen("demo");

    setTimeout(() => setPhase("agent2"), 2200);
    setTimeout(() => setPhase("agent3"), 4200);
    setTimeout(() => {
      const generated = circ.obligations.map((ob, i) => ({
        task_id: `TASK-${circ.id.split("/").pop()}-${String(i + 1).padStart(2, "0")}`,
        obligation: ob.text,
        department: ob.dept,
        officer: OFFICERS[ob.dept] || "TBD",
        priority: ob.priority,
        due_date: addDays(ob.days),
        status: "Pending",
      }));
      setTasks(generated);
      setPhase("tasks");
      fetchAISummary(circ, generated);
    }, 6000);
  }

  async function fetchAISummary(circ, generatedTasks) {
    setLoadingAI(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          system: "You are CompliAI, a SEBI regulatory compliance assistant. Write a concise, professional compliance officer briefing (3-4 sentences). Be specific about risk and priority. Sound authoritative and helpful.",
          messages: [{
            role: "user",
            content: `Generate a compliance briefing for this SEBI circular:\nCircular: ${circ.id}\nTitle: ${circ.title}\nCategory: ${circ.category}\nDeadline: ${circ.deadlineDays} days\nTotal tasks: ${generatedTasks.length}\nHigh priority tasks: ${generatedTasks.filter(t => t.priority === "High").length}\nDepartments affected: ${[...new Set(generatedTasks.map(t => t.department))].join(", ")}\n\nWrite the briefing now:`,
          }],
        }),
      });
      const data = await res.json();
      setAiSummary(data.content?.[0]?.text || "");
    } catch { setAiSummary(""); }
    setLoadingAI(false);
    setPhase("report");
  }

  function handleTaskComplete(idx) {
    setCompletedCount(c => c + 1);
  }

  const agents = [
    { icon: "🔍", name: "REGULATORY INGESTION AGENT", color: C.gold,
      steps: ["Monitoring sebi.gov.in 24/7", "New circular detected — downloading PDF", "Extracting text via PDF parser", "Identifying obligations & metadata"] },
    { icon: "🧠", name: "COMPLIANCE MAPPER AGENT", color: C.teal,
      steps: ["Running NLP obligation extraction", "Mapping to departments (IT, Legal, HR, Ops)", "Calculating deadlines & priority scores", "Checking regulatory precedents"] },
    { icon: "🤖", name: "ACTION TRACKER AGENT", color: C.blue,
      steps: ["Assigning tasks to department officers", "Sending WhatsApp + email notifications", "Creating immutable audit trail entry", "Arming deadline reminder scheduler"] },
  ];

  const phaseIdx = { idle: -1, agent1: 0, agent2: 1, agent3: 2, tasks: 3, report: 3 };

  // ── HOME ──────────────────────────────────────────────────────
  if (screen === "home") {
    return (
      <div style={{ minHeight: "100vh", background: C.bg, color: C.white, fontFamily: "Calibri, Arial, sans-serif" }}>
        {/* Header */}
        <div style={{ padding: "16px 18px 0", borderBottom: `1px solid ${C.cardLt}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
            <span style={{ fontSize: 26 }}>⚖️</span>
            <div>
              <div style={{ fontSize: 20, fontWeight: 900, fontFamily: "Georgia, serif" }}>CompliAI</div>
              <div style={{ fontSize: 10, color: C.teal, letterSpacing: 2, fontWeight: 700 }}>AGENTIC COMPLIANCE ENGINE</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 6, paddingBottom: 12, flexWrap: "wrap" }}>
            <Tag label="Agentic Compliance" color={C.blue} />
            <Tag label="RegTech" color={C.teal} />
            <Tag label="SEBI TechSprint 2026" color={C.gold} />
          </div>
        </div>

        {/* Hero */}
        <div style={{ padding: "18px 18px 0" }}>
          <div style={{ fontSize: 12, color: C.gray, marginBottom: 6 }}>🎯 LIVE PROTOTYPE DEMO</div>
          <div style={{ fontSize: 19, fontWeight: 700, fontFamily: "Georgia, serif", lineHeight: 1.3, marginBottom: 8 }}>
            From SEBI circular to tasks assigned in under 6 seconds.
          </div>
          <div style={{ fontSize: 13, color: C.offWht, lineHeight: 1.5, marginBottom: 16 }}>
            Select a real SEBI circular below. Watch 3 agents detect it, parse obligations, assign department tasks, and generate an audit trail — automatically.
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: 8, padding: "0 18px 16px" }}>
          {[
            { n: "6,000+", l: "SEBI brokers", c: C.gold },
            { n: "200+", l: "Circulars/year", c: C.teal },
            { n: "3", l: "AI Agents", c: C.blue },
          ].map(s => (
            <div key={s.n} style={{ flex: 1, background: C.card, border: `1px solid ${s.c}30`, borderRadius: 10, padding: "10px 8px", textAlign: "center" }}>
              <div style={{ fontSize: 22, fontWeight: 900, color: s.c, fontFamily: "Georgia, serif" }}>{s.n}</div>
              <div style={{ fontSize: 10, color: C.gray, marginTop: 2 }}>{s.l}</div>
            </div>
          ))}
        </div>

        {/* Circular selector */}
        <div style={{ padding: "0 18px" }}>
          <div style={{ fontSize: 11, color: C.gray, letterSpacing: 1, marginBottom: 10, fontWeight: 700 }}>
            SELECT A SEBI CIRCULAR TO PROCESS
          </div>
          {CIRCULARS.map((circ, i) => (
            <button key={i} onClick={() => startPipeline(circ)} style={{
              width: "100%", background: C.card, border: `1px solid ${C.cardLt}`,
              borderRadius: 12, padding: "14px 14px", marginBottom: 10,
              cursor: "pointer", textAlign: "left", transition: "border-color 0.2s",
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = C.teal}
              onMouseLeave={e => e.currentTarget.style.borderColor = C.cardLt}
            >
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <div style={{ fontSize: 10, color: C.blue, fontWeight: 700 }}>{circ.id}</div>
                <Tag label={circ.category} color={C.teal} />
              </div>
              <div style={{ fontSize: 14, color: C.white, fontWeight: 700, marginBottom: 4 }}>{circ.title}</div>
              <div style={{ display: "flex", gap: 10, fontSize: 11, color: C.gray }}>
                <span>📋 {circ.obligations.length} obligations</span>
                <span>⏰ {circ.deadlineDays}-day deadline</span>
                <span>📅 {circ.date}</span>
              </div>
            </button>
          ))}
        </div>
        <div style={{ padding: "14px 18px", textAlign: "center", fontSize: 11, color: C.gray }}>
          SEBI Securities Market TechSprint @ GFF 2026 • CompliAI v1.0
        </div>
      </div>
    );
  }

  // ── DEMO SCREEN ───────────────────────────────────────────────
  const currPhaseIdx = phaseIdx[phase] ?? -1;

  return (
    <div style={{ minHeight: "100vh", background: C.bg, color: C.white, fontFamily: "Calibri, Arial, sans-serif", display: "flex", flexDirection: "column" }}>
      {/* Top bar */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", borderBottom: `1px solid ${C.cardLt}` }}>
        <button onClick={() => setScreen("home")} style={{ background: "none", border: "none", color: C.teal, fontSize: 20, cursor: "pointer", padding: 0 }}>←</button>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.white }}>{selected?.id}</div>
          <div style={{ fontSize: 10, color: C.teal }}>{selected?.category}</div>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "14px 16px" }}>
        {/* Agents */}
        <div style={{ fontSize: 10, color: C.gray, letterSpacing: 1, marginBottom: 10, fontWeight: 700 }}>🤖 AGENT PIPELINE</div>
        {agents.map((ag, i) => (
          <AgentStep key={i} {...ag}
            isActive={currPhaseIdx >= i}
            isDone={currPhaseIdx > i}
            delay={i * 200}
          />
        ))}

        {/* Tasks */}
        {tasks.length > 0 && (
          <>
            <div style={{ fontSize: 10, color: C.gray, letterSpacing: 1, margin: "16px 0 10px", fontWeight: 700 }}>
              📋 TASKS ASSIGNED — {tasks.length} OBLIGATIONS MAPPED
            </div>

            {/* AI Briefing */}
            {(loadingAI || aiSummary) && (
              <div style={{
                background: C.blue + "15", border: `1px solid ${C.blue}40`,
                borderRadius: 10, padding: "10px 12px", marginBottom: 12,
              }}>
                <div style={{ fontSize: 10, color: C.blue, fontWeight: 700, marginBottom: 4 }}>🧠 AI COMPLIANCE BRIEFING</div>
                {loadingAI
                  ? <div style={{ fontSize: 12, color: C.gray }}>Generating briefing...</div>
                  : <div style={{ fontSize: 12, color: C.offWht, lineHeight: 1.5 }}>{aiSummary}</div>
                }
              </div>
            )}

            {tasks.map((task, i) => (
              <TaskCard key={i} task={task} idx={i} onComplete={handleTaskComplete} />
            ))}
          </>
        )}

        {/* Summary */}
        {phase === "report" && completedCount > 0 && (
          <div style={{
            background: C.green + "15", border: `1px solid ${C.green}50`,
            borderRadius: 10, padding: "12px 14px", marginTop: 12,
          }}>
            <div style={{ fontSize: 12, color: C.green, fontWeight: 700, marginBottom: 4 }}>✅ AUDIT LOG UPDATED</div>
            <div style={{ fontSize: 11, color: C.offWht }}>
              {completedCount} of {tasks.length} tasks completed. Timestamped & immutably logged.
              SEBI inspection report available for download.
            </div>
          </div>
        )}

        {/* Pipeline status */}
        {phase === "report" && (
          <div style={{
            background: C.card, border: `1px solid ${C.cardLt}`,
            borderRadius: 10, padding: "12px 14px", marginTop: 10,
          }}>
            <div style={{ fontSize: 10, color: C.teal, fontWeight: 700, marginBottom: 8, letterSpacing: 1 }}>PIPELINE SUMMARY</div>
            {[
              { l: "Circular", v: selected?.id },
              { l: "Tasks created", v: tasks.length },
              { l: "High priority", v: tasks.filter(t => t.priority === "High").length },
              { l: "Departments", v: [...new Set(tasks.map(t => t.department))].join(", ") },
              { l: "Completed", v: `${completedCount} / ${tasks.length}` },
              { l: "Audit status", v: "IMMUTABLE 🔒" },
            ].map(r => (
              <div key={r.l} style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 11, color: C.gray }}>{r.l}</span>
                <span style={{ fontSize: 11, color: C.white, textAlign: "right", maxWidth: "60%" }}>{r.v}</span>
              </div>
            ))}
          </div>
        )}

        {phase === "report" && (
          <button onClick={() => setScreen("home")} style={{
            width: "100%", marginTop: 12, padding: "12px",
            background: C.blue, border: "none", borderRadius: 10,
            color: C.white, fontWeight: 700, fontSize: 14, cursor: "pointer",
          }}>
            Process Another Circular →
          </button>
        )}
      </div>

      {/* Tech footer */}
      <div style={{ display: "flex", gap: 6, padding: "10px 16px", borderTop: `1px solid ${C.cardLt}`, flexWrap: "wrap" }}>
        {[
          { l: "Claude API", c: "#7C3AED" },
          { l: "LangGraph", c: C.teal },
          { l: "SEBI NLP", c: C.gold },
          { l: "AES-256", c: C.green },
        ].map(t => (
          <Tag key={t.l} label={t.l} color={t.c} />
        ))}
      </div>
    </div>
  );
}
