"use client";
import React from "react";
import { motion } from "framer-motion";
import { MasonryItem } from "../types";

interface MasonryColumnProps {
  items: MasonryItem[];
  reverse?: boolean;
  speed?: number;
}

const MasonryColumn = ({
  items,
  reverse = false,
  speed = 40,
}: MasonryColumnProps) => {
  return (
    <div className="relative h-full overflow-hidden">
      <motion.div
        className="flex flex-col"
        animate={{
          y: reverse ? ["0%", "-50%"] : ["-50%", "0%"],
        }}
        transition={{
          duration: speed,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {/* First stack */}
        {items.map((item) => (
          <div
            key={`a-${item.id}`}
            className="relative w-full overflow-hidden"
            style={{ minHeight: item.height }}
          >
            <img
              src={item.imageUrl}
              alt={item.title}
              className="w-full h-full object-cover block"
              loading="lazy"
            />
          </div>
        ))}

        {/* Second stack (duplicate) */}
        {items.map((item) => (
          <div
            key={`b-${item.id}`}
            className="relative w-full overflow-hidden"
            style={{ minHeight: item.height }}
          >
            <img
              src={item.imageUrl}
              alt={item.title}
              className="w-full h-full object-cover block"
              loading="lazy"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default MasonryColumn;
