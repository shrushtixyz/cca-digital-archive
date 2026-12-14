export interface StickyNote {
  id: string;
  to: string;
  message: string;
  from?: string;
  color: string;
  rot: number;
}

export const noteColors = [
  { id: "yellow", value: "#fff08a" },
  { id: "pink", value: "#ffc4e1" },
  { id: "teal", value: "#a6e9e4" },
  { id: "orange", value: "#ffc88e" },
  { id: "green", value: "#d6f08c" },
];

export const stickyNotes: StickyNote[] = [
  {
    id: "note-sara-strickler",
    to: "Sara Strickler",
    message:
      "Thank you so much for showing me how deep I can think and contribute as a designer. I never thought I had a more important job until after I took your class. There are so many lessons and parts that I still cling to today, and you were my favorite professor ever.",
    color: "#fff08a",
    rot: -2,
  },
  {
    id: "note-pia-zaragoza",
    to: "Pia Zaragoza",
    message:
      "I always end up seeing you around SF, so I'm sure I'll continue to. So much gratitude for you. Thank you for everything. You always will be the best piece of advice.",
    color: "#ffc4e1",
    rot: 1.5,
  },
  {
    id: "note-jess-wen",
    to: "Jess Wen",
    message:
      "No class in CCA was better, more insightful, or more connected to actual real life than yours. It was truly so interesting every class, and you made all of us more business oriented and much, much more high value than just being design students.",
    color: "#a6e9e4",
    rot: -1,
  },
];
