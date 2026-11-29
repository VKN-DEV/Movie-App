import { Info, Play } from "lucide-react";
import { HERO_IMAGE } from "../constants";

const HeroSection = () => {
  return (
    <>
      <section className="h-[70vh] min-h-125 overflow-hidden relative w-full">
        <div className="absolute inset-0">
          <img
            className="w-full h-full object-cover object-top"
            src={HERO_IMAGE}
            alt="Hero Image"
          />
          <div className="absolute inset-0 bg-linear-to-r from-bunker via-bunker/70  to-transparent" />
          <div className="absolute inset-0 bg-linear-to-t from-bunker via-transparent/70  to-bunker/40" />
        </div>
        <div className="px-6 pb-16 flex h-full items-end max-w-7xl mx-auto">
          <div className="relative max-w-lg flex flex-col gap-1 items-center">
            <span className="uppercase rounded-lg bg-buttercup px-2 py-0.5 text-xs font-bold tracking-wider text-bunker self-start">
              Featured
            </span>
            <h2 className="text-6xl font-bold leading-tight text-concrete self-start">
              Inception
            </h2>
            <p className="text-alto leading-relaxed text-base">
              A thief who steals corporate secrets through the use of
              dream-sharing technology is given the inverse task of planting an
              idea into the mind of a C.E.O.
            </p>
            <div className="flex self-start gap-3 text-sm text-waterloo">
              <span className="font-semibold text-buttercup">★ 8.8</span>
              <span>•</span>
              <span>2010</span>
              <span>•</span>
              <span>Sci-Fi</span>
            </div>
            <div className="flex self-start gap-3 mt-6">
              <button className="bg-buttercup flex items-center justify-center font-semibold text-sm px-6 py-2 rouded-lg gap-2 py-3 cursor-pointer">
                <Play className="w-5 h-5 fill-bunker" />
                Play Now
              </button>
              <button className="bg-shark-light flex items-center justify-center font-semibold text-sm px-6 py-2 rouded-lg gap-2 py-3 cursor-pointer text-alto">
                <Info className="w-5 h-5" />
                More Info
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default HeroSection;
