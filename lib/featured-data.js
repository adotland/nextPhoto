import featuredData from "../data/featured_data.json";

export const FEATURED_IMAGE_COUNT = 9;

function shuffledCopy(items, random) {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [
      shuffled[swapIndex],
      shuffled[index],
    ];
  }

  return shuffled;
}

function colorValue(data) {
  const color = data.filters?.matchColor;
  if (!/^#[\da-f]{6}$/i.test(color)) return null;
  return Number.parseInt(color.substring(1), 16);
}

function byColor(a, b) {
  const aColor = colorValue(a);
  const bColor = colorValue(b);

  if (aColor === null) return bColor === null ? 0 : 1;
  if (bColor === null) return -1;
  return bColor - aColor;
}

export function getFeaturedData({
  limit = FEATURED_IMAGE_COUNT,
  random = Math.random,
} = {}) {
  const seenSlugs = new Set();
  const eligibleData = featuredData.filter((data) => {
    if (!data.filters?.live || !data.filters?.featured || seenSlugs.has(data.slug)) {
      return false;
    }

    seenSlugs.add(data.slug);
    return true;
  });

  return shuffledCopy(eligibleData, random)
    .sort(byColor)
    .slice(0, limit)
    .map(({ slug, imageName, ext, parkName, width, height }) => ({
      slug,
      imageName,
      ext,
      parkName,
      width,
      height,
    }));
}
