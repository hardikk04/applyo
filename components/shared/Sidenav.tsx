import gsap from "gsap";
import Link from "next/link";
import React from "react";

const Sidenav = () => {
  return (
    <div className="w-[20%] sidenav max-sm:left-[-100%] max-sm:absolute max-sm:bg-[#1f1e24] max-sm:w-[60%]  max-md:left-[-100%] max-md:absolute max-md:bg-[#1f1e24] max-md:w-[60%] z-[1] h-full border-r-[1px] border-gray-600 p-5 pl-[1.5vw]">
      <div className="w-full flex justify-between">
        <Link href={"/"} className="text-2xl text-white font-bold">
          <i className="ri-tv-2-fill text-[#6556cd]"></i> APPLYO TV
        </Link>
        <i
          onClick={() => {
            gsap.to(".sidenav", {
              left: "-100%",
              duration:.5
            });
          }}
          className="md:hidden ri-close-large-line text-2xl text-white cursor-pointer"
        ></i>
      </div>
      <nav>
        <h3 className="text-white font-semibold mt-[2vw] mb-[1vw] text-xl">
          New Feeds
        </h3>
        <ul>
          <li>
            <Link
              href={`/trending`}
              className="font-medium block text-lg p-5 hover:bg-[#6556cd] hover:text-white text-gray-500"
            >
              <i className="ri-fire-fill "></i> Trending
            </Link>
          </li>
          <li>
            <Link
              href="/popular"
              className="font-medium block text-lg p-5 hover:bg-[#6556cd] hover:text-white text-gray-500"
            >
              <i className="ri-sparkling-2-fill "></i> Popular
            </Link>
          </li>
          <li>
            <Link
              href="/movie"
              className="font-medium block text-lg p-5 hover:bg-[#6556cd] hover:text-white text-gray-500"
            >
              <i className="ri-movie-2-ai-fill"></i> Movies
            </Link>
          </li>
          <li>
            <Link
              href="/tv"
              className="font-medium block text-lg p-5 hover:bg-[#6556cd] hover:text-white text-gray-500"
            >
              <i className="ri-tv-2-fill "></i> Tv Shows
            </Link>
          </li>
        </ul>
      </nav>
      <hr className="opacity-30" />
      <nav>
        <h3 className="text-white font-semibold mt-[2vw] mb-[1vw] text-xl">
          Website Information
        </h3>
        <ul>
          <li>
            <Link
              href={"#"}
              className="font-medium block text-lg p-5 hover:bg-[#6556cd] hover:text-white text-gray-500"
            >
              <i className="ri-information-fill "></i> About AP
            </Link>
          </li>
          <li>
            <Link
              href={"#"}
              className="font-medium block text-lg p-5 hover:bg-[#6556cd] hover:text-white text-gray-500"
            >
              <i className="ri-phone-fill "></i> Contact Us
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidenav;
