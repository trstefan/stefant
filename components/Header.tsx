"use client";

import Link from "next/link";
import { useState, useEffect, useRef, type MouseEvent } from "react";

export const Header = () => {
  const [isVisible, setIsVisible] = useState(true);

  const lastScrollY = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setIsVisible(false); // scrolling down
      } else if (currentScrollY < lastScrollY.current) {
        setIsVisible(true); // scrolling up
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      style={{ fontWeight: 500, mixBlendMode: "difference", color: "white" }}
      className={`header-footer-text z-50 flex justify-between w-full fixed top-0 left-0 right-0 px-5 py-5 transition-all ease-in-out duration-500 ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "-translate-y-[150%] opacity-0 lg:-translate-y-full lg:opacity-100"
      }`}
    >
      <h1>Stefan Traciu</h1>

      <nav className="flex gap-2">
        <div className="headerLink">
          <SmoothLink href="#work">Work</SmoothLink>
        </div>
        <div className="headerLink">
          <SmoothLink href="#services">Services</SmoothLink>
        </div>
        <div className="headerLink">
          <SmoothLink href="https://stef-playground.vercel.app/">
            Playground
          </SmoothLink>
        </div>

        <div className="headerLink">
          <a href="mailto:stefantraciu20@gmail.com">Contact</a>
        </div>
      </nav>
    </div>
  );
};

/* ------------------------------------------ */
/* SmoothLink Component (Typed & Safe)        */
/* ------------------------------------------ */

interface SmoothLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  target?: string;
  children: React.ReactNode;
}

const SmoothLink = ({ href, children, target, ...props }: SmoothLinkProps) => {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (typeof window === "undefined") return;

    if (href.startsWith("#")) {
      e.preventDefault();
      const targetElement = document.querySelector(href);

      // Only trigger smooth scroll if Lenis is defined
      // Only trigger smooth scroll if Lenis is defined, otherwise fallback to native smooth scroll
      if (targetElement) {
        if ((window as any).lenis) {
          (window as any).lenis.scrollTo(targetElement, {
            duration: 1.5,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          });
        } else {
          targetElement.scrollIntoView({ behavior: "smooth" });
        }
      }
    }
  };

  // Normal external or target="_blank" links
  if (target || !href.startsWith("#")) {
    return (
      <Link href={href} target={target} {...props}>
        {children}
      </Link>
    );
  }

  // Smooth scrolling internal anchor link
  return (
    <Link href={href} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
};
