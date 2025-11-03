"use client";
export const dynamic = "force-dynamic";

import Urls from "@/utils/api";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import axios from "axios";
import { UseData } from "@/utils/context";

const GalleryPage = () => {
  const [images, setImages] = useState([]);
  const [data, setData] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [landingLoading, setLandingLoading] = useState(false);
  const { id } = UseData();

  // Fetch Gallery Images by Event ID
  useEffect(() => {
    if (id) {
      const fetchData = async () => {
        try {
          setLoading(true);
          const res = await axios.post(Urls.GETGALLERY, { eventId: id });
          if (res.status === 200) {
            setData(res.data.value?.images || []);
            setTitle(res.data.value?.title || "");
          } else {
            setData([]);
          }
        } catch (err) {
          console.error("Failed to fetch gallery data:", err);
          setData([]);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }
  }, [id]);

  // Fetch Landing Images (when no ID)
  useEffect(() => {
    if (!id) {
      setLandingLoading(true);
      axios
        .get(Urls.GETLANDINGIMAGES)
        .then((response) => {
          setImages(response?.data?.images?.map((img) => img.url) || []);
        })
        .catch((error) => {
          console.error("Failed to fetch landing images:", error);
          setImages([]);
        })
        .finally(() => setLandingLoading(false));
    }
  }, [id]);

  return (
    <section>
      {/* ============= Landing Page Images (No ID) ============= */}
      {!id && (
        <div className="min-h-[750px] flex md:px-20 px-8 py-5">
          {landingLoading ? (
            <div className="flex items-center justify-center w-full">
              <p className="text-gray-500 text-lg">Loading...</p>
            </div>
          ) : images.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
              {images.map((item, i) => (
                <div
                  key={i}
                  className="relative group overflow-hidden rounded-xl h-[200px] shadow-lg"
                >
                  <Image
                    src={item}
                    alt="Gallery_Image"
                    width={300}
                    height={300}
                    className="w-full h-[200px] object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute h-[200px] inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href={item}
                      download
                      className="bg-white text-black px-4 py-2 rounded-lg shadow hover:bg-gray-200 transition"
                    >
                      Download
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center w-full text-center">
              <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                <span className="text-4xl">📷</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-700">
                No Images Available
              </h3>
              <p className="text-gray-500 text-sm mt-1">
                No landing images found at the moment.
              </p>
            </div>
          )}
        </div>
      )}

      {/* ============= Gallery Images (With ID) ============= */}
      {id && (
        <div className="flex flex-col min-h-[700px] md:px-20 px-8 w-full">
          <h2 className="text-3xl m-10 capitalize">{title}</h2>

          {/* Loading State */}
          {loading && (
            <div className="flex items-center justify-center min-h-[500px]">
              <p className="text-gray-500 text-lg">Loading...</p>
            </div>
          )}

          {/* Empty State */}
          {!loading && data.length === 0 && (
            <div className="flex items-center justify-center min-h-[500px] w-full">
              <div className="flex flex-col items-center justify-center text-center">
                <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                  <span className="text-4xl">📷</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-700">
                  No Images Yet
                </h3>
                <p className="text-gray-500 text-sm mt-1">
                  Your gallery looks a little empty right now
                </p>
              </div>
            </div>
          )}

          {/* Gallery Grid */}
          {!loading && data.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 px-5 py-2 max-h-[700px] overflow-scroll lg:grid-cols-4 gap-6 w-full">
              {data.map((items, i) => (
                <div
                  key={i}
                  className="relative group overflow-hidden rounded-xl h-[200px] shadow-lg"
                >
                  <Image
                    src={items?.url}
                    alt="Gallery_Image"
                    width={100}
                    height={100}
                    className="w-full h-[200px] object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute h-[200px] inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href={items?.url}
                      download
                      className="bg-white text-black px-4 py-2 rounded-lg shadow hover:bg-gray-200 transition"
                    >
                      Download
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default GalleryPage;
