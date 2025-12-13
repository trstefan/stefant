"use client";
import React from "react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Grid, List, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../../constats";
import HoverList from "../HoverList/HoverList";

const Work = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  return (
    <>
      <div id="work" className="flex justify-between items-end mb-12 border-b border-gray-200 pb-4">
        <span className="text-xs font-semibold tracking-wider text-gray-500 uppercase">
          Selected Works
        </span>
        <div className="flex gap-4 text-xs font-medium text-gray-400">
          <button
            onClick={() => setViewMode("grid")}
            className={`flex items-center gap-1 hover:text-black transition-colors ${
              viewMode === "grid" ? "text-black" : ""
            }`}
          >
            <Grid size={14} /> GRID
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`flex items-center gap-1 hover:text-black transition-colors ${
              viewMode === "list" ? "text-black" : ""
            }`}
          >
            <List size={14} /> LIST
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {viewMode === "grid" ? (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid md:grid-cols-2 gap-x-8 gap-y-16"
          >
            {PROJECTS.map((project) => (
              <div key={project.id} className="group cursor-pointer">
                <div className="aspect-16/10 bg-gray-100 rounded-lg overflow-hidden mb-4 relative">
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors z-10" />
                  <img
                    src={project.image}
                    alt={project.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-lg">{project.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      View the project
                    </p>
                  </div>
                  <ArrowUpRight
                    size={20}
                    className="text-gray-400 group-hover:text-black group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                  />
                </div>
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col"
          >
            <HoverList projects={PROJECTS} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Work;
