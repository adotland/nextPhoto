import { useEffect, useState } from "react";
import Gallery from "../components/Gallery";
import { getFeaturedData, getFeaturedPool } from "../lib/featured-data";
import { selectFeaturedData } from "../lib/featured-selection";

export async function getStaticProps() {
  return {
    props: {
      dataList: getFeaturedData(),
      featuredPool: getFeaturedPool(),
    },
  };
}

export default function Featured({ dataList, featuredPool }) {
  const [displayDataList, setDisplayDataList] = useState(dataList);

  useEffect(() => {
    setDisplayDataList(selectFeaturedData(featuredPool));
  }, [featuredPool]);

  return (
    <Gallery dataList={displayDataList} isFeatured={true} />
  )
}
