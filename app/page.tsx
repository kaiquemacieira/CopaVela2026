import Header from "@/components/layout/Header";

import Hero from "@/components/sections/Hero";
import NowPlaying from "@/components/sections/NowPlaying";
import Accessibility from "@/components/sections/Accessibility";
import Gallery from "@/components/sections/Gallery";
import Sponsors from "@/components/sections/Sponsors";
import Footer from "@/components/sections/Footer";



export default function Home() {


  return (

    <main
      className="
      bg-[#07000F]
      min-h-screen
      overflow-hidden
      "
    >


      <Header />



      <Hero />



      <NowPlaying />



      <Accessibility />



      <Gallery />



      <Sponsors />



      <Footer />


    </main>

  );

}