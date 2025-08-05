"use client";
import Image from "next/image";
import React from "react";

interface MovieItem {
  id: number;
  name?: string;
  title?: string;
  original_name?: string;
  original_title?: string;
  backdrop_path?: string;
  poster_path?: string;
  media_type?: string;
  profile_path?: string;
}

interface CardsProps {
  data: MovieItem[];
}

const Cards = ({ data }: CardsProps) => {
  return (
    <div className="py-[2vw] flex flex-wrap justify-center gap-[1vw] max-sm:gap-[3vw]">
      {data.map((trending, index) => (
        <div
          key={index}
          className="card w-[18%] max-sm:w-[100%] max-md:w-[49%] h-full shrink-0 rounded-md overflow-hidden bg-zinc-800"
        >
          <Image
            height={500}
            width={500}
            className="h-[30vh] w-full object-cover rounded-md"
            src={
              trending.backdrop_path || trending.profile_path
                ? `https://image.tmdb.org/t/p/original/${
                    trending.backdrop_path ||
                    trending.poster_path ||
                    trending.profile_path
                  }`
                : "https://static.vecteezy.com/system/resources/thumbnails/009/292/244/small/default-avatar-icon-of-social-media-user-vector.jpg"
            }
            alt="poster"
          />
          <div className="h-[40%] p-3 flex justify-between items-center">
            <h3 className="text-xl font-bold text-zinc-100 line-clamp-1">
              {trending.name ||
                trending.title ||
                trending.original_name ||
                trending.original_title}
            </h3>

            <span className="inline-block text-white px-2 py-1 rounded-md bg-[#6556CD] hover:bg-[#4e45c0] duration-300">
              {trending.media_type}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cards;
