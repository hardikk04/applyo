"use client";
import React, { useEffect, useState } from "react";
import axios from "@/utils/axios";
import InfiniteScroll from "react-infinite-scroll-component";
import Link from "next/link";
import Topnav from "@/components/shared/Topnav";
import Dropdown from "@/components/shared/Dropdown";
import Cards from "@/components/shared/Cards";
import Loading from "@/components/shared/Loading";

// Components

interface PopularItem {
  id: number;
  title?: string;
  name?: string;
  original_title?: string;
  original_name?: string;
  overview?: string;
  poster_path?: string;
  backdrop_path?: string;
  profile_path?: string;
  media_type?: string;
  release_date?: string;
}

const Popular = () => {
  const [category, setCategory] = useState("movie");
  const [popularData, setPopularData] = useState<PopularItem[]>([]);
  const [page, setPage] = useState<number>(1);

  const getPopular = async () => {
    try {
      const { data } = await axios.get(
        `${category.toLowerCase()}/popular?page=${page}`
      );

      setPopularData((prev) => [...prev, ...data.results]);
      setPage((prev) => prev + 1);
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  useEffect(() => {
    setPopularData([]);
    getPopular();
  }, [category]);

  return popularData.length > 0 ? (
    <div className="p-[2vw] w-full bg-[#1f1e24]">
      <div className="flex justify-between items-center max-sm:flex-col max-sm:items-start max-sm:gap-[2vw] max-md:flex-col max-md:items-start max-md:gap-[2vw]">
        <div className="flex text-2xl items-center text-zinc-500 gap-2 font-bold">
          <Link
            href={"/"}
            className="cursor-pointer ri-arrow-left-line hover:text-[#6556cd]"
          ></Link>
          <h2 className="uppercase text-2xl">Popular</h2>
        </div>
        <Topnav />
        <div className="flex gap-4">
          <Dropdown
            title="Category"
            option={["tv", "movie"]}
            handleCategory={setCategory}
          />
        </div>
      </div>

      <InfiniteScroll
        dataLength={popularData.length}
        next={getPopular}
        hasMore={true}
        loader={<h1>Loading...</h1>}
      >
        <Cards data={popularData} />
      </InfiniteScroll>
    </div>
  ) : (
    <div className="w-full h-screen bg-[#1f1e24] flex">
      <Loading />
    </div>
  );
};

export default Popular;
