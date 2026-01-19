import React from "react";
import "./App.css";
import Header from "./components/Header";
import SectionOne from "./components/SectionOne";
import SectionTwo from "./components/SectionTwo";
import SectionThree from "./components/SectionThree";
import SectionFour from "./components/SectionFour";
import MarketplaceNews from "./components/MarketplaceNews";
import Sponsors from "./components/Sponsors";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div>
      <Header />
      <SectionOne />
      <SectionTwo />
      <SectionThree />
      <SectionFour />
      <MarketplaceNews />
      <Sponsors />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default App;
