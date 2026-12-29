import featuredData from "../data/featured_data.json";
import { selectFeaturedData } from "./featured-selection";

export function getFeaturedPool() {
  const seenSlugs = new Set();
  return featuredData.filter((data) => {
    if (!data.filters?.live || !data.filters?.featured || seenSlugs.has(data.slug)) {
      return false;
    }

    seenSlugs.add(data.slug);
    return true;
  }).map(({ slug, imageName, ext, parkName, width, height, filters }) => ({
    slug,
    imageName,
    ext,
    parkName,
    width,
    height,
    matchColor: filters.matchColor ?? null,
  }));
}

export function getFeaturedData(options) {
  return selectFeaturedData(getFeaturedPool(), options)
    .map(({ slug, imageName, ext, parkName, width, height }) => ({
      slug,
      imageName,
      ext,
      parkName,
      width,
      height,
    }));
}
