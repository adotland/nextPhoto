import Gallery from "../components/Gallery";
import { getFeaturedData } from "../lib/featured-data";

export async function getStaticProps() {
  return {
    props: { dataList: getFeaturedData() },
  };
}

export default function Featured({ dataList }) {
  return (
    <Gallery dataList={dataList} isFeatured={true} />
  )
}
