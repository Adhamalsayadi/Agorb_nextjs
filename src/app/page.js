import Image from "next/image";
import Header from "./Components/header/page";
import Content from "./Components/hero-section/page";
import Servicecard from "./Components/servicesCard/servicecard";
import Fqs from "./Components/fqs/page";
import Footer from "./Components/Footer/page";
export default function Home() {
  return (
    <div>
      <Content />
      <Servicecard />
      <Fqs />
    </div>
  );
}
