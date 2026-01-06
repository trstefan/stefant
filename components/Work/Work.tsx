"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Grid, List } from "lucide-react";

import { PROJECTS } from "../../constats";
import HoverList from "../HoverList/HoverList";
import ProjectCard from "../ProjectCard/ProjectCard";

type ViewMode = "grid" | "list";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const Work = () => {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  return (
    <>
      {/* Header */}
      <div
        id="work"
        className="flex justify-between items-end mb-12 border-b border-gray-200 pb-4"
      >
        <span className="text-xs font-semibold tracking-wider text-gray-500 uppercase">
          Selected Works
        </span>

        <div className="flex gap-4 text-xs font-medium text-gray-400">
          <button
            onClick={() => setViewMode("grid")}
            className={`flex items-center gap-1 transition-colors ${
              viewMode === "grid" ? "text-black" : "hover:text-black"
            }`}
          >
            <Grid size={14} /> GRID
          </button>

          <button
            onClick={() => setViewMode("list")}
            className={`flex items-center gap-1 transition-colors ${
              viewMode === "list" ? "text-black" : "hover:text-black"
            }`}
          >
            <List size={14} /> LIST
          </button>
        </div>
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {viewMode === "grid" ? (
          <motion.div
            key="grid"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0 }}
            className="grid md:grid-cols-2 gap-x-8 gap-y-16"
          >
            {PROJECTS.slice(0, 4).map((project, i) => {
              return <ProjectCard key={i} project={project} />;
            })}
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <HoverList projects={PROJECTS} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Work;
