import React from "react";

export const About = () => {
  return (
    <div className="relative section-padding" id="about">
      <h3 className="eyebrow eyebrow-light">About</h3>
      <div className="grid grid-cols-12 gap-5 w-full">
        <div className="md:col-span-5 col-span-12"></div>
        <h1 className="h1 md:col-start-7 md:col-span-6 col-start-1 col-span-12">
          I&apos;m a <span className="underline">web developer</span> who loves{" "}
          <span className="underline">design and motion</span>.
          <br />
          <br />I build <span className="underline">websites</span> that look
          great and work smoothly, turning ideas into real{" "}
          <span className="underline">experiences</span> through creativity and{" "}
          <span className="underline">attention to detail.</span>
          <br />
          <br />I enjoy combining design and code to bring ideas to life in new
          and exciting ways.
        </h1>
      </div>
    </div>
  );
};
