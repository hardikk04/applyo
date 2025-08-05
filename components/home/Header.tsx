"use client";

import Link from "next/link";

interface HeaderProps {
  data: {
    backdrop_path?: string;
    profile_path?: string;
    name?: string;
    title?: string;
    original_name?: string;
    original_title?: string;
    overview?: string;
    release_date?: string;
    media_type?: string;
  };
}

const Header = ({ data }:HeaderProps) => {
  const imagePath =
    data?.backdrop_path || data?.profile_path
      ? `https://image.tmdb.org/t/p/original/${data.backdrop_path || data.profile_path}`
      : "";

  const title =
    data?.name || data?.title || data?.original_name || data?.original_title || "Untitled";

  const overview = data?.overview
    ? data.overview.slice(0, 200)
    : "No description available.";

  return (
    <div
      className="w-full h-[60vh] max-sm:mt-[4vw] p-[5%] flex flex-col justify-end items-start bg-center bg-cover"
      style={{
        backgroundImage: `linear-gradient(rgba(1,0,0,0.3), rgba(1,0,0,0.5), rgba(1,0,0,0.6)), url(${imagePath})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div className="text-white w-[70%] max-sm:w-full">
        <h1 className="text-5xl sm:text-3xl font-bold text-zinc-100">{title}</h1>

        <p className="mt-3 text-zinc-300 text-xl max-sm:text-lg">
          {overview}
          {data?.overview && (
            <Link href="#" className="text-blue-500 text-sm ml-1">
              more...
            </Link>
          )}
        </p>

        <div className="flex gap-4 mt-3 text-zinc-300 text-sm max-sm:text-xs">
          <p className="flex items-center gap-2">
            <i className="ri-megaphone-fill text-yellow-500"></i>
            {data?.release_date || "Soon..."}
          </p>

          {data?.media_type && (
            <p className="flex items-center gap-2">
              <i className="ri-album-fill text-yellow-500"></i>
              {data.media_type.toUpperCase()}
            </p>
          )}
        </div>

        <Link
          href="#"
          className="inline-block mt-5 px-5 py-3 rounded-md bg-[#6556CD] hover:bg-[#4e45c0] duration-300"
        >
          Watch Trailer
        </Link>
      </div>
    </div>
  );
};

export default Header;
