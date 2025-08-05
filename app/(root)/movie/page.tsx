"use client";

import React, { useEffect, useState } from "react";
import axios from "@/utils/axios";
import InfiniteScroll from "react-infinite-scroll-component";

// Components imports

import Topnav from "@/components/shared/Topnav";
import Dropdown from "@/components/shared/Dropdown";
import Loading from "@/components/shared/Loading";
import Cards from "@/components/shared/Cards";
import Link from "next/link";

interface MovieItem {
  id: number;
  title?: string;
  name?: string;
  original_title?: string;
  original_name?: string;
  poster_path?: string;
  backdrop_path?: string;
  profile_path?: string;
  overview?: string;
  release_date?: string;
  vote_average?: number;
  // Add any other fields from the API you use
}

export default function Movie() {
  const [category, setCategory] = useState("now_playing");
  const [movieData, setMovieData] = useState<MovieItem[]>([]);
  const [page, setPage] = useState(1);

  const getMovie = async () => {
    try {
      const { data } = await axios.get(
        `/movie/${category.toLowerCase()}?page=${page}`
      );
      setMovieData((prev) => [...prev, ...data.results]);
      setPage((prev) => prev + 1);
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  useEffect(() => {
    setMovieData([]);
    getMovie();
  }, [category]);

  return movieData.length > 0 ? (
    <div className="p-[2vw] w-full bg-[#1f1e24]">
      <div className="flex justify-between items-center max-sm:flex-col max-sm:items-start gap-[2vw]">
        <div className="flex items-center text-2xl text-zinc-500 gap-2 font-bold">
          <Link
            href={"/"}
            className="cursor-pointer ri-arrow-left-line hover:text-[#6556cd]"
          ></Link>
          <h2 className="uppercase">Movie</h2>
        </div>
        <Topnav />
        <Dropdown
          title="Category" // Dropdown for category selection
          option={["popular", "top_rated", "upcoming"]}
          handleCategory={setCategory}
        />
      </div>

      <InfiniteScroll
        dataLength={movieData.length}
        next={getMovie} // Fetch next page on scroll
        hasMore={true}
        loader={<h1>Loading...</h1>}
      >
        <Cards data={movieData} />
      </InfiniteScroll>
    </div>
  ) : (
    // Loading Screen
    <div className="w-full h-screen bg-[#1f1e24] flex">
      <Loading />
    </div>
  );
}
