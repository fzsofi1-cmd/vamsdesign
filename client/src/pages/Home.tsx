import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * Vams Design Landing Page
 * 
 * Design Philosophy: Architectural Minimalism with Organic Depth
 * - Dark, editorial aesthetic (deep charcoal background)
 * - Warm, muted accent palette (moss green, sand, terracotta, muted gold)
 * - Serif headlines (Playfair Display) + sans-serif body (Poppins)
 * - Asymmetric, image-driven layout with organic dividers
 * - Subtle fade-in animations on scroll
 * - Focal point hierarchy: visuals lead, text supports
 */

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        {/* Hero Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663281124198/2gCNFU5XGmQ4LwZxY38vdZ/hero-biophilic-installation-botWyhRcFGhZiLnb3Z89gA.webp"
            alt="Biophilic wall installation"
            className="w-full h-full object-cover"
          />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10 container max-w-3xl text-center"
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Az irodád működik.<br />De nem hagy nyomot.
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-12 font-light">
            Vams Design – biophilic fal installációk, amelyek meghatározzák a tér karakterét.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              className="btn-cta text-lg px-10 py-6"
              onClick={() => document.getElementById("reference-program")?.scrollIntoView({ behavior: "smooth" })}
            >
              Jelentkezem referencia projektre
            </Button>
          </div>
          <p className="text-sm text-gray-300 mt-8 font-medium">
            Csak 2 iroda kerül kiválasztásra.
          </p>
        </motion.div>
      </section>

      {/* ORGANIC DIVIDER 1 */}
      <OrganicDivider />

      {/* PROBLEM SECTION */}
      <section className="section-spacing bg-background">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              A legtöbb iroda ma így néz ki:
            </h2>
          </motion.div>

          {/* Problem Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              {
                title: "Funkcionálisan jól működik",
                desc: "vizuálisan karaktertelen",
              },
              {
                title: "Nincs identitása",
                desc: "nem tükrözi a brandet",
              },
              {
                title: "Nem fotogén",
                desc: "nem megosztható, nem emlékezetes",
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
                viewport={{ once: true, margin: "-100px" }}
                className="bg-card border border-border rounded-lg p-8 hover:border-accent transition-colors duration-300"
              >
                <h3 className="text-xl font-semibold mb-2 text-accent">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center text-lg text-muted-foreground"
          >
            Hatékony. De személytelen. Ez változhat.
          </motion.p>
        </div>
      </section>

      {/* ORGANIC DIVIDER 2 */}
      <OrganicDivider />

      {/* SOLUTION SECTION */}
      <section className="section-spacing bg-card/50">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-8">
                Nem dekoráció. Fókuszpont.
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                A Vams Design biophilic falak nem csupán dekorációs elemek. Ezek szándékosan tervezett fókuszpontok, amelyek meghatározzák a tér karakterét és hangulatát. Organikus, de kontrollált kompozíció, rétegzett 3D struktúra, integrált növényzet és világítás – minden részlet a tér vizuális identitásának meghatározására irányul.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Az eredmény egy olyan térélmény, amely emlékezetes, fotogén, és teljesen összhangban van a brandet identitásával.
              </p>
            </motion.div>

            {/* Detail Image */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
              className="rounded-lg overflow-hidden shadow-2xl"
            >
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663281124198/2gCNFU5XGmQ4LwZxY38vdZ/detail-texture-close-up-amRxaWCCi5AhBdgsAp4kxx.webp"
                alt="Detail shot of biophilic installation"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ORGANIC DIVIDER 3 */}
      <OrganicDivider />

      {/* WHAT WE DO / DON'T DO SECTION */}
      <section className="section-spacing bg-background">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
            Amit nem csinálunk vs. Amit igen
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Don't Do */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
              className="bg-card/50 border border-border rounded-lg p-10"
            >
              <h3 className="text-2xl font-bold mb-8 text-destructive">
                Amit nem csinálunk
              </h3>
              <ul className="space-y-4">
                {[
                  "Moss panel falak",
                  "Jungle wall chaos",
                  "Sterile repeating patterns",
                  "Uncontrolled naturalism",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-destructive/60 mt-1">✕</span>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Do */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
              className="bg-accent/10 border border-accent/30 rounded-lg p-10"
            >
              <h3 className="text-2xl font-bold mb-8 text-accent">
                Amit igen
              </h3>
              <ul className="space-y-4">
                {[
                  "Organic controlled composition",
                  "Clear focal point",
                  "Layered 3D structure",
                  "Intentional design",
                  "Integrated plants and lighting",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-accent mt-1">✓</span>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ORGANIC DIVIDER 4 */}
      <OrganicDivider />

      {/* TRANSFORMATION SECTION */}
      <section className="section-spacing bg-card/50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Képzeld el, hogy az irodád:
            </h2>
          </motion.div>

          {/* Transformation Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {[
              "Azonnal figyelmet vonz",
              "Fotózható és megosztható",
              "Emlékezetes élményt hagy a látogatókban",
              "Vizuálisan összhangban van a brandeddel",
            ].map((benefit, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: idx * 0.15 }}
                viewport={{ once: true, margin: "-100px" }}
                className="flex items-start gap-4 p-6 bg-background rounded-lg border border-border"
              >
                <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-accent font-bold">✓</span>
                </div>
                <p className="text-lg text-muted-foreground">{benefit}</p>
              </motion.div>
            ))}
          </div>

          {/* Before/After Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true, margin: "-100px" }}
            className="rounded-lg overflow-hidden shadow-2xl"
          >
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663281124198/2gCNFU5XGmQ4LwZxY38vdZ/before-after-office-comparison-3iDyN7AceeFyeGGJ4miUzT.webp"
              alt="Before and after office transformation"
              className="w-full h-auto object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* ORGANIC DIVIDER 5 */}
      <OrganicDivider />

      {/* REFERENCE PROGRAM SECTION */}
      <section
        id="reference-program"
        className="section-spacing bg-background"
      >
        <div className="container max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Referencia Partner Program – 2 iroda
            </h2>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              A Vams Design 2 irodát választ ki egy limitált referencia projekthez – prémium installáció speciális feltételek mellett, cserébe fotózási jogok és testimonial.
            </p>

            <div className="bg-card border border-accent/30 rounded-lg p-10 mb-12">
              <h3 className="text-2xl font-bold mb-6 text-accent">
                Mit kapsz:
              </h3>
              <ul className="space-y-4 text-left">
                {[
                  "Professzionális fotózás az irodáról",
                  "Tartalom, amely felhasználható közösségi médiában és brand anyagokban",
                  "Egy tér, amely vizuális identitás eszközzé válik",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-accent mt-1">→</span>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button
              className="btn-cta text-lg px-10 py-6 mb-8"
              onClick={() => {
                window.location.href = "mailto:hello@vamsdesign.com?subject=Referencia%20Program%20Jelentkezés";
              }}
            >
              Jelentkezem referencia projektre
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>

            <p className="text-sm text-accent font-semibold">
              A program limitált – a helyek gyorsan betölnek.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
              <h3 className="text-2xl font-bold text-accent mb-2">
                Vams Design
              </h3>
              <p className="text-muted-foreground">
                Biophilic wall installations that define space.
              </p>
            </div>
            <div className="text-center md:text-right">
              <p className="text-muted-foreground mb-4">
                Limitált referencia program – 2 iroda kiválasztva
              </p>
              <Button
                variant="outline"
                className="border-accent text-accent hover:bg-accent/10"
                onClick={() => {
                  window.location.href = "mailto:hello@vamsdesign.com";
                }}
              >
                Kapcsolat
              </Button>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>© 2026 Vams Design. Minden jog fenntartva.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

/**
 * Organic SVG Divider Component
 * Creates asymmetric, wavy dividers between sections
 */
function OrganicDivider() {
  return (
    <div className="divider-organic bg-gradient-to-b from-background to-card/50">
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <path
          d="M0,50 Q300,20 600,50 T1200,50 L1200,120 L0,120 Z"
          fill="currentColor"
          className="text-card/50"
        />
        <path
          d="M0,60 Q300,30 600,60 T1200,60 L1200,120 L0,120 Z"
          fill="currentColor"
          className="text-background opacity-50"
        />
      </svg>
    </div>
  );
}
