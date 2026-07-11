import React from "react";
import Home from "./Home";
import About from "./About";
import FeaturedCarousel from "./Project/FeaturedCarousel";
import ContactForm from "./ContactForm";
import Services from "./Services";
import EnhancedCV from "./Education";
import FrontendSkills from "./Skill";

const Pages = () => {
  return (
    <main>
      <div id="home"><Home /></div>
      <div id="about"><About /></div>
      <div id="projects"><FeaturedCarousel /></div>
      <div id="services"><Services /></div>
      <div id="skills"><FrontendSkills /></div>
      <div id="contact"><ContactForm /></div>
    </main>
  );
};

export default Pages;