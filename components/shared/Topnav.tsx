"use client";

import axios from "@/utils/axios";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";

interface TMDBSearchResult {
  id: number;
  backdrop_path?: string;
  profile_path?: string;
  title?: string;
  name?: string;
  original_name?: string;
  original_title?: string;
  media_type?: string;
  first_air_date?: string;
}

const Topnav = () => {
  const [query, setQuery] = useState<string>("");
  const [searchedData, setSearchedData] = useState<TMDBSearchResult[] | null>(
    null
  );

  useEffect(() => {
    if (query.trim()) {
      const getSearches = async () => {
        try {
          const { data } = await axios.get(`/search/multi?query=${query}`);
          setSearchedData(data.results);
        } catch (error) {
          console.error("ERROR : ", error);
        }
      };
      getSearches();
    } else {
      setSearchedData(null);
    }
  }, [query]);

  return (
    <div className="w-full flex justify-center items-center text-zinc-200 pt-[1vw] relative pb-[1vw]">
      <i
        onClick={() => {
          gsap.to(".sidenav", {
            left: "0",
            duration: 0.5,
          });
        }}
        className="md:hidden ri-menu-2-line text-2xl absolute left-2 cursor-pointer"
      ></i>

      <i className="ri-search-line text-2xl"></i>

      <input
        className="w-1/2 bg-transparent ml-[1vw] text-zinc-200 text-xl outline-none"
        placeholder="Search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        type="text"
      />

      {query && (
        <i
          onClick={() => setQuery("")}
          className="cursor-pointer ri-close-large-fill text-2xl"
        ></i>
      )}

      <div className="w-1/2 max-md:w-full max-sm:w-full max-h-[50vh] max-sm:max-h-[80vh] max-md:max-h-[80vh] absolute top-[110%] bg-zinc-300 rounded-md overflow-auto z-10">
        {searchedData &&
          searchedData.map((recommend, index) => (
            <Link
              key={index}
              href={`/${recommend.media_type}/${recommend.id}`} // Example route
              className="p-10 py-6 w-full bg-gray-400 border-b-2 border-zinc-200 hover:text-black hover:bg-gray-500 duration-300 rounded-md flex items-center gap-[2vw]"
            >
              <Image
                height={500}
                width={500}
                className="h-[5vw] w-[8vw] max-md:w-[12vw] max-md:h-[12vw] object-cover"
                src={
                  recommend.backdrop_path || recommend.profile_path
                    ? `https://image.tmdb.org/t/p/original/${
                        recommend.backdrop_path || recommend.profile_path
                      }`
                    : "https://static.vecteezy.com/system/resources/thumbnails/009/292/244/small/default-avatar-icon-of-social-media-user-vector.jpg"
                }
                alt="IMG"
              />
              <div>
                <span className="text-xl">
                  {recommend.title ||
                    recommend.name ||
                    recommend.original_name ||
                    recommend.original_title}
                </span>
                <p>
                  Type : <span>{recommend.media_type || "All"}</span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="font-bold">Date of release :</span>
                  {recommend.first_air_date || "Soon..."}
                </p>
              </div>
            </Link>
          ))}
      </div>
    </div>
  );
};

export default Topnav;
