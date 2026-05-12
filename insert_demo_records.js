import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://llivfuamsugcbipladgj.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxsaXZmdWFtc3VnY2JpcGxhZGdqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU2ODEzNzQsImV4cCI6MjA5MTI1NzM3NH0.gC0Vp9L9Iyk_5qLj1V7GPkhxWSiCBqMNnK6-cRuPz7w';
const supabase = createClient(supabaseUrl, supabaseKey);

const demoRecords = [
  {
    sl_no: 1,
    department: "ECE",
    semester: "Odd-1",
    exam_date: "20/04/2026",
    course_code: "25ECSF107",
    course_name: "C Programming for Problem Solving",
    role: "Name of the Examiner",
    staff_name: "Dr.Suneeta V Budihal",
    students_per_batch: 15,
    num_batches: 2,
    total_students_or_batches: 30,
    qp_remn_per_batch: 20,
    remn_per_batch: 75,
    total_amount: 675, // (15*2*20) + 75
    account_no: "12442200006066",
    exam_session: "APR 2026"
  },
  {
    sl_no: 2,
    department: "ECE",
    semester: "Odd-1",
    exam_date: "21/04/2026",
    course_code: "25EECF101",
    course_name: "Introduction to IOT",
    role: "Instructor",
    staff_name: "Vinod Hosamani",
    students_per_batch: 12,
    num_batches: 3,
    total_students_or_batches: 36,
    qp_remn_per_batch: 15,
    remn_per_batch: 50,
    total_amount: 590, // (12*3*15) + 50
    account_no: "110219676426",
    exam_session: "APR 2026"
  },
  {
    sl_no: 3,
    department: "ECE",
    semester: "Even-2",
    exam_date: "22/04/2026",
    course_code: "24EECF202",
    course_name: "Microcontroller Architecture & Programming",
    role: "Technician",
    staff_name: "Amogh K.",
    students_per_batch: 20,
    num_batches: 1,
    total_students_or_batches: 20,
    qp_remn_per_batch: 10,
    remn_per_batch: 50,
    total_amount: 250, // (20*1*10) + 50
    account_no: "110249388362",
    exam_session: "APR 2026"
  },
  {
    sl_no: 4,
    department: "ECE",
    semester: "Odd-5",
    exam_date: "23/04/2026",
    course_code: "24EECC309",
    course_name: "MachineLearning &Deep Learning",
    role: "Attender",
    staff_name: "Manjula K.",
    students_per_batch: 30,
    num_batches: 4,
    total_students_or_batches: 120,
    qp_remn_per_batch: 10,
    remn_per_batch: 40,
    total_amount: 1240, // (30*4*10) + 40
    account_no: "12442250000415",
    exam_session: "APR 2026"
  }
];

async function insertDemo() {
  console.log("Inserting demo records...");
  const { data, error } = await supabase
    .from('remuneration_records')
    .insert(demoRecords);

  if (error) {
    console.error("Error inserting records:", error);
  } else {
    console.log("Successfully inserted demo records!");
  }
}

insertDemo();
