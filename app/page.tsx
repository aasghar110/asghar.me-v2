"use client";

import { useState } from "react";
import { useReveal } from "@/hooks/useReveal";
import { useActiveSection } from "@/hooks/useActiveSection";
import Grain from "@/components/Grain";
import CustomCursor from "@/components/CustomCursor";
import Curtain from "@/components/Curtain";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Build from "@/components/Build";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Page() {
  const [active, setActive] = useState("home");

  useReveal();
  useActiveSection(
    ["home", "about", "work", "experience", "contact"],
    setActive
  );

  return (
    <>
      <Grain />
      <CustomCursor />
      <Curtain />
      <Nav active={active} />
      <main>
        <Hero />
        <About />
        <Build />
        <Work />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
