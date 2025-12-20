import { Header } from "@/components/Header";
import { About } from "@/components/About/About";
import { Services } from "@/components/Services/Services";
import Work from "@/components/Work/Work";
import MasonryColumn from "@/components/MasonryColumn";
import { MasonryItem } from "@/types";

const MOCK_DATA: MasonryItem[] = [
  {
    id: "1",
    imageUrl: "https://picsum.photos/600/800",
    title: "Minimalist Architecture",
    category: "Design",
    height: 400,
  },
  {
    id: "2",
    imageUrl: "https://picsum.photos/600/500",
    title: "Urban Flow",
    category: "Branding",
    height: 250,
  },
  {
    id: "3",
    imageUrl: "https://picsum.photos/600/700",
    title: "Tactile Textiles",
    category: "Identity",
    height: 350,
  },
  {
    id: "4",
    imageUrl: "https://picsum.photos/600/900",
    title: "Future Living",
    category: "Strategy",
    height: 450,
  },
  {
    id: "5",
    imageUrl: "https://picsum.photos/600/600",
    title: "Digital Nomad",
    category: "Digital",
    height: 300,
  },
  {
    id: "6",
    imageUrl: "https://picsum.photos/600/850",
    title: "Organic Matter",
    category: "Product",
    height: 425,
  },
  {
    id: "7",
    imageUrl: "https://picsum.photos/600/400",
    title: "Neon Shadows",
    category: "Motion",
    height: 200,
  },
  {
    id: "8",
    imageUrl: "https://picsum.photos/600/750",
    title: "Concrete Dreams",
    category: "Design",
    height: 375,
  },
];

export default function Home() {
  const col1 = MOCK_DATA.slice(0, 4);
  const col2 = MOCK_DATA.slice(4, 8);
  return (
    <div className="h-full w-full">
      <Header />

      {/* Hero Section */}
      <div className="flex flex-col lg:grid lg:grid-cols-12 gap-0 lg:gap-5 min-h-screen lg:items-center w-full pt-24 pb-24 lg:pt-0">
        {/* Text Content */}
        <section className="w-full lg:col-start-2 lg:col-span-5 flex flex-col  px-0 ">
          <div className="flex flex-col leading-[110%] pb-[10%] text-[24px] md:text-[32px] col-start-2 col-span-5 flex flex-col ">
            <span className="whitespace-nowrap">Creating web experiences</span>
            <span className="text-zinc-400">for mission-driven brands.</span>
          </div>
          <a
            href="#work"
            className="see-work-btn text-sm sm:text-base mt-6 sm:mt-8 rounded-full border border-black px-5 sm:px-6 py-2.5 sm:py-3 w-fit cursor-pointer inline-block hover:bg-black hover:text-white transition-colors"
          >
            <span className="see-work-btn-text">See my work</span>
          </a>
        </section>

        {/* Masonry Gallery - Hidden on small screens, visible on lg+ */}
        <section className="hidden lg:block lg:col-start-7 lg:col-span-6 h-screen relative overflow-hidden bg-white border-l border-neutral-100">
          <div className="absolute inset-0 grid grid-cols-2 h-full">
            <MasonryColumn items={col1} speed={35} />
            <MasonryColumn items={col2} reverse speed={45} />
          </div>

          {/* Aesthetic vertical fade overlays */}
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white to-transparent pointer-events-none z-10" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none z-10" />
        </section>

        {/* Mobile Gallery - Visible on small screens only */}
        <section className="lg:hidden w-screen -mx-6 sm:-mx-7 h-96 sm:h-[500px] relative overflow-hidden bg-white border-t border-neutral-200 mt-8">
          <div className="absolute inset-0 grid grid-cols-2 h-full gap-2 p-2">
            <MasonryColumn items={col1} speed={40} />
            <MasonryColumn items={col2} reverse speed={50} />
          </div>

          {/* Fade overlays for mobile */}
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white via-white to-transparent pointer-events-none z-10" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white via-white to-transparent pointer-events-none z-10" />
        </section>
      </div>

      {/* Other Sections */}
      <Work />
      <Services />
      <About />
    </div>
  );
}
