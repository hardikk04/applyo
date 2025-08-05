"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import axios from "@/utils/axios";
import Dropdown from "../shared/Dropdown";

interface TrendingItem {
  id: number;
  backdrop_path?: string;
  poster_path?: string;
  profile_path?: string;
  title?: string;
  name?: string;
  original_title?: string;
  original_name?: string;
  overview?: string;
  known_for_department?: string;
  release_date?: string;
  media_type?: string;
}

const HorizontalScroll = () => {
  const [trendingData, setTrendingData] = useState<TrendingItem[] | null>(null);
  const [category, setCategory] = useState<string>("all");

  useEffect(() => {
    const getTrending = async () => {
      try {
        const { data } = await axios.get(
          `/trending/${category.toLowerCase()}/day`
        );
        setTrendingData(data.results);
      } catch (error) {
        console.error("ERROR : ", error);
      }
    };
    getTrending();
  }, [category]);

  if (!trendingData) return null;

  return (
    <div className="w-full text-white">
      <div className="p-5 flex justify-between items-center">
        <h2 className="uppercase text-2xl font-bold">Trending</h2>
        <Dropdown
          title="Filter"
          option={["all", "tv", "movie"]}
          handleCategory={setCategory}
        />
      </div>

      <div className="w-full flex gap-[1vw] pl-5 overflow-x-auto pb-[1vw] max-sm:pb-[4vw]">
        {trendingData.map((trending, index) => {
          const imagePath =
            trending.backdrop_path ||
            trending.poster_path ||
            trending.profile_path;

          const title =
            trending.name ||
            trending.title ||
            trending.original_name ||
            trending.original_title ||
            "Untitled";

          const description = trending.known_for_department
            ? trending.known_for_department
            : trending.overview?.slice(0, 60) || "";

          return (
            <div
              key={index}
              className="card w-[20%] max-sm:w-[80%] max-md:w-[50%] h-full shrink-0 rounded-md overflow-hidden bg-zinc-800"
            >
              <Link href={`/movie/${trending.id}`}>
                <Image
                  height={500}
                  width={500}
                  className="w-full object-cover rounded-md h-[20vh]"
                  src={
                    imagePath
                      ? `https://image.tmdb.org/t/p/original/${imagePath}`
                      : "https://static.vecteezy.com/system/resources/thumbnails/009/292/244/small/default-avatar-icon-of-social-media-user-vector.jpg"
                  }
                  alt={title}
                />
              </Link>

              <div className="p-3">
                <h3 className="text-xl font-bold text-zinc-100 line-clamp-1">
                  {title}
                </h3>

                {description && (
                  <p className="mt-3 text-zinc-300 text-xl max-sm:hidden">
                    {description}
                    <Link href="#" className="text-blue-500 text-sm ml-1">
                      more...
                    </Link>
                  </p>
                )}

                <div className="flex justify-between items-end">
                  <p className="flex gap-2 mt-2 max-sm:mt-2">
                    <i className="ri-megaphone-fill text-yellow-500"></i>
                    {trending.release_date || "Soon..."}
                  </p>

                  <span className="inline-block text-white px-2 py-1 rounded-md bg-[#6556CD] hover:bg-[#4e45c0] duration-300">
                    {trending.media_type}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HorizontalScroll;
