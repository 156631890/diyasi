"use client";

import { useEffect, useMemo, useState } from "react";
import { buyerAnswers } from "@/lib/buyer-answers";
import { useHydrated } from "@/components/useHydrated";
import type { Source, Topic } from "./questions";
import { questionIndex, quickById } from "./search";
import styles from "./questions.module.css";

function revealAnswer(id: string, resetFilters: () => void) {
  const answer = document.getElementById(id)?.closest("details");
  if (!answer) return 0;
  answer.open = true;
  if (answer.closest("[hidden]")) resetFilters();
  return requestAnimationFrame(() => answer.scrollIntoView({ block: "start" }));
}

function EvidenceLink({ id }: { id: string }) {
  const quick = quickById.get(id);
  return quick ? <li><a href={quick.href}>{quick.evidence}</a></li> : null;
}

export default function QuestionExplorer({ topics, buyers, sources }: {
  topics: Topic[];
  buyers: Record<string, string>;
  sources: Record<string, Source>;
}) {
  const ready = useHydrated();
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("");
  const [buyer, setBuyer] = useState("");
  const find = useMemo(() => questionIndex(topics), [topics]);
  const shown = find(query, topic, buyer);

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
        <div className={styles.fields} role="search" aria-label="Underwear buying questions" aria-busy={!ready}>
          <div>
            <label htmlFor="buying-question-query">Search questions</label>
            <input id="buying-question-query" type="search" disabled={!ready} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try cotton gusset or sample lead time" />
          </div>
          <div>
            <label htmlFor="buying-question-topic">Topic</label>
            <select id="buying-question-topic" disabled={!ready} value={topic} onChange={(event) => setTopic(event.target.value)}>
              <option value="">All topics</option>
              {topics.map((group) => <option key={group.id} value={group.id}>{group.title}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="buying-question-buyer">Buyer type</label>
            <select id="buying-question-buyer" disabled={!ready} value={buyer} onChange={(event) => setBuyer(event.target.value)}>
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
      {!query && !topic && !buyer && <nav className={styles.quickLinks} aria-label="Common buying questions">
        {buyerAnswers.map((link) => {
          const href = `#${link.id}`;
          return <div key={link.id}>
            <a href={href} onClick={() => {
              if (window.location.hash === href) revealAnswer(link.id, reset);
            }}>{link.label}</a>
            <p>{link.answer}</p>
            <a href={link.href}>{link.evidence}</a>
          </div>;
        })}
      </nav>}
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
                  <EvidenceLink id={item.id} />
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
