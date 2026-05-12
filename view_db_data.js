import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = "https://llivfuamsugcbipladgj.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxsaXZmdWFtc3VnY2JpcGxhZGdqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU2ODEzNzQsImV4cCI6MjA5MTI1NzM3NH0.gC0Vp9L9Iyk_5qLj1V7GPkhxWSiCBqMNnK6-cRuPz7w";

const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

async function viewData() {
  console.log("--- Current Data in 'subjects_master' ---");
  
  const { data, error } = await supabase
    .from('subjects_master')
    .select('semester, course_code, course_name, created_at')
    .order('semester', { ascending: true });

  if (error) {
    console.error("❌ Error fetching data:", error.message);
  } else if (!data || data.length === 0) {
    console.log("Empty: No subjects have been added to the database yet.");
  } else {
    console.table(data);
    console.log(`Total subjects stored: ${data.length}`);
  }
}

viewData();
