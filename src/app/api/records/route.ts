import { randomUUID } from 'node:crypto';
import { getDatabase } from '@/lib/mongodb';
import { requireSession } from '@/lib/session';
import { emptyRecords, type CentreRecords } from '@/lib/records';
import { applyAction, parseAction } from '@/lib/record-actions';
import { checkOrigin, errorResponse, HttpError, readJson } from '@/lib/http';

const headers = { 'Cache-Control': 'no-store' };
async function collection() {
  return (await getDatabase()).collection<CentreRecords & { _id: string }>('centre_records');
}

export async function GET() {
  try {
    await requireSession();
    const records = await (await collection()).findOne({ _id: 'centre' });
    return Response.json(records ?? emptyRecords, { headers });
  } catch (error) { return errorResponse(error, 'Could not load records. Please try again.'); }
}

export async function PATCH(request: Request) {
  try {
    checkOrigin(request);
    await requireSession('admin');
    const action = parseAction(await readJson(request));
    const recordsCollection = await collection();
    await recordsCollection.updateOne({ _id: 'centre' }, { $setOnInsert: emptyRecords }, { upsert: true });
    const id = randomUUID();
    for (let attempt = 0; attempt < 3; attempt++) {
      const records = await recordsCollection.findOne({ _id: 'centre' });
      if (!records) throw new Error('Records unavailable');
      const next = applyAction(records, action, id);
      const result = await recordsCollection.replaceOne({ _id: 'centre', revision: records.revision }, next);
      if (result.modifiedCount) return Response.json(next, { headers });
    }
    throw new HttpError(409, 'Another update was made. Refresh and try again.');
  } catch (error) { return errorResponse(error, 'Your change could not be saved. Please try again.'); }
}
