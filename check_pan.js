import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://llivfuamsugcbipladgj.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxsaXZmdWFtc3VnY2JpcGxhZGdqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU2ODEzNzQsImV4cCI6MjA5MTI1NzM3NH0.gC0Vp9L9Iyk_5qLj1V7GPkhxWSiCBqMNnK6-cRuPz7w';
const supabase = createClient(supabaseUrl, supabaseKey);

async function checkPAN() {
  console.log("Checking for PAN numbers...");
  const { data, error } = await supabase
    .from('remuneration_records')
    .select('staff_name, pan')
    .not('pan', 'is', null)
    .neq('pan', '');

  if (error) {
    console.error("Error fetching PANs:", error);
  } else {
    console.log(`Found ${data.length} records with PAN numbers:`);
    data.forEach(r => console.log(`${r.staff_name}: ${r.pan}`));
  }
}

checkPAN();
