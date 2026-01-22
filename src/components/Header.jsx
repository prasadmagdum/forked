import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const images = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7Gfel-AapoSZTh5Lnp4WWv4lypUWN7wbqZg&s",
  "https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg",
  "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg",
];

export default function Header() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!paused) {
      intervalRef.current = setInterval(() => {
        setIndex((prev) => (prev + 1) % images.length);
      }, 3500);
    }
    return () => clearInterval(intervalRef.current);
  }, [paused]);

  return (
    <header
      className="relative w-full h-[460px] overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* BACKGROUND IMAGES */}
      {images.map((img, i) => (
        <img
          key={i}
          src={img}
          alt="Blog background"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/50" />

      {/* CENTER CONTENT */}
      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto w-full max-w-4xl text-center px-6 text-white">

          <span className="inline-block mb-4 px-4 py-1 text-xs font-semibold bg-indigo-600 rounded-full">
            PM Blog · Blog Platform
          </span>

          <h1 className="text-3xl md:text-5xl font-bold">
            Learn. Share. Grow.
          </h1>

          <p className="mt-4 text-lg text-gray-200">
            Explore expert blogs on technology, finance, and career growth.
            Create and share your knowledge with the community.
          </p>

          {/* CREATE BLOG BUTTON */}
          <div className="mt-2 flex justify-center">
            <button type="button" onClick={() => navigate("/create-blog")}
            className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700
                text-white font-semibold rounded-xl
                shadow-lg
                animate-pulse hover:animate-none
                transition-all duration-300
              "
            >
              Create Blog
            </button>

          </div>

        </div>
      </div>

      {/* SLIDER INDICATORS */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2.5 w-2.5 rounded-full transition-all ${
              i === index ? "bg-white scale-125" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </header>
  );
}
