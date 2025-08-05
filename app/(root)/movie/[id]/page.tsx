"use client";
import Sidenav from "@/components/shared/Sidenav";
import Topnav from "@/components/shared/Topnav";
import { useEffect, useState } from "react";
import axios from "@/utils/axios";
import Loading from "@/components/shared/Loading";
import Link from "next/link";
import { useParams } from "next/navigation";
import Cast from "@/components/shared/Cast";

export interface Genre {
  id: number;
  name: string;
}

export interface ProductionCompany {
  id: number;
  logo_path: string | null;
  name: string;
  origin_country: string;
}

export interface ProductionCountry {
  iso_3166_1: string;
  name: string;
}

export interface SpokenLanguage {
  english_name: string;
  iso_639_1: string;
  name: string;
}

export interface MovieDetails {
  adult: boolean;
  backdrop_path: string;
  budget: number;
  genres: Genre[];
  homepage: string;
  id: number;
  imdb_id: string;
  origin_country: string[];
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string;
  production_companies: ProductionCompany[];
  production_countries: ProductionCountry[];
  release_date: string;
  revenue: number;
  runtime: number;
  spoken_languages: SpokenLanguage[];
  status: string;
  tagline: string;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
}

export interface MovieCredits {
  id: number;
  cast: CastMember[];
  crew: CrewMember[];
}

export interface CastMember {
  adult: boolean;
  gender: number | null;
  id: number;
  known_for_department: string;
  name: string;
  original_name: string;
  popularity: number;
  profile_path: string | null;
  cast_id: number;
  character: string;
  credit_id: string;
  order: number;
}

export interface CrewMember {
  adult: boolean;
  gender: number | null;
  id: number;
  known_for_department: string;
  name: string;
  original_name: string;
  popularity: number;
  profile_path: string | null;
  credit_id: string;
  department: string;
  job: string;
}

export default function Movieid() {
  const [headerWallpaper, setHeaderWallpaper] = useState<MovieDetails | null>(
    null
  );
  const [credits, setCredits] = useState<MovieCredits | null>(null);

  const { id } = useParams();

  const getHeaderWallpaper = async () => {
    try {
      const { data } = await axios.get(`/movie/${id}`);
      setHeaderWallpaper(data);
    } catch (error) {
      console.log("ERROR : ", error);
    }
  };
  const getCredits = async () => {
    try {
      const { data } = await axios.get(`/movie/${id}/credits`);
      setCredits(data);
    } catch (error) {
      console.log("ERROR : ", error);
    }
  };

  useEffect(() => {
    getCredits();
    getHeaderWallpaper();
  }, []);

  return headerWallpaper ? (
    <div className="w-full h-screen bg-[#1f1e24] flex">
      <Sidenav />

      <div className="max-sm:w-full max-md:w-full w-[80%] h-full overflow-x-auto">
        <Topnav />
        <div
          className="w-full h-[60vh] max-sm:mt-[4vw] p-[5%] flex flex-col justify-end items-start bg-center bg-cover"
          style={{
            backgroundImage: `linear-gradient(rgba(1,0,0,0.3), rgba(1,0,0,0.5), rgba(1,0,0,0.6)), url(${
              headerWallpaper.backdrop_path
                ? `https://image.tmdb.org/t/p/original/${
                    headerWallpaper.backdrop_path || headerWallpaper.poster_path
                  }`
                : "https://static.vecteezy.com/system/resources/thumbnails/009/292/244/small/default-avatar-icon-of-social-media-user-vector.jpg"
            })`,
          }}
        >
          <div className="text-white w-[70%] max-sm:w-full">
            <h1 className="text-5xl sm:text-3xl font-bold text-zinc-100">
              {headerWallpaper.title}
            </h1>

            <p className="mt-3 text-zinc-300 text-xl max-sm:text-lg">
              {headerWallpaper.overview}
            </p>

            <div className="flex gap-2 pt-2">
              {headerWallpaper.genres.map((d, i) => (
                <span
                  key={i}
                  className="inline-block text-white text-sm px-2 py-1 rounded-md bg-[#ae9b1e] hover:bg-[#4e45c0] duration-300"
                >
                  {d.name}
                </span>
              ))}
            </div>

            <div className="flex gap-4 mt-3 text-zinc-300 text-sm max-sm:text-xs">
              <p className="flex items-center gap-2">
                <i className="ri-megaphone-fill text-yellow-500"></i>
                {headerWallpaper?.release_date || "Soon..."}
              </p>
            </div>

            <Link
              href="#"
              className="inline-block mt-5 px-5 py-3 rounded-md bg-[#6556CD] hover:bg-[#4e45c0] duration-300"
            >
              Watch Trailer
            </Link>
          </div>
        </div>
        <Cast data={credits}></Cast>
      </div>
    </div>
  ) : (
    <div className="w-full h-screen bg-[#1f1e24] flex">
      <Loading />
    </div>
  );
}
