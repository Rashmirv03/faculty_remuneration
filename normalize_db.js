import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = "https://llivfuamsugcbipladgj.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxsaXZmdWFtc3VnY2JpcGxhZGdqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU2ODEzNzQsImV4cCI6MjA5MTI1NzM3NH0.gC0Vp9L9Iyk_5qLj1V7GPkhxWSiCBqMNnK6-cRuPz7w";

const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

const normalizeSemester = (sem) => {
  if (!sem) return sem;
  const s = sem.toString().toUpperCase().trim();
  if (s === "I" || s === "1" || s.includes("ODD-1")) return "1";
  if (s === "II" || s === "2" || s.includes("EVEN-2")) return "2";
  if (s === "III" || s === "3" || s.includes("ODD-3")) return "3";
  if (s === "IV" || s === "4" || s.includes("EVEN-4")) return "4";
  if (s === "V" || s === "5" || s.includes("ODD-5")) return "5";
  if (s === "VI" || s === "6" || s.includes("EVEN-6")) return "6";
  if (s === "VII" || s === "7" || s.includes("ODD-7")) return "7";
  if (s === "VIII" || s === "8" || s.includes("EVEN-8")) return "8";
  
  const numericMatch = s.match(/\d+/);
  if (numericMatch) return numericMatch[0];
  return s;
};

async function run() {
  console.log("Updating subjects_master...");
  const { data: sm, error: err1 } = await supabase.from('subjects_master').select('id, semester');
  if (err1) throw err1;
  for (const row of sm) {
    const normalized = normalizeSemester(row.semester);
    if (normalized !== row.semester) {
      console.log(`Updating subjects_master ${row.id}: ${row.semester} -> ${normalized}`);
      await supabase.from('subjects_master').update({ semester: normalized }).eq('id', row.id);
    }
  }

  console.log("Updating remuneration_records...");
  const { data: rr, error: err2 } = await supabase.from('remuneration_records').select('id, semester');
  if (err2) throw err2;
  for (const row of rr) {
    const normalized = normalizeSemester(row.semester);
    if (normalized !== row.semester) {
      console.log(`Updating remuneration_records ${row.id}: ${row.semester} -> ${normalized}`);
      await supabase.from('remuneration_records').update({ semester: normalized }).eq('id', row.id);
    }
  }
  
  console.log("Done.");
}

run();
