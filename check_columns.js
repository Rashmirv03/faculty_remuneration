import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://llivfuamsugcbipladgj.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxsaXZmdWFtc3VnY2JpcGxhZGdqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU2ODEzNzQsImV4cCI6MjA5MTI1NzM3NH0.gC0Vp9L9Iyk_5qLj1V7GPkhxWSiCBqMNnK6-cRuPz7w';
const supabase = createClient(supabaseUrl, supabaseKey);

async function checkColumns() {
  console.log("Checking columns...");
  // We can query information_schema if we have permission, or just select 1 row and check keys
  const { data, error } = await supabase
    .from('remuneration_records')
    .select('*')
    .limit(1);

  if (error) {
    console.error("Error fetching record:", error);
  } else if (data.length > 0) {
    console.log("Columns found in first record:", Object.keys(data[0]));
  } else {
    console.log("No records found to check columns.");
  }
}

checkColumns();
