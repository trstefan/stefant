"use client";

import { Header } from "@/components/Header";
import { About } from "@/components/About/About";
import { Services } from "@/components/Services/Services";
import Work from "@/components/Work/Work";

import { MasonryItem } from "@/types";
import { motion } from "framer-motion";



export default function Home() {

  return (
    <div className="h-full w-full">
      <Header />

      {/* Hero Section */}
      <div className="flex flex-col justify-center min-h-screen w-full container mx-auto px-4 pt-24 pb-24 lg:pt-0">
       {/* Headline */}
        <div className="overflow-hidden mb-4">
          <motion.h1
            className="text-5xl md:text-6xl lg:text-7xl font-semibold"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <TextReveal text="Hi! I'm Stef." delay={0.3} />
          </motion.h1>
        </div>

        {/* Value prop */}
        <div className="overflow-hidden mb-3">
          <motion.h2
            className="text-2xl md:text-3xl lg:text-4xl font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <TextReveal
              text="Blending design and code to create delightful, high-impact digital experiences."
              delay={0.6}
            />
          </motion.h2>
        </div>

        {/* Supporting statement */}
        <div className="overflow-hidden mb-12 max-w-4xl">
          <motion.p
            className="text-lg md:text-xl lg:text-2xl text-muted-foreground leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <TextReveal
              text="From landing pages to full-stack apps, I help startups and teams craft digital products users love."
              delay={0.9}
            />
          </motion.p>
        </div>

        {/* Contact section */}
        <div className="flex font-medium flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          {/* Availability */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.5 }}
            className="flex items-center"
          >
            <div className="relative mr-2 flex h-2 w-2">
              <motion.span
                className="absolute inline-flex h-full w-full rounded-full bg-green-400"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: 3,
                  ease: "easeInOut",
                  repeat: Infinity,
                }}
              />
              <motion.span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </div>
            <span>Available for work</span>
          </motion.div>
        </div>
      </div>

      {/* Other Sections */}
      <Work />
      <Services />
      <About />
    </div>
  );
}


// TextReveal stays the same
function TextReveal({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span className="inline-block">
      {text.split(" ").map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block">
          {word.split("").map((char, charIndex) => (
            <motion.span
              key={`${wordIndex}-${charIndex}`}
              className="inline-block"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.3,
                delay: delay + wordIndex * 0.1 + charIndex * 0.03,
                ease: [0.2, 0.65, 0.3, 0.9],
              }}
            >
              {char}
            </motion.span>
          ))}
          {wordIndex !== text.split(" ").length - 1 && (
            <span className="inline-block">&nbsp;</span>
          )}
        </span>
      ))}
    </span>
  );
}
