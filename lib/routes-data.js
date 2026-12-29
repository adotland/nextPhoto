import routeDataList from "../data/routes.json";
import collectionList from "../data/enabled_collections.json";
import seattleData from "../data/seattle_data.json";
import extrasData from "../data/extras_data.json";
import mercerData from "../data/mercer_data.json";
import countyData from "../data/county_data.json";
import stateData from "../data/state_data.json";
import patchData from "../data/p-patch_data.json";
import bainbridgeData from "../data/bainbridge_data.json";

const parksByCollection = {
  seattle: seattleData,
  extras: extrasData,
  mercer: mercerData,
  county: countyData,
  state: stateData,
  "p-patch": patchData,
  bainbridge: bainbridgeData,
};

const missingCollections = collectionList.filter(
  (collection) => !parksByCollection[collection]
);
if (missingCollections.length) {
  throw new Error(
    `No local park data is available for: ${missingCollections.join(", ")}`
  );
}

const parksDataList = collectionList.flatMap(
  (collection) => parksByCollection[collection]
);

export function getRouteSlugs() {
  return routeDataList.map(({ slug }) => slug);
}

export function getRouteData(slug) {
  const routeData = routeDataList.find((data) => data.slug === slug);
  if (!routeData) return null;

  const parkSlugSet = new Set(routeData.parkList.map(({ slug: parkSlug }) => parkSlug));
  const parkDataList = parksDataList.filter(({ slug: parkSlug }) =>
    parkSlugSet.has(parkSlug)
  );

  return {
    ...routeData,
    parkDataList,
  };
}
