import JsonLd from "@/components/JsonLd";
import { homeData } from "@/lib/site";
import LiveHome from "@/components/live/LiveHome";

export default function Home() {
  return <><JsonLd data={homeData} /><LiveHome /></>;
}
