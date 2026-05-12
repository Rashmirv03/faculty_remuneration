import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://llivfuamsugcbipladgj.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxsaXZmdWFtc3VnY2JpcGxhZGdqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU2ODEzNzQsImV4cCI6MjA5MTI1NzM3NH0.gC0Vp9L9Iyk_5qLj1V7GPkhxWSiCBqMNnK6-cRuPz7w';
const supabase = createClient(supabaseUrl, supabaseKey);

async function testFetch() {
  console.log("Simulating StepHistory fetch...");
  try {
    const { data, error } = await supabase
      .from("remuneration_records")
      .select("id, staff_name, role, department, exam_date, semester, course_code, course_name, students_per_batch, num_batches, total_students_or_batches, total_amount, account_no, pan, exam_session, created_at")
      .order("created_at", { ascending: false })
      .range(0, 5);
      
    if (error) {
      console.error("Fetch Error:", error);
    } else {
      console.log(`Success! Fetched ${data.length} records. First record staff name:`, data[0]?.staff_name);
    }
  } catch (err) {
    console.error("Exception:", err);
  }
}

testFetch();
