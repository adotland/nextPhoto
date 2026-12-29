import { withSentry } from "@sentry/nextjs";

function getRequestBody(req) {
  if (typeof req.body !== 'string') return req.body;

  try {
    return JSON.parse(req.body);
  } catch {
    return null;
  }
}

async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'POST') {
    return res.status(405).send({ error: 'method not allowed' });
  }

  const body = req.method === 'GET' ? req.query : getRequestBody(req);
  const { slug } = body ?? {};
  if (typeof slug !== 'string' || !slug) {
    return res.status(400).json({ error: 'invalid route slug' });
  }

  try {
    const { default: clientPromise } = await import('../../../lib/mongodb');
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DBNAME);
    const likes = db.collection('likes');

    if (req.method === 'GET') {
      const result = await likes.findOne({ slug }, { projection: { count: 1 } });
      const count = Number.isFinite(result?.count) ? result.count : 0;
      return res.status(200).json({ data: count });
    }

    const { isIncrement, count } = body;
    if (typeof isIncrement !== 'boolean' || !Number.isFinite(count) || count < 0) {
      return res.status(400).json({ error: 'invalid like update' });
    }

    let newCount;
    if (isIncrement === true) {
      newCount = count + 1;
    } else if (isIncrement === false) {
      if (count <= 0) {
        newCount = 0;
      } else {
        newCount = count - 1;
      }
    }
    const filter = { slug };
    const options = { upsert: true };
    const updateDoc = {
      $set: {
        count: newCount
      },
    };
    const result = await likes.updateOne(filter, updateDoc, options);
    if (result.modifiedCount || result.upsertedCount) {
      res.status(200).json({ data: newCount })
    } else {
      res.status(500).json({ error: `error updating like count for ${slug}` });
    }
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: `error updating like count for ${slug}` })
  }
}



export default withSentry(handler);
