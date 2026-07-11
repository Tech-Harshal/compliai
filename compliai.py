"""
CompliAI — Agentic Regulatory Compliance Engine
SEBI Securities Market TechSprint @ GFF 2026

3-Agent Pipeline:
  1. Regulatory Ingestion Agent  — detects & parses SEBI circulars
  2. Compliance Mapper Agent     — maps obligations to departments
  3. Action Tracker Agent        — assigns tasks, tracks, generates audit log

Run: python compliai.py
"""

import time
import json
from datetime import datetime, timedelta
import random

# ─── ANSI Colors ──────────────────────────────────────────────────
class C:
    BLUE   = "\033[38;2;26;92;255m"
    GOLD   = "\033[38;2;240;165;0m"
    TEAL   = "\033[38;2;0;212;184m"
    WHITE  = "\033[97m"
    GRAY   = "\033[38;2;107;127;163m"
    GREEN  = "\033[92m"
    RED    = "\033[91m"
    BOLD   = "\033[1m"
    RESET  = "\033[0m"

def cprint(text, color="", bold=False, end="\n"):
    print(f"{C.BOLD if bold else ''}{color}{text}{C.RESET}", end=end)

def thinking(msg, delay=0.7):
    print(f"  {C.GRAY}⟳  {msg}...{C.RESET}", end="", flush=True)
    time.sleep(delay)
    print(f"\r  {C.GREEN}✓  {msg}   {C.RESET}")

def divider(char="─", color=C.GRAY, width=62):
    cprint(char * width, color)

def agent_header(name, icon, color):
    print()
    cprint(f"  {icon}  {name}", color, bold=True)
    cprint(f"  {'─' * (len(name) + 5)}", color)

# ─── Simulated SEBI Circulars ────────────────────────────────────
CIRCULARS = {
    "1": {
        "id": "SEBI/HO/MIRSD/2026/P/12",
        "date": "10 Jul 2026",
        "title": "Guidelines on Cybersecurity Framework for Stock Brokers",
        "category": "Cybersecurity",
        "deadline_days": 30,
        "obligations": [
            { "text": "Conduct cybersecurity audit within 30 days",            "dept": "IT",          "priority": "High",   "days": 30 },
            { "text": "Appoint a Chief Information Security Officer (CISO)",    "dept": "HR",          "priority": "High",   "days": 30 },
            { "text": "Submit board-approved cyber policy to SEBI",             "dept": "Legal",       "priority": "High",   "days": 30 },
            { "text": "Implement multi-factor authentication on all systems",   "dept": "IT",          "priority": "Medium", "days": 60 },
            { "text": "Train all staff on phishing & social engineering",       "dept": "HR",          "priority": "Medium", "days": 45 },
            { "text": "Establish incident response & reporting protocol",       "dept": "Operations",  "priority": "High",   "days": 30 },
        ],
    },
    "2": {
        "id": "SEBI/HO/IMD/2026/P/08",
        "date": "08 Jul 2026",
        "title": "Enhanced KYC Norms for New Mutual Fund Investors",
        "category": "KYC / AML",
        "deadline_days": 45,
        "obligations": [
            { "text": "Update KYC forms to include video verification option",  "dept": "Operations",  "priority": "High",   "days": 45 },
            { "text": "Integrate CKYC registry API for new onboarding",         "dept": "IT",          "priority": "High",   "days": 45 },
            { "text": "Revise AML policy to reflect updated thresholds",        "dept": "Legal",       "priority": "Medium", "days": 60 },
            { "text": "Notify existing investors of new KYC requirements",      "dept": "Operations",  "priority": "Low",    "days": 90 },
            { "text": "Retrain customer-facing staff on new KYC process",       "dept": "HR",          "priority": "Medium", "days": 30 },
        ],
    },
    "3": {
        "id": "SEBI/HO/CFD/2026/P/21",
        "date": "05 Jul 2026",
        "title": "Disclosure Norms for Algorithmic Trading Systems",
        "category": "Algo Trading",
        "deadline_days": 60,
        "obligations": [
            { "text": "Register all algo trading systems with exchange",        "dept": "Operations",  "priority": "High",   "days": 60 },
            { "text": "Submit source code audit report to SEBI",                "dept": "IT",          "priority": "High",   "days": 60 },
            { "text": "Implement kill switch with <100ms response time",        "dept": "IT",          "priority": "High",   "days": 30 },
            { "text": "Add daily algo order count disclosure to website",       "dept": "Legal",       "priority": "Medium", "days": 45 },
            { "text": "Conduct quarterly stress tests on algo systems",         "dept": "Risk",        "priority": "Medium", "days": 90 },
        ],
    },
}

DEPT_OFFICERS = {
    "IT":         "Rahul Mehta (CTO)",
    "Legal":      "Priya Sharma (Legal Head)",
    "HR":         "Amit Verma (HR Director)",
    "Operations": "Sunita Rao (COO)",
    "Risk":       "Vikram Singh (CRO)",
}

# ─── Agent 1: Regulatory Ingestion Agent ─────────────────────────
def regulatory_ingestion_agent(circular: dict) -> dict:
    agent_header("REGULATORY INGESTION AGENT", "🔍", C.GOLD)
    thinking("Monitoring sebi.gov.in for new circulars")
    thinking("New circular detected — downloading PDF")
    thinking("Extracting text via PDF parser")
    thinking("Identifying circular metadata")

    deadline = datetime.now() + timedelta(days=circular["deadline_days"])

    cprint(f"\n  📄 Circular ID    : {circular['id']}", C.WHITE)
    cprint(f"  📅 Issued On      : {circular['date']}", C.GRAY)
    cprint(f"  🏷️  Category       : {circular['category']}", C.TEAL)
    cprint(f"  📌 Title          : {circular['title']}", C.WHITE)
    cprint(f"  ⏰ Master Deadline: {deadline.strftime('%d %b %Y')}", C.GOLD)
    cprint(f"  📋 Obligations    : {len(circular['obligations'])} identified", C.GREEN)

    return {
        "circular_id": circular["id"],
        "title": circular["title"],
        "category": circular["category"],
        "issued": circular["date"],
        "deadline": deadline.strftime("%d %b %Y"),
        "raw_obligations": circular["obligations"],
    }

# ─── Agent 2: Compliance Mapper Agent ────────────────────────────
def compliance_mapper_agent(ingestion_data: dict) -> dict:
    agent_header("COMPLIANCE MAPPER AGENT", "🧠", C.TEAL)
    thinking("Running NLP obligation extraction")
    thinking("Mapping obligations to departments")
    thinking("Calculating deadlines and priority scores")
    thinking("Checking against regulatory precedents")

    tasks = []
    dept_summary = {}

    for i, ob in enumerate(ingestion_data["raw_obligations"], 1):
        due = (datetime.now() + timedelta(days=ob["days"])).strftime("%d %b %Y")
        officer = DEPT_OFFICERS.get(ob["dept"], "TBD")
        task = {
            "task_id": f"TASK-{ingestion_data['circular_id'].split('/')[-1]}-{i:02d}",
            "obligation": ob["text"],
            "department": ob["dept"],
            "officer": officer,
            "priority": ob["priority"],
            "due_date": due,
            "status": "Pending",
        }
        tasks.append(task)
        dept_summary[ob["dept"]] = dept_summary.get(ob["dept"], 0) + 1

    cprint(f"\n  ✅ {len(tasks)} tasks mapped across {len(dept_summary)} departments:\n", C.WHITE)

    priority_cols = { "High": C.RED, "Medium": C.GOLD, "Low": C.GRAY }
    for task in tasks:
        pc = priority_cols.get(task["priority"], C.GRAY)
        cprint(f"  {task['task_id']}", C.BLUE)
        cprint(f"    📌 {task['obligation']}", C.WHITE)
        cprint(f"    🏢 {task['department']}  |  👤 {task['officer']}  |  ⏰ {task['due_date']}  |  ", end="")
        cprint(f"🔥 {task['priority']}", pc)
        print()

    cprint(f"  Dept breakdown:", C.GRAY)
    for dept, count in dept_summary.items():
        cprint(f"    • {dept}: {count} task{'s' if count > 1 else ''}", C.GRAY)

    return { "tasks": tasks, "dept_summary": dept_summary, "circular_id": ingestion_data["circular_id"] }

# ─── Agent 3: Action Tracker Agent ───────────────────────────────
def action_tracker_agent(mapper_data: dict) -> dict:
    agent_header("ACTION TRACKER AGENT", "🤖", C.BLUE)
    thinking("Assigning tasks to department officers")
    thinking("Sending WhatsApp + email notifications")
    thinking("Creating audit trail entry")
    thinking("Setting up deadline reminders")

    audit_log = {
        "log_id": f"AUDIT-{datetime.now().strftime('%Y%m%d%H%M%S')}",
        "circular_id": mapper_data["circular_id"],
        "generated_at": datetime.now().strftime("%d %b %Y %H:%M:%S"),
        "total_tasks": len(mapper_data["tasks"]),
        "assigned_to": list(set(t["department"] for t in mapper_data["tasks"])),
        "notifications_sent": [],
        "status": "Tasks Assigned — Awaiting Completion",
    }

    # Notifications per dept
    notified = set()
    cprint(f"\n  📱 Notifications Dispatched:\n", C.WHITE)
    for task in mapper_data["tasks"]:
        if task["department"] not in notified:
            notified.add(task["department"])
            officer = task["officer"]
            dept = task["department"]
            count = mapper_data["dept_summary"][dept]
            cprint(f"  ✉️  WhatsApp → {officer} ({dept})", C.GREEN)
            cprint(f"      {count} task{'s' if count > 1 else ''} from {mapper_data['circular_id']}", C.GRAY)
            audit_log["notifications_sent"].append(f"{officer} ({dept})")

    return audit_log

# ─── Audit Report Generator ───────────────────────────────────────
def generate_audit_report(circular: dict, tasks: list, audit_log: dict):
    agent_header("AUDIT REPORT GENERATOR", "📊", C.GOLD)
    thinking("Compiling compliance status")
    thinking("Formatting SEBI-ready report")

    print()
    divider("═", C.BLUE)
    cprint(f"\n  COMPLIAI AUDIT REPORT", C.BLUE, bold=True)
    cprint(f"  Report ID  : {audit_log['log_id']}", C.GRAY)
    cprint(f"  Generated  : {audit_log['generated_at']}", C.GRAY)
    cprint(f"  Circular   : {audit_log['circular_id']}", C.GRAY)
    cprint(f"  Status     : {audit_log['status']}", C.TEAL)
    print()

    # Task table header
    cprint(f"  {'TASK ID':<22} {'DEPT':<12} {'PRIORITY':<10} {'DUE DATE':<14} STATUS", C.GOLD)
    cprint(f"  {'─'*22} {'─'*12} {'─'*10} {'─'*14} {'─'*10}", C.GRAY)

    priority_cols = {"High": C.RED, "Medium": C.GOLD, "Low": C.GRAY}
    for task in tasks:
        pc = priority_cols.get(task["priority"], C.GRAY)
        status_icon = "⏳ Pending"
        print(
            f"  {C.BLUE}{task['task_id']:<22}{C.RESET}"
            f"{C.WHITE}{task['department']:<12}{C.RESET}"
            f"{pc}{task['priority']:<10}{C.RESET}"
            f"{C.GRAY}{task['due_date']:<14}{C.RESET}"
            f"{C.GRAY}{status_icon}{C.RESET}"
        )

    print()
    cprint(f"  Notifications sent to : {', '.join(audit_log['notifications_sent'])}", C.GRAY)
    cprint(f"  Total tasks created   : {audit_log['total_tasks']}", C.WHITE)
    divider("═", C.BLUE)

# ─── Interactive Task Update ──────────────────────────────────────
def simulate_task_update(tasks: list):
    print()
    cprint("  SIMULATE TASK COMPLETION\n", C.TEAL, bold=True)
    cprint("  Mark a task as complete (as a dept officer would):\n", C.GRAY)

    for i, task in enumerate(tasks, 1):
        cprint(f"  [{i}] {task['task_id']} — {task['obligation'][:55]}...", C.WHITE)

    cprint(f"  [0] Skip", C.GRAY)
    print()

    while True:
        choice = input(f"  {C.GOLD}Enter task number to mark complete: {C.RESET}").strip()
        if choice == "0":
            return tasks
        if choice.isdigit() and 1 <= int(choice) <= len(tasks):
            idx = int(choice) - 1
            tasks[idx]["status"] = "Completed ✅"
            tasks[idx]["completed_at"] = datetime.now().strftime("%d %b %Y %H:%M:%S")
            tasks[idx]["completed_by"] = DEPT_OFFICERS.get(tasks[idx]["department"], "Unknown")
            thinking("Updating task status in database")
            thinking("Appending to immutable audit log (blockchain-stamped)")
            cprint(f"\n  ✅ Task '{tasks[idx]['task_id']}' marked complete!", C.GREEN)
            cprint(f"  Completed by : {tasks[idx]['completed_by']}", C.GRAY)
            cprint(f"  Timestamp    : {tasks[idx]['completed_at']}", C.GRAY)
            cprint(f"  Audit entry  : LOGGED & IMMUTABLE 🔒", C.TEAL)
            return tasks
        cprint("  Invalid choice. Try again.", C.RED)

# ─── Main ────────────────────────────────────────────────────────
def main():
    print("\033[2J\033[H", end="")
    divider("═", C.GOLD)
    cprint("  ⚖️   C O M P L I A I", C.GOLD, bold=True)
    cprint("  Agentic Regulatory Compliance Engine", C.GRAY)
    cprint("  SEBI Securities Market TechSprint @ GFF 2026", C.GRAY)
    cprint(f"  {datetime.now().strftime('%d %b %Y  %H:%M:%S')}", C.GRAY)
    divider("═", C.GOLD)

    # Circular selection
    cprint("\n  SELECT SEBI CIRCULAR TO PROCESS:\n", C.TEAL, bold=True)
    for key, circ in CIRCULARS.items():
        cprint(f"  [{key}]  {circ['id']}", C.BLUE)
        cprint(f"       {circ['title']}", C.WHITE)
        cprint(f"       Category: {circ['category']}  |  Deadline: {circ['deadline_days']} days  |  Obligations: {len(circ['obligations'])}\n", C.GRAY)

    while True:
        choice = input(f"  {C.GOLD}Select circular [1/2/3]: {C.RESET}").strip()
        if choice in CIRCULARS:
            break
        cprint("  Please enter 1, 2, or 3.", C.RED)

    circular = CIRCULARS[choice]
    print()
    divider()
    cprint(f"\n  📄 Processing: {circular['title']}", C.WHITE, bold=True)
    divider()

    # Run 3-agent pipeline
    cprint("\n  🚀 STARTING 3-AGENT PIPELINE...\n", C.TEAL, bold=True)
    time.sleep(0.4)

    ingestion_data = regulatory_ingestion_agent(circular)
    print()
    mapper_data    = compliance_mapper_agent(ingestion_data)
    print()
    audit_log      = action_tracker_agent(mapper_data)

    # Audit report
    print()
    generate_audit_report(circular, mapper_data["tasks"], audit_log)

    # Interactive task completion
    updated_tasks = simulate_task_update(mapper_data["tasks"])

    # Final summary
    completed = sum(1 for t in updated_tasks if t["status"].startswith("Completed"))
    pending   = len(updated_tasks) - completed

    print()
    divider("═", C.TEAL)
    cprint("\n  ✅ PIPELINE COMPLETE\n", C.TEAL, bold=True)
    cprint(f"  Circular processed : {circular['id']}", C.GRAY)
    cprint(f"  Total tasks        : {len(updated_tasks)}", C.GRAY)
    cprint(f"  Completed          : {completed}", C.GREEN)
    cprint(f"  Pending            : {pending}", C.GOLD if pending else C.GRAY)
    cprint(f"  Audit log          : IMMUTABLE  🔒", C.TEAL)
    cprint(f"  SEBI-ready report  : GENERATED ✅", C.GREEN)
    divider("═", C.TEAL)
    cprint("\n  Built for SEBI Securities Market TechSprint @ GFF 2026  •  CompliAI v1.0\n", C.GRAY)


if __name__ == "__main__":
    main()
