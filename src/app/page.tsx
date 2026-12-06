"use client";

import { FormEvent, useState } from "react";

type Task = { id: number; title: string; done: boolean; tag: string };

const starterTasks: Task[] = [
  { id: 1, title: "Write a one-page project brief", done: true, tag: "Planning" },
  { id: 2, title: "Sketch the first workspace screen", done: false, tag: "Design" },
  { id: 3, title: "Choose the first database tables", done: false, tag: "Build" },
  { id: 4, title: "Create a project and add a task", done: false, tag: "Build" },
];

export default function Home() {
  const [tasks, setTasks] = useState(starterTasks);
  const [draft, setDraft] = useState("");
  const [showDone, setShowDone] = useState(false);
  const completed = tasks.filter((task) => task.done).length;
  const visibleTasks = tasks.filter((task) => task.done === showDone);

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = draft.trim();
    if (!title) return;
    setTasks((current) => [...current, { id: Date.now(), title, done: false, tag: "New" }]);
    setDraft("");
  }

  function toggleTask(id: number) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, done: !task.done } : task));
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#home" aria-label="Daymark home"><span className="brand-mark">d</span><span>daymark</span></a>
        <div className="workspace-switcher"><span className="workspace-avatar">P</span><span className="workspace-name">Personal workspace<small>Free plan</small></span><span className="chevron">⌄</span></div>
        <div className="nav-label">WORKSPACE</div>
        <nav className="main-nav" aria-label="Main navigation">
          <a className="nav-item" href="#inbox"><span className="nav-icon">▤</span> Inbox <span className="nav-count">2</span></a>
          <a className="nav-item active" href="#projects"><span className="nav-icon">▦</span> Projects</a>
          <a className="nav-item" href="#today"><span className="nav-icon">◷</span> My tasks</a>
        </nav>
        <div className="project-heading"><span className="nav-label">YOUR PROJECTS</span><button className="icon-button small" aria-label="Add project">＋</button></div>
        <a className="project-link selected" href="#launch"><span className="project-dot purple" /> Workspace starter</a>
        <a className="project-link" href="#ideas"><span className="project-dot orange" /> Ideas</a>
        <button className="add-project">＋ <span>Add a project</span></button>
        <div className="sidebar-bottom"><div className="avatar-stack"><span>JD</span></div><div className="profile-name">Jamie Doe<small>Personal account</small></div><button className="icon-button" aria-label="Account menu">···</button></div>
      </aside>

      <section className="content-area">
        <header className="topbar"><div className="breadcrumbs"><span>Projects</span><span className="crumb-slash">/</span><strong>Workspace starter</strong></div><div className="top-actions"><button className="help-button">? <span>Help</span></button><span className="top-avatar">JD</span></div></header>
        <div className="page-content">
          <div className="project-kicker"><span className="project-dot purple" /> PERSONAL PROJECT</div>
          <div className="title-row"><div><h1>Workspace starter</h1><p className="subtitle">A small first step toward your collaborative AI workspace.</p></div><button className="share-button"><span>↗</span> Share</button></div>
          <div className="project-meta"><span className="meta-chip"><span className="meta-icon">◷</span> Updated just now</span><span className="meta-divider" /><span className="meta-chip"><span className="tiny-avatars"><i>JD</i><i>＋</i></span> Just you</span></div>

          <section className="welcome-card"><div className="welcome-icon">✳</div><div className="welcome-copy"><div className="eyebrow">YOUR FIRST MILESTONE</div><h2>Start with the essentials</h2><p>Build a task list that works. Later, you can teach it to talk to AI.</p></div><div className="progress-wrap"><div className="progress-caption"><span>Getting started</span><strong>{completed} of {tasks.length}</strong></div><div className="progress-track"><span style={{ width: `${tasks.length ? completed / tasks.length * 100 : 0}%` }} /></div></div></section>

          <section className="task-section">
            <div className="section-top"><div><h2>Tasks</h2><p>Keep the first version small and build one piece at a time.</p></div><button className="view-button"><span>☷</span> List view <span className="chevron">⌄</span></button></div>
            <div className="task-toolbar"><div className="task-tabs"><button className={!showDone ? "tab active-tab" : "tab"} onClick={() => setShowDone(false)}>To do <span>{tasks.filter((task) => !task.done).length}</span></button><button className={showDone ? "tab active-tab" : "tab"} onClick={() => setShowDone(true)}>Completed <span>{completed}</span></button></div><button className="filter-button">☷ <span>Filter</span></button></div>
            <div className="task-list">
              {visibleTasks.map((task) => <div className="task-row" key={task.id}><button className={`check-button ${task.done ? "checked" : ""}`} onClick={() => toggleTask(task.id)} aria-label={task.done ? "Mark task incomplete" : "Mark task complete"}>{task.done ? "✓" : ""}</button><span className={`task-title ${task.done ? "task-done" : ""}`}>{task.title}</span><span className={`tag tag-${task.tag.toLowerCase()}`}>{task.tag}</span><button className="row-menu" aria-label={`More options for ${task.title}`}>···</button></div>)}
              {visibleTasks.length === 0 && <div className="empty-state">Nothing here yet. Add a task to get moving.</div>}
            </div>
            {!showDone && <form className="add-task-form" onSubmit={addTask}><span className="add-plus">＋</span><input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Add a task..." aria-label="New task title"/><button type="submit" disabled={!draft.trim()}>Add task</button></form>}
            <div className="learning-note"><span className="bulb">✦</span><span><strong>Learning as you build:</strong> These tasks are temporary for now. Next, we’ll save them in a database so they’re still here after a refresh.</span></div>
          </section>
          <footer className="page-footer"><span>DAYMARK <i>•</i> LEARN BY BUILDING</span><span>Step 1 of your AI workspace</span></footer>
        </div>
      </section>
    </main>
  );
}
