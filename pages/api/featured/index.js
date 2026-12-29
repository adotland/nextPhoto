import { getFeaturedData } from "../../../lib/featured-data";

export default async function handler(_req, res) {
  return res
    .status(200)
    .json({ props: { dataList: getFeaturedData() } });
}
