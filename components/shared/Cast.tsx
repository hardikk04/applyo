import Image from "next/image";
import Link from "next/link";
import React from "react";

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

const Cast = ({ data }: { data: MovieCredits | null }) => {
  return (
    <div className="w-full text-white">
      <div className="p-5 flex justify-between items-center">
        <h2 className="uppercase text-2xl font-bold">Caste</h2>
      </div>

      <div className="w-full flex gap-[1vw] pl-5 overflow-x-auto pb-[1vw] max-sm:pb-[4vw]">
        {data && data.cast.map((trending, index) => {
          const imagePath = trending.profile_path;

          const title = trending.name || trending.original_name || "Untitled";

          return (
            <div
              key={index}
              className="card w-[20%] max-sm:w-[80%] max-md:w-[50%] h-full shrink-0 rounded-md overflow-hidden bg-zinc-800"
            >
              <Link href={`/movie/${trending.id}`}>
                <Image
                  height={500}
                  width={500}
                  className="w-full object-cover rounded-md h-[30vh]"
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

                <div className="flex items-center gap-2 mt-2">
                  <span>Role: </span>{" "}
                  <span className="inline-block text-white px-2 py-1 rounded-md bg-[#6556CD] hover:bg-[#4e45c0] duration-300">
                    {trending.character || "Sidekick"}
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

export default Cast;
