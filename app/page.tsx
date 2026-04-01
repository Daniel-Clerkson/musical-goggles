import About from "@/components/About";
import Groups from "@/components/Groups";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import { Resources, Connect } from "@/components/CTA";
import { ScriptureBanner, Footer } from "@/components/Footer";
import React from "react";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <section id="about">
        <About />
      </section>
      <section id="services">
        <Services />
      </section>
      <section id="groups">
        <Groups />
      </section>
      <section id="resources">
        <Resources />
      </section>
      <Connect />
      <ScriptureBanner />
      <Footer />
    </>
  );
};

export default Home;
