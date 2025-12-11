"use client";
import ReadMore from "@/app/common/ReadMore";
import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import React, { useEffect, useState } from "react";

type PostProps = {
  id: number;
  title: string;
  body: string;
};

const SkeletonCard = () => (
  <div className="bg-white p-4 rounded-md shadow-sm w-full animate-pulse">
    <div className="h-4 bg-gray-200 rounded w-1/3 mb-3" />
    <div className="h-3 bg-gray-200 rounded w-3/4" />
  </div>
);

const SkeletonPost = () => (
  <div className="p-4 bg-white rounded-md shadow-sm w-full animate-pulse">
    <div className="h-3 bg-gray-200 rounded w-1/4 mb-3" />
    <div className="h-4 bg-gray-200 rounded w-3/4 mb-4" />
    <div className="h-10 bg-gray-200 rounded w-full" />
  </div>
);
const Dashboard = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const overviewCards = [
    {
      id: 1,
      title: "Get started",
      description:
        "Read our getting started guide to get the most out of your Capitalmind subscription.",
      href: "#",
    },
    {
      id: 2,
      title: "Community",
      description:
        "Join the conversation on our exclusive community on Slack for Capitalmind Premium subscribers.",
      href: "#",
    },
    {
      id: 3,
      title: "Visit website",
      description: "Keep up with our latest content on our website.",
      href: "#",
    },
  ];

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);
        const res = await fetch("https://dummyjson.com/posts");
        if (!res.ok) throw new Error("Network error");
        const data = await res.json();
        setPosts(data.posts || []);
      } catch (err) {
        console.error("Failed to fetch posts:", err);
        setPosts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, []);

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-5">
        <h1 className="font-bold text-2xl">Home</h1>
      </div>
      <div className="flex gap-4">
        {loading
          ? // show 3 skeleton cards while loading
            [1, 2, 3].map((i) => <SkeletonCard key={i} />)
          : overviewCards.map((cards) => {
              return (
                <div
                  key={cards.id}
                  className="bg-white p-4 shadow-md rounded-md w-full"
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <p className="font-bold text-sm text-gray-600">
                        {cards.title}
                      </p>
                      <Link href={cards.href}>
                        <ArrowTopRightOnSquareIcon className="h-5 w-5 text-gray-600" />
                      </Link>
                    </div>

                    <p className="text-sm text-gray-500 line-clamp-2">
                      {cards.description}
                    </p>
                  </div>
                </div>
              );
            })}
      </div>

      <div className="mt-7">
        <h1 className="text-md text-gray-700 font-semibold">Related Posts</h1>
      </div>

      <div className="grid grid-cols-2 gap-8 mt-7">
        {loading
          ? // 6 skeleton posts
            Array.from({ length: 6 }).map((_, i) => <SkeletonPost key={i} />)
          : posts.map((post: PostProps) => {
              return (
                <div
                  key={post.id}
                  className="bg-white p-4 rounded-md shadow-sm"
                >
                  <p className="text-gray-500 text-sm mb-2">27 Aug, 2019</p>
                  <h1 className="text-md text-gray-700 font-bold mb-4">
                    {post.title}
                  </h1>
                  <ReadMore text={post.body} />
                </div>
              );
            })}
      </div>
    </div>
  );
};

export default Dashboard;
