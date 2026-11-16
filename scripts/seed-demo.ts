import { loadEnvConfig } from '@next/env';
import { randomInt } from 'node:crypto';
import { MongoClient } from 'mongodb';
import { parseAction } from '../src/lib/record-actions';
import type { CentreRecords, Student, Teacher } from '../src/lib/records';

loadEnvConfig(process.cwd());

// Stable sample IDs make retries safe without changing existing records.
const prefix = 'ff-demo-v1';
const studentNames = [
  'Aarav', 'Aanya', 'Vivaan', 'Diya', 'Aditya', 'Ishita', 'Arjun', 'Ananya', 'Sai', 'Saanvi',
  'Reyansh', 'Kiara', 'Krishna', 'Avni', 'Ishaan', 'Myra', 'Shaurya', 'Prisha', 'Atharv', 'Riya',
  'Dhruv', 'Kavya', 'Kabir', 'Meera', 'Rohan', 'Tara', 'Vedant', 'Nisha', 'Aryan', 'Sneha',
  'Dev', 'Pooja', 'Yash', 'Aditi', 'Harsh', 'Tanvi', 'Kunal', 'Neha', 'Manav', 'Sakshi',
  'Nikhil', 'Trisha', 'Pranav', 'Sohini', 'Rahul', 'Mitali', 'Siddharth', 'Roshni', 'Vihaan', 'Shreya',
];
const teacherNames = [
  'Abhijit', 'Aparna', 'Sourav', 'Debolina', 'Anirban', 'Madhumita', 'Suman', 'Rituparna', 'Pratik', 'Indrani',
  'Subhajit', 'Suparna', 'Amit', 'Nandini', 'Rajesh', 'Sutapa', 'Sanjay', 'Moumita', 'Vikram', 'Anushree',
];
const surnames = ['Sharma', 'Patel', 'Das', 'Roy', 'Sen', 'Ghosh', 'Banerjee', 'Chatterjee', 'Mukherjee', 'Dutta', 'Saha', 'Pal', 'Mitra', 'Chakraborty', 'Mondal', 'Bose', 'Gupta', 'Singh', 'Verma', 'Nair'];
const subjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English'];

function shuffle<T>(values: T[]) {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index--) {
    const other = randomInt(index + 1);
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

function sampleAttendance() {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  const day = new Date(`${today}T00:00:00Z`);
  const attendance: Record<string, boolean> = {};
  for (let index = 0; index < 30; index++) {
    if (day.getUTCDay() !== 0) attendance[day.toISOString().slice(0, 10)] = randomInt(100) < 85;
    day.setUTCDate(day.getUTCDate() - 1);
  }
  return attendance;
}

function sampleRecords() {
  const students: Student[] = shuffle(studentNames).map((firstName, index) => ({
    id: `${prefix}-student-${String(index + 1).padStart(2, '0')}`,
    name: `${firstName} ${surnames[randomInt(surnames.length)]} (Demo)`,
    class: `Class ${8 + index % 5}`,
    phone: `+91 9XXXX ${String(10001 + index)}`,
    campus: index % 2 ? 'Branch Campus' : 'Main Campus',
    feePaid: randomInt(100) < 75,
    attendance: sampleAttendance(),
  }));
  const teachers: Teacher[] = shuffle(teacherNames).map((firstName, index) => ({
    id: `${prefix}-teacher-${String(index + 1).padStart(2, '0')}`,
    name: `${firstName} ${surnames[randomInt(surnames.length)]} (Demo)`,
    subject: subjects[index % subjects.length],
    contact: `+91 8XXXX ${String(20001 + index)}`,
    campus: index % 2 ? 'Branch Campus' : 'Main Campus',
    salaryPaid: randomInt(100) < 80,
  }));
  for (const student of students) parseAction({ type: 'add-student', name: student.name, className: student.class, phone: student.phone, campus: student.campus });
  for (const teacher of teachers) parseAction({ type: 'add-teacher', name: teacher.name, subject: teacher.subject, contact: teacher.contact, campus: teacher.campus });
  return { students, teachers };
}

class SeedError extends Error {}

async function seed() {
  const uri = process.env.MONGODB_URI || process.env.MONGO_URI;
  const databaseName = process.env.MONGO_DB_NAME;
  if (!uri || !databaseName) throw new SeedError('Set the database connection and an explicit MONGO_DB_NAME in .env.local first.');
  const samples = sampleRecords();
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 15_000, connectTimeoutMS: 10_000, maxPoolSize: 2 });
  try {
    await client.connect();
    const collection = client.db(databaseName).collection<CentreRecords & { _id: string }>('centre_records');
    for (let attempt = 0; attempt < 5; attempt++) {
      const records = await collection.findOne({ _id: 'centre' });
      if (!records || !Array.isArray(records.students) || !Array.isArray(records.teachers) || !Number.isInteger(records.revision)) throw new SeedError('Initialize the centre database with npm run db:setup first.');
      const studentIds = new Set(records.students.map(student => student.id));
      const teacherIds = new Set(records.teachers.map(teacher => teacher.id));
      const students = samples.students.filter(student => !studentIds.has(student.id));
      const teachers = samples.teachers.filter(teacher => !teacherIds.has(teacher.id));
      if (!students.length && !teachers.length) {
        console.log('All 50 sample students and 20 sample teachers already exist. No changes made.');
        return;
      }
      if (records.students.length + students.length > 1000 || records.teachers.length + teachers.length > 1000) throw new SeedError('Adding samples would exceed the application record limits. No changes made.');
      const result = await collection.updateOne({ _id: 'centre', revision: records.revision }, {
        $push: { students: { $each: students }, teachers: { $each: teachers } },
        $inc: { revision: 1 },
      });
      if (!result.modifiedCount) continue;
      const saved = await collection.findOne({ _id: 'centre' });
      if (!saved || !samples.students.every(sample => saved.students.some(student => student.id === sample.id)) || !samples.teachers.every(sample => saved.teachers.some(teacher => teacher.id === sample.id))) throw new SeedError('Could not verify all sample records. Rerun the script safely to verify or complete the batch.');
      console.log(`Database: ${databaseName}`);
      console.log(`Added ${students.length} fictional students and ${teachers.length} fictional teachers.`);
      console.log(`Verified totals: ${saved.students.length} students and ${saved.teachers.length} teachers.`);
      console.log('Existing records preserved. Sample names are marked (Demo), with masked contact numbers and fictional attendance/payment statuses.');
      return;
    }
    throw new SeedError('Concurrent record updates prevented seeding. No overwrite was attempted; please try again.');
  } finally { await client.close(); }
}

seed().catch((error: unknown) => {
  if (error instanceof SeedError) console.error(error.message);
  else console.error('Sample data could not be added. Check the database connection and write permissions. Credentials have not been logged.');
  process.exitCode = 1;
});
