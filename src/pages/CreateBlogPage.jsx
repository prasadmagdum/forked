import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBlog } from "../api/blogApi";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { ImagePlus } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function CreateBlogPage() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const [preview, setPreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const mutation = useMutation({
    mutationFn: createBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
      navigate("/");
    },
  });

  // Convert image to Base64
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLoading || !preview) return;

    setIsLoading(true);
    const form = e.target;

    mutation.mutate(
      {
        title: form.title.value,
        description: form.description.value,
        content: form.content.value,
        coverImage: preview,
        category: ["TECH"],
        date: new Date().toISOString(),
      },
      {
        onSettled: () => setIsLoading(false),
      }
    );

    form.reset();
    setPreview(null);
  };

  return (
    <>
  {/* NAVBAR */}
  <Navbar />

  {/* FIXED BACK BUTTON (RIGHT CORNER OF PAGE) */}
  <button
    onClick={() => navigate("/")}
    className="top-24 right-6 z-50
               bg-white/90 backdrop-blur
               px-4 py-2 rounded-lg
               text-sm font-medium text-gray-700
               shadow-md hover:shadow-lg
               transition"
  >
    ← Back to Home
  </button>

  {/* CREATE BLOG FORM */}
  <div
    className="min-h-[calc(100vh-64px)] flex justify-center
               bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-700
               px-4 pt-10 pb-24"
  >
    <form
      onSubmit={handleSubmit}
      className="w-[40%] max-w-2xl bg-white
                 p-8 rounded-2xl shadow-xl text-sm space-y-6"
    >
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold">Create New Blog</h2>
        <p className="text-gray-500 mt-1">Share your knowledge</p>
      </div>

      {/* Title */}
      <div className="flex flex-col gap-1.5">
        <label className="font-medium">Blog Title</label>
        <input
          name="title"
          required
          placeholder="Enter blog title"
          className="w-full rounded-lg border px-3 py-2.5
                     outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Description */}
      <div className="flex flex-col gap-1.5">
        <label className="font-medium">Short Description</label>
        <input
          name="description"
          required
          placeholder="Short summary"
          className="w-full rounded-lg border px-3 py-2.5
                     outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Image Upload */}
      <div className="flex flex-col gap-2">
        <label className="font-medium">Cover Image</label>
        <label
          htmlFor="blog-image"
          className="flex flex-col items-center justify-center
                     border-2 border-dashed rounded-lg p-5
                     cursor-pointer hover:border-indigo-500 transition"
        >
          {preview ? (
            <img
              src={preview}
              alt="Preview"
              className="h-40 w-full object-cover rounded-md"
            />
          ) : (
            <>
              <ImagePlus className="w-7 h-7 text-indigo-600 mb-1" />
              <span className="text-xs text-gray-500">
                Upload cover image
              </span>
            </>
          )}
          <input
            id="blog-image"
            type="file"
            accept="image/*"
            hidden
            required
            onChange={handleImageChange}
          />
        </label>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-1.5">
        <label className="font-medium">Content</label>
        <textarea
          name="content"
          rows="6"
          required
          placeholder="Write your blog content..."
          className="w-full resize-none rounded-lg border px-3 py-2.5
                     outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Actions */}
      <div className="flex items-center pt-2">
        <button
          type="submit"
          disabled={isLoading}
          className="border border-indigo-600 text-indigo-600
                     hover:bg-indigo-600 hover:text-white
                     transition py-2.5 px-7 rounded-lg font-semibold"
        >
          {isLoading ? "Publishing..." : "Publish"}
        </button>
      </div>
    </form>
  </div>

  {/* FOOTER */}
  <Footer />
</>
  );
}
