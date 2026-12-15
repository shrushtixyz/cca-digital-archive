import type { StickyNote } from "../data/notes";

// The anon key is designed to be public. Row level security in
// supabase/notes.sql limits what visitors can do (read and add notes only).
const URL =
  import.meta.env.VITE_SUPABASE_URL ??
  "https://hewrgveebqonvjmbembb.supabase.co";
const KEY =
  import.meta.env.VITE_SUPABASE_KEY ??
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhld3JndmVlYnFvbnZqbWJlbWJiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyOTAwMTUsImV4cCI6MjExMjg2NjAxNX0.o1VpE0-vFOo5Rc2_WQj_zjz9_PThgcQd_Lq1ESiopM4";

const ENDPOINT = `${URL}/rest/v1/sticky_notes`;
const headers = {
  apikey: KEY,
  Authorization: `Bearer ${KEY}`,
  "Content-Type": "application/json",
};

interface Row {
  id: string;
  to_name: string;
  from_name: string | null;
  message: string;
  color: string;
  rot: number;
}

const toNote = (r: Row): StickyNote => ({
  id: r.id,
  to: r.to_name,
  from: r.from_name ?? undefined,
  message: r.message,
  color: r.color,
  rot: Number(r.rot),
});

export async function fetchNotes(): Promise<StickyNote[]> {
  const res = await fetch(
    `${ENDPOINT}?select=*&hidden=eq.false&order=created_at.desc&limit=200`,
    { headers },
  );
  if (!res.ok) throw new Error("Could not load notes");
  return ((await res.json()) as Row[]).map(toNote);
}

export async function postNote(
  note: Omit<StickyNote, "id">,
): Promise<StickyNote> {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { ...headers, Prefer: "return=representation" },
    body: JSON.stringify({
      to_name: note.to,
      from_name: note.from ?? null,
      message: note.message,
      color: note.color,
      rot: note.rot,
    }),
  });
  if (!res.ok) throw new Error("Could not save note");
  const [row] = (await res.json()) as Row[];
  return toNote(row);
}
