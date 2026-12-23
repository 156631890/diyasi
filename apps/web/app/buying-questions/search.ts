import { buyerAnswers } from "@/lib/buyer-answers";
import type { Topic } from "./questions";

export const quickById = new Map<string, (typeof buyerAnswers)[number]>(
  buyerAnswers.map(item => [item.id, item]),
);

function normalize(value: string) {
  return value.toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .replace(/\bboy ?shorts?\b/g, "boyshort")
    .replace(/\b(g|t) ?strings?\b/g, "$1string")
    .replace(/\bcolours?\b/g, "color")
    .replace(/\bmoq\b/g, "minimum")
    .trim();
}

export function questionIndex(topics: Topic[]) {
  const index = topics.flatMap(group => group.questions.map(item => {
    const quick = quickById.get(item.id);
    const phrases = [item.question, ...(item.aliases ?? []), ...(quick ? [quick.label] : [])];
    const text = [group.title, item.scene, ...phrases, ...item.answer, quick?.answer, quick?.evidence];
    return {
      id: item.id, topic: group.id, buyer: item.buyer,
      phrases: phrases.map(normalize), text: normalize(text.join(" ")),
    };
  }));

  return (query: string, topic = "", buyer = "") => {
    const value = normalize(query);
    const terms = value.split(" ").filter(Boolean).map(term =>
      term.length > 4 && term.endsWith("s") && !term.endsWith("ss") ? term.slice(0, -1) : term,
    );
    const exact = index.find(item => item.phrases.includes(value));
    return new Set(index.filter(item => {
      if ((topic && item.topic !== topic) || (buyer && item.buyer !== buyer)) return false;
      return exact ? item.id === exact.id : terms.every(term => item.text.includes(term));
    }).map(item => item.id));
  };
}
