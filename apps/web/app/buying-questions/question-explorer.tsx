"use client";

import { useEffect, useState } from "react";
import type { Source, Topic } from "./questions";
import styles from "./questions.module.css";

const quickLinks = [
  { id: "seamless-with-cotton-gusset", label: "Seamless & cotton gussets" },
  { id: "bikini-vs-brazilian", label: "Bikini vs Brazilian" },
  { id: "boyshort-stretch-fit", label: "Boyshort stretch & fit" },
  { id: "style-color-fabric-moq", label: "Minimum order quantities" },
];

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function revealAnswer(id: string, resetFilters: () => void) {
  const answer = document.getElementById(id)?.closest("details");
  if (!answer) return 0;
  answer.open = true;
  if (answer.closest("[hidden]")) resetFilters();
  return requestAnimationFrame(() => answer.scrollIntoView({ block: "start" }));
}

export default function QuestionExplorer({ topics, buyers, sources }: {
  topics: Topic[];
  buyers: Record<string, string>;
  sources: Record<string, Source>;
}) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("");
  const [buyer, setBuyer] = useState("");
  const normalizedQuery = normalize(query);
  const terms = normalizedQuery.split(" ").filter(Boolean).map((term) => {
    if (term === "moq") return "minimum";
    return term.length > 4 && term.endsWith("s") && !term.endsWith("ss") ? term.slice(0, -1) : term;
  });
  const exactQuestion = topics.flatMap((group) => group.questions).find((item) =>
    [item.question, ...(item.aliases ?? [])].some((value) => normalize(value) === normalizedQuery),
  );
  const shown = new Set(
    topics.flatMap((group) => group.questions.filter((item) => {
      if ((topic && group.id !== topic) || (buyer && item.buyer !== buyer)) return false;
      if (exactQuestion) return item.id === exactQuestion.id;
      const searchable = normalize([group.title, item.question, item.scene, ...(item.aliases ?? []), ...item.answer].join(" "));
      return terms.every((term) => searchable.includes(term));
    }).map((item) => item.id)),
  );

  function reset() {
    setQuery("");
    setTopic("");
    setBuyer("");
  }

  useEffect(() => {
    let frame = 0;
    function revealHash() {
      cancelAnimationFrame(frame);
      frame = revealAnswer(window.location.hash.slice(1), reset);
    }

    revealHash();
    window.addEventListener("hashchange", revealHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", revealHash);
    };
  }, []);

  return (
    <>
      <section className={styles.filters} aria-labelledby="find-question">
        <h2 id="find-question">Find a question</h2>
        <div className={styles.fields} role="search" aria-label="Underwear buying questions">
          <div>
            <label htmlFor="buying-question-query">Search questions</label>
            <input id="buying-question-query" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try cotton gusset or sample lead time" />
          </div>
          <div>
            <label htmlFor="buying-question-topic">Topic</label>
            <select id="buying-question-topic" value={topic} onChange={(event) => setTopic(event.target.value)}>
              <option value="">All topics</option>
              {topics.map((group) => <option key={group.id} value={group.id}>{group.title}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="buying-question-buyer">Buyer type</label>
            <select id="buying-question-buyer" value={buyer} onChange={(event) => setBuyer(event.target.value)}>
              <option value="">All buyer types</option>
              {Object.entries(buyers).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
            </select>
          </div>
        </div>
        <div className={styles.filterStatus}>
          <p role="status">{shown.size} {shown.size === 1 ? "answer" : "answers"}</p>
          {(query || topic || buyer) && <button type="button" onClick={reset}>Clear search and filters</button>}
        </div>
      </section>
      <nav className={styles.quickLinks} aria-label="Common buying questions">
        {quickLinks.map((link) => {
          const href = `#${link.id}`;
          return <a key={link.id} href={href} onClick={() => {
            if (window.location.hash === href) revealAnswer(link.id, reset);
          }}>{link.label}</a>;
        })}
      </nav>
      {shown.size === 0 && <p className={styles.empty}>No matching answers. Try a shorter search or select another topic or buyer type.</p>}
      {topics.map((group) => (
        <section className={styles.topic} key={group.id} aria-labelledby={group.id} hidden={!group.questions.some((item) => shown.has(item.id))}>
          <h2 id={group.id}>{group.title}</h2>
          {group.questions.map((item) => (
            <details className={styles.question} key={item.id} hidden={!shown.has(item.id)}>
              <summary className="d-disclosure"><h3>{item.question}</h3></summary>
              <div className={styles.answer} id={item.id}>
                <p className={styles.context}>{item.scene} · {buyers[item.buyer]}</p>
                {item.answer.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                <ul className={styles.references} aria-label="Sources and related guides">
                  {item.sources.map((id) => <li key={id}><a href={sources[id].href}>{sources[id].label}</a></li>)}
                </ul>
                <a className={styles.permalink} href={`#${item.id}`}>Link to this answer</a>
              </div>
            </details>
          ))}
        </section>
      ))}
    </>
  );
}
