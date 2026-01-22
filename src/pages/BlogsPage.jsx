import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getBlogs, getBlogById } from "../api/blogApi";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function BlogsPage() {
  const [selectedId, setSelectedId] = useState(null);

  // Fetch blogs
  const { data: blogs, isLoading, error } = useQuery({
    queryKey: ["blogs"],
    queryFn: getBlogs,
  });

  // Fetch selected blog
  const { data: blog, isLoading: blogLoading } = useQuery({
    queryKey: ["blog", selectedId],
    queryFn: () => getBlogById(selectedId),
    enabled: !!selectedId,
  });

  if (isLoading) return <p className="p-6">Loading blogs...</p>;
  if (error) return <p className="p-6 text-red-500">Failed to load blogs</p>;

  return (
    <>
      {/* NAVBAR */}
      <Navbar />

      {/* BACK TO HOME */}
      <div className="max-w-7xl mx-auto px-6 mt-6">
        <Link
          to="/"
          className="text-sm font-medium text-gray-600 hover:text-indigo-600"
        >
          ← Back to Home
        </Link>
      </div>

      {/* PAGE CONTENT */}
      <div className="max-w-2xl mx-auto px-6 py-12">
        <h1 className="text-20xl font-bold text-center mb-5">
           Blogs
        </h1>

        {/* BLOG GRID – 4 IN ONE ROW */}
        <div className="grid grid-cols-4 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {blogs.map((b) => (
            <div
              key={b.id}
              onClick={() => {
                setSelectedId(b.id);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="
                bg-white rounded-10xl shadow-md
                hover:shadow-xl transition
                hover:-translate-y-1 cursor-pointer
                overflow-hidden
              "
            >
              {/* IMAGE */}
              <div className="relative">
                <img
                  src={b.coverImage}
                  alt={b.title}
                  className="
                    w-[80%] h-4 object-cover
                    transition-transform duration-500
                    hover:scale-80
                  "
                />
                {/* DATE */}
                <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded-md">
                  {new Date(b.date).toLocaleDateString()}
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-4">
                <h3 className="text-sm font-semibold text-gray-900 capitalize">
                  {b.title}
                </h3>

                <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                  {b.description}
                </p>

                
              </div>
            </div>
          ))}
        </div>

        {/* BLOG DETAILS */}
        {selectedId && (
          <div className="max-w-2xl mx-auto mt-16 bg-white rounded-2xl shadow-lg p-8">
            {blogLoading && <p>Loading blog...</p>}

            {blog && (
              <>
                <img
                  src={blog.coverImage}
                  alt="cover"
                  className="w-[40%] h-50 object-cover rounded-xl mb-6"
                />

                <h2 className="text-3xl font-bold mb-2">
                  {blog.title}
                </h2>

                <p className="text-sm text-gray-500 mb-6">
                  {new Date(blog.date).toLocaleDateString()} ·{" "}
                  {Array.isArray(blog.category)
                    ? blog.category.join(", ")
                    : blog.category}
                </p>

                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {blog.content}
                </p>
              </>
            )}
          </div>
        )}
      </div>
       <Footer />
    </>
  );
}
