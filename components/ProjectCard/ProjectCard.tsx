"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import type { Project } from "@/types";
import type { Variants } from "framer-motion";

interface ProjectCardProps {
  project: Project;
}

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <motion.article variants={cardVariants} className="group">
      <Link
        href={`/projects/${project.id}`}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-black rounded-lg"
      >
        {/* Image */}
        <div className="relative aspect-16/10 overflow-hidden rounded-lg bg-gray-100 mb-4">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
        </div>

        {/* Meta */}
        <div className="flex justify-between items-start gap-4">
          <div>
            <h3 className="font-semibold text-lg leading-tight">
              {project.title}
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              {project.category} · {project.year}
            </p>
          </div>

          <ArrowUpRight
            size={20}
            className="text-gray-400 transition-all group-hover:text-black group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </div>
      </Link>
    </motion.article>
  );
};

export default ProjectCard;
