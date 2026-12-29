import { withSentry } from '@sentry/nextjs';
import { getRouteData } from '../../../lib/routes-data';

const santize = (input) => {
  return input
    .substring(0, 100)
    .replaceAll(/[^a-z-\s]/gi, '')
    ?.toLowerCase();
};

async function handler(req, res) {
  let { slug } = req.query;
  if (typeof slug !== 'string') {
    return res.status(400).json({ error: 'invalid route slug' });
  }
  slug = santize(slug);
  const routeData = getRouteData(slug);
  if (routeData) {
    res.status(200).json(routeData);
  } else {
    res.status(404).send({ error: 'failed to fetch data' });
  }
}

export default withSentry(handler);
