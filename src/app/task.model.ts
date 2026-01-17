// Task model con priorità e stato
export type Priorita = "alta" | "media" | "bassa";
export type Stato = "todo" | "in-corso" | "completata";

export class Task {
  public i;
  public t;
  public d;
  public c;
  public priorita: Priorita;
  public stato: Stato;

  constructor(
    id,
    title,
    desc,
    completed,
    priorita: Priorita = "media",
    stato: Stato = "todo",
  ) {
    this.i = id;
    this.t = title;
    this.d = desc;
    this.c = completed;
    this.priorita = priorita;
    this.stato = stato;
  }
}
