"use client";
import Header from "@/components/home/Header";
import HorizontalScroll from "@/components/home/HorizontalScroll";
import Sidenav from "@/components/shared/Sidenav";
import Topnav from "@/components/shared/Topnav";
import { useEffect, useState } from "react";
import axios from "@/utils/axios";
import Loading from "@/components/shared/Loading";

interface TrendingItem {
  id: number;
  title?: string;
  name?: string;
  original_title?: string;
  original_name?: string;
  overview?: string;
  backdrop_path?: string;
  poster_path?: string;
  media_type?: "movie" | "tv" | "person";
  release_date?: string;
  first_air_date?: string;
  vote_average?: number;
}

export default function Home() {
  const [headerWallpaper, setHeaderWallpaper] = useState<TrendingItem | null>(
    null
  );

  const getHeaderWallpaper = async () => {
    try {
      const { data } = await axios.get(`/trending/all/day`);
      setHeaderWallpaper(data.results[Math.floor(Math.random() * 20)]);
    } catch (error) {
      console.log("ERROR : ", error);
    }
  };

  // Fetch wallpaper data on component mount
  useEffect(() => {
    getHeaderWallpaper();
  }, []);

  return headerWallpaper ? (
    <div className="w-full h-screen bg-[#1f1e24] flex">
      <Sidenav />

      <div className="max-sm:w-full max-md:w-full w-[80%] h-full overflow-x-auto">
        <Topnav />
        <Header data={headerWallpaper} />
        <HorizontalScroll />
      </div>
    </div>
  ) : (
    <div className="w-full h-screen bg-[#1f1e24] flex">
      <Loading />
    </div>
  );
}
