import { MongoClient } from 'mongodb';
import { HttpError } from './http';

const globalMongo = globalThis as typeof globalThis & {
  centreMongo?: Promise<MongoClient>;
  centreMongoUri?: string;
};

export async function getDatabase() {
  const uri = process.env.MONGODB_URI || process.env.MONGO_URI;
  if (!uri) throw new HttpError(503, 'Records are not configured. Please contact the administrator.');
  if (globalMongo.centreMongo && globalMongo.centreMongoUri !== uri) {
    const previous = globalMongo.centreMongo;
    globalMongo.centreMongo = undefined;
    void previous.then(client => client.close()).catch(() => undefined);
  }
  if (!globalMongo.centreMongo) {
    const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000, maxPoolSize: 5 });
    const connection = client.connect().catch(async error => {
      if (globalMongo.centreMongo === connection) globalMongo.centreMongo = undefined;
      await client.close();
      throw error;
    });
    globalMongo.centreMongo = connection;
    globalMongo.centreMongoUri = uri;
  }
  return (await globalMongo.centreMongo).db(process.env.MONGO_DB_NAME || 'future_foundation');
}
