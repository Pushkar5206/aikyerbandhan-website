"use client";
import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { Sprite, Icon } from "../components/Art";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import { About, Members, Journey } from "../components/Sections";
import Gallery from "../components/Gallery";
import Footer from "../components/Footer";
import AmbientMusic from "../components/AmbientMusic";

export default function Home() {
  // Scroll reveal: anything with class "reveal" fades up when it appears
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("active"); io.unobserve(e.target); }
    }), { threshold: 0.1 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Sprite />
      <Navbar />
      <AmbientMusic />
      <main><Hero /><About /><Members /><Journey /><Gallery /></main>
      <Footer />
    </MotionConfig>
  );
}
