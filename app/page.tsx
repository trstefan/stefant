import { Header } from "@/components/Header";
import { About } from "@/components/About/About";
import { Services } from "@/components/Services/Services";
import Work from "@/components/Work/Work";

export default function Home() {
  return (
    <div className="h-full w-full">
      <Header />
      <div className="flex h-[calc(100vh-48px)] flex-col justify-center lg:grid grid-cols-12 gap-5 lg:items-center w-full">
        <div className="leading-[110%] pb-[10%] text-[24px] md:text-[32px] col-start-2 col-span-5 flex flex-col">
          <div className="flex flex-col">
            <span className="whitespace-nowrap">Creating web experiences</span>
            <span className="text-zinc-400">for mission-driven brands.</span>
          </div>
          <a
            href="#work"
            className="see-work-btn text-base mt-5 rounded-full border border-black px-4 py-2 w-fit cursor-pointer"
          >
            <span className="see-work-btn-text">See my work</span>
          </a>
        </div>
        <div className="col-start-7 col-span-5 aspect-5/3 flex flex-col"></div>
      </div>
      <Work />
      <Services />
      <About />
    </div>
  );
}
