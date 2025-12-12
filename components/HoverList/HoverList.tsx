import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Project } from "@/types";
import "./HoverList.css";

const HoverList = ({ projects }: { projects: Project[] }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    try {
      audioRef.current = new Audio("/tap_01.wav");
      audioRef.current.volume = 0.5;
    } catch (e) {
      console.warn("Audio file not found or could not be loaded");
    }
  }, []);

  useEffect(() => {
    function initDirectionalListHover() {
      const directionMap: Record<string, string> = {
        top: "translateY(-100%)",
        bottom: "translateY(100%)",
        left: "translateX(-100%)",
        right: "translateX(100%)",
      };

      document
        .querySelectorAll("[data-directional-hover]")
        .forEach((container) => {
          const type = container.getAttribute("data-type") || "all";

          container
            .querySelectorAll("[data-directional-hover-item]")
            .forEach((item) => {
              const tile = item.querySelector(
                "[data-directional-hover-tile]"
              ) as HTMLElement;
              if (!tile) return;

              item.addEventListener("mouseenter", (e) => {
                const event = e as MouseEvent;
                const dir = getDirection(event, item as HTMLElement, type);
                tile.style.transition = "none";
                tile.style.transform =
                  directionMap[dir] || "translate(0, 0)";
                void tile.offsetHeight; // force reflow
                tile.style.transition = "";
                tile.style.transform = "translate(0%, 0%)";
                item.setAttribute("data-status", `enter-${dir}`);
              });

              item.addEventListener("mouseleave", (e) => {
                const event = e as MouseEvent;
                const dir = getDirection(event, item as HTMLElement, type);
                item.setAttribute("data-status", `leave-${dir}`);
                tile.style.transform =
                  directionMap[dir] || "translate(0, 0)";
              });
            });

          function getDirection(event: MouseEvent, el: HTMLElement, type: string) {
            const {
              left,
              top,
              width: w,
              height: h,
            } = el.getBoundingClientRect();
            const x = event.clientX - left;
            const y = event.clientY - top;

            if (type === "y") return y < h / 2 ? "top" : "bottom";
            if (type === "x") return x < w / 2 ? "left" : "right";

            const distances: Record<string, number> = {
              top: y,
              right: w - x,
              bottom: h - y,
              left: x,
            };

            return Object.entries(distances).reduce((a, b) =>
              a[1] < b[1] ? a : b
            )[0];
          }
        });
    }

    initDirectionalListHover();
  }, [projects]);

  return (
    <div
      data-directional-hover
      data-type='y'
      className='directional-list'
    >
      <div className='directional-list__collection'>
        <div className='directional-list__list'>
          {projects.map((project, i) => (
            <a
              key={project.id}
              data-directional-hover-item
              href="#"
              onClick={(e) => e.preventDefault()}
              className='directional-list__item relative cursor-pointer'
              onMouseEnter={(e) => {
                setHoveredIndex(i);
                setHoveredImage(project.image || null);
                setCursorPos({
                  x: e.clientX + 20,
                  y: e.clientY - 125,
                });
                if (audioRef.current) {
                  audioRef.current.currentTime = 0;
                  audioRef.current.play().catch(() => {});
                }
              }}
              onMouseMove={(e) =>
                setCursorPos({
                  x: e.clientX + 20,
                  y: e.clientY - 125,
                })
              }
              onMouseLeave={() => {
                setHoveredIndex(null);
                setHoveredImage(null);
              }}
            >
              <div
                data-directional-hover-tile
                className='directional-list__hover-tile'
              ></div>
              <div className='directional-list__border is--item'></div>
              <div className='directional-list__col-award pl-4'>
                <motion.p
                  className='direcitonal-list__p'
                  initial={{ x: 0 }}
                  animate={{ x: hoveredIndex === i ? 10 : 0 }}
                  transition={{ ease: "linear", duration: 0.1 }}
                >
                  {project.title}
                </motion.p>
              </div>
              <div className='hidden lg:block directional-list__col-client'>
                <p className='direcitonal-list__p'>
                  {project.category}
                </p>
              </div>
              <div className='directional-list__col-year pr-4'>
                <motion.p
                  className='direcitonal-list__p text-right'
                  initial={{ x: 0 }}
                  animate={{ x: hoveredIndex === i ? -10 : 0 }}
                  transition={{ ease: "linear", duration: 0.1 }}
                >
                  {project.year}
                </motion.p>
              </div>
            </a>
          ))}
        </div>
      </div>

      <div className='directional-list__border'></div>
      {hoveredImage && (
        <div
          className='pointer-events-none hidden sm:block fixed z-[9999] w-75 shadow-2xl rounded-lg overflow-hidden'
          style={{
            top: `${cursorPos.y}px`,
            left: `${cursorPos.x}px`,
            transform: 'translate(0, -50%)'
          }}
        >
          <img
            src={hoveredImage}
            alt="Project preview"
            className='w-full h-auto object-cover'
          />
        </div>
      )}
    </div>
  );
};

export default HoverList;
