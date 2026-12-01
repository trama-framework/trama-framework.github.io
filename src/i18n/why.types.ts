export interface WhyRowText {
  /** The subject of the point, as the page titles it. */
  subject: string;
  /** The two short answers of the index at the top of the page. */
  inFilament: string;
  inTrama: string;
  /** Why it matters on a long project. */
  matters: string;
  /** What Filament does, and what Trama does. Paragraphs. */
  filament: string[];
  trama: string[];
  /** Where Filament offers another way. */
  otherWay: string;
  /** What the Trama way costs. */
  cost: string;
}

export interface WhyMessages {
  meta: { title: string; description: string };
  title: string;
  lead: string;
  second: string;
  honest: { title: string; text: string[] };
  reading: { title: string; text: string[] };
  index: { title: string; subject: string; filament: string; trama: string };
  labels: {
    filament: string;
    trama: string;
    matters: string;
    otherWay: string;
    cost: string;
    copiedFrom: string;
    excerpt: string;
    noCode: string;
    scroll: string;
  };
  rows: Record<string, WhyRowText>;
  closing: { title: string; text: string[]; link: string };
}
