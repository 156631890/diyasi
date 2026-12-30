import type { ReactNode } from "react";
import s from "./SourcingEvidence.module.css";

export function Panel({id,heading,children}:{id:string;heading:string;children:ReactNode}) {
  return <section id={id} aria-labelledby={id+"-title"} className={s.panel}>
    <h2 id={id+"-title"}>{heading}</h2>{children}
  </section>;
}
export function Matrix({caption,heads,rows}:{caption:string;heads:string[];rows:ReactNode[][]}) {
  return <table className={s.table}>
    <caption>{caption}</caption>
    <thead><tr>{heads.map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
    <tbody>{rows.map(([name,...cells],i) => <tr key={i}>
      <th scope="row">{name}</th>
      {cells.map((value,j) => <td key={heads[j+1]} data-label={heads[j+1]}>{value}</td>)}
    </tr>)}</tbody>
  </table>;
}
