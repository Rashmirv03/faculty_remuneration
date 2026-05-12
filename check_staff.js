import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://llivfuamsugcbipladgj.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxsaXZmdWFtc3VnY2JpcGxhZGdqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU2ODEzNzQsImV4cCI6MjA5MTI1NzM3NH0.gC0Vp9L9Iyk_5qLj1V7GPkhxWSiCBqMNnK6-cRuPz7w';
const supabase = createClient(supabaseUrl, supabaseKey);

async function checkStaff(name) {
  console.log(`Checking records for ${name}...`);
  const { data, error } = await supabase
    .from('remuneration_records')
    .select('staff_name, pan, account_no')
    .ilike('staff_name', `%${name}%`);

  if (error) {
    console.error("Error:", error);
  } else {
    console.log(`Found ${data.length} records:`);
    data.forEach(r => console.log(`${r.staff_name} | PAN: ${r.pan} | A/C: ${r.account_no}`));
  }
}

checkStaff("Bhagyashree");
