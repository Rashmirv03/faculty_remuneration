import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = "https://llivfuamsugcbipladgj.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxsaXZmdWFtc3VnY2JpcGxhZGdqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU2ODEzNzQsImV4cCI6MjA5MTI1NzM3NH0.gC0Vp9L9Iyk_5qLj1V7GPkhxWSiCBqMNnK6-cRuPz7w";

const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

async function verifyTable() {
  console.log("Checking Supabase connection...");
  
  const { data, error } = await supabase
    .from('subjects_master')
    .select('*')
    .limit(1);

  if (error) {
    if (error.code === '42P01') {
      console.error("❌ ERROR: Table 'subjects_master' does not exist. Please run the SQL script in your Supabase dashboard.");
    } else {
      console.error("❌ ERROR: Connection failed:", error.message);
    }
  } else {
    console.log("✅ SUCCESS: 'subjects_master' table found and reachable!");
  }
}

verifyTable();
