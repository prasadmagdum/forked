import React from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import Title from "./Title";
import { getBlogs } from "../api/blogApi";

const FeaturedSection = () => {
  const navigate = useNavigate();

  const {
    data: blogs = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["blogs"],
    queryFn: getBlogs,
  });

  if (isLoading || error || blogs.length === 0) return null;

  return (
    <div className="flex flex-col items-center py-40 px-6 sm:px-16 lg:px-24 xl:px-32">
      <Title
        title="Featured Blogs"
        subtitle="Insights, stories, and updates from our latest articles"
      />

      <div className="grid grid-cols-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-16">
        {blogs.slice(0, 4).map((blog) => (
          <div
            key={blog.id}
            onClick={() => navigate("/blogs")}
            className="bg-white rounded-8xl shadow-md hover:shadow-xl transition hover:-translate-y-1 cursor-pointer overflow-hidden"
          >
            <img
              src={blog.coverImage}
              alt={blog.title}
              className="w-[90%] h-20 object-cover hover:scale-80"
            />

            <div className="p-4">
              <h3 className="text-sm font-semibold line-clamp-4">
                {blog.title}
              </h3>
              <p className="text-xs text-gray-500 mt-1 line-clamp-3">
                {blog.description}
              </p>
               </div>
          </div>
        ))}
      </div>

      <button
        onClick={() => navigate("/blogs")}
        className="mt-32 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition font-medium"
      >
        Explore all blogs →
      </button>

    </div>
  );
};

export default FeaturedSection;
