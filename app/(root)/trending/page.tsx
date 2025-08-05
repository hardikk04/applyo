"use client";
import React, { useEffect, useState } from "react";
import axios from "@/utils/axios";
import InfiniteScroll from "react-infinite-scroll-component";
import Link from "next/link";
import Topnav from "@/components/shared/Topnav";
import Dropdown from "@/components/shared/Dropdown";
import Cards from "@/components/shared/Cards";
import Loading from "@/components/shared/Loading";

interface TrendingItem {
  id: number;
  title?: string;
  name?: string;
  original_title?: string;
  original_name?: string;
  media_type?: string;
  backdrop_path?: string;
  poster_path?: string;
  profile_path?: string;
  overview?: string;
  release_date?: string;
}

const Trending = () => {
  const [category, setCategory] = useState("all");
  const [duration, setDuration] = useState("day");
  const [trendingData, setTrendingData] = useState<TrendingItem[]>([]);
  const [page, setPage] = useState<number>(1);

  const getTrending = async () => {
    try {
      const { data } = await axios.get(
        `/trending/${category.toLowerCase()}/${duration.toLowerCase()}?page=${page}`
      );
      setTrendingData((prev) => [...prev, ...data.results]);
      setPage((prev) => prev + 1);
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  useEffect(() => {
    setTrendingData([]);
    getTrending();
  }, [category]);

  return trendingData.length > 0 ? (
    <div className="p-[2vw] w-full bg-[#1f1e24]">
      <div className="flex justify-between items-center max-sm:flex-col max-sm:items-start max-sm:gap-[2vw] max-md:flex-col max-md:items-start max-md:gap-[2vw]">
        <div className="flex text-2xl items-center text-zinc-500 gap-2 font-bold">
          <Link
            href={"/"}
            className="cursor-pointer ri-arrow-left-line hover:text-[#6556cd]"
          ></Link>
          <h2 className="uppercase text-2xl">Trending</h2>
        </div>
        <Topnav />
        <div className="flex gap-4 max-sm:flex-col max-sm:pb-[2vw]">
          <Dropdown
            title="Category"
            option={["all", "tv", "movie"]}
            handleCategory={setCategory}
          />
          <Dropdown
            title="Duration"
            option={["day", "week"]}
            handleCategory={setDuration}
          />
        </div>
      </div>

      <InfiniteScroll
        dataLength={trendingData.length}
        next={getTrending}
        hasMore={true}
        loader={<h1>Loading...</h1>}
      >
        <Cards data={trendingData} />
      </InfiniteScroll>
    </div>
  ) : (
    <div className="w-full h-screen bg-[#1f1e24] flex">
      <Loading />
    </div>
  );
};

export default Trending;
