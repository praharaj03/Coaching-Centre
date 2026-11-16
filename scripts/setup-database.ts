import { loadEnvConfig } from '@next/env';
import { MongoClient } from 'mongodb';
import { emptyRecords, type CentreRecords } from '../src/lib/records';

loadEnvConfig(process.cwd());

async function setup() {
  const uri = process.env.MONGODB_URI || process.env.MONGO_URI;
  const databaseName = process.env.MONGO_DB_NAME || 'future_foundation';
  if (!uri) throw new Error('Set MONGODB_URI in .env.local before running database setup.');
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 15_000, connectTimeoutMS: 10_000, maxPoolSize: 2 });
  try {
    await client.connect();
    const database = client.db(databaseName);
    await database.command({ ping: 1 });
    const collection = database.collection<CentreRecords & { _id: string }>('centre_records');
    const result = await collection.updateOne({ _id: 'centre' }, { $setOnInsert: emptyRecords }, { upsert: true });
    const records = await collection.findOne({ _id: 'centre' });
    if (!records || !Array.isArray(records.students) || !Array.isArray(records.teachers) || !Number.isInteger(records.revision)) {
      throw new Error('The records document has an unexpected structure. Existing data was preserved.');
    }
    console.log(`Database ready: ${databaseName}`);
    console.log('Collection: centre_records');
    console.log(result.upsertedCount ? 'Initialized an empty centre record.' : 'Existing centre records preserved.');
    console.log(`Verified: ${records.students.length} students, ${records.teachers.length} teachers, revision ${records.revision}.`);
  } finally { await client.close(); }
}

setup().catch((error: unknown) => {
  // Never print the connection string or provider error text containing credentials.
  const code = error && typeof error === 'object' && 'code' in error ? error.code : undefined;
  if (code === 18 || code === 'AuthenticationFailed') console.error('Database setup failed: MongoDB rejected the username or password.');
  else if (code === 13) console.error('Database setup failed: this MongoDB user needs read/write access to the selected database.');
  else if (error instanceof Error && (error.name.includes('Network') || error.name.includes('Selection') || code === 'ENOTFOUND' || code === 'ECONNREFUSED')) console.error('Database setup failed: the cluster could not be reached. Check Atlas Network Access and your connection settings.');
  else console.error('Database setup failed. Check the MongoDB connection settings and database permissions. Credentials have not been logged.');
  process.exitCode = 1;
});
