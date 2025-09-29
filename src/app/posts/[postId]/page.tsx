import { PostType } from "@/types";

import jsonPosts from "@/json/posts.json";
import Post from "@/components/Post";
import Image from "next/image";
import Head from "next/head";
import { Metadata } from "next";

type Props = {
  params: Promise<{ postId: string }>;
};

export const metadata: Metadata = {
  title: "The Blog | Post Details",
  description: "This page contains details about a single post.",
};

export default async function PostDetails({ params }: Props) {
  const { postId } = await params;

  const posts: PostType[] = jsonPosts;
  const latestPosts = [...posts].reverse();

  const [mainPost] = posts.filter((post) => post.id === parseInt(postId));

  return (
    <>
  
      <div className="mt-10 flex flex-col-reverse gap-7 lg:flex-row">
        <aside className="lg:w-[35%]">
          <h2 className="text-foreground dark:text-foreground-dark mb-5 text-xl font-semibold">
            Recent blog posts
          </h2>
          <div className="space-y-7">
            {latestPosts.map((post, index) => {
              return index <= 4 ? (
                <Post
                  id={post.id}
                  title={post.title}
                  content={post.content}
                  date={new Date(post.date)}
                  imageUrl={post.imageUrl}
                  tags={post.tags}
                  key={post.id}
                />
              ) : null;
            })}
          </div>
        </aside>
        <div className="lg:w-full">
          <section className="space-y-3">
            <p className="text-c-purple">
              {new Date(mainPost.date).toDateString()}
            </p>
            <h2 className="text-foreground dark:text-foreground-dark text-2xl font-semibold">
              {mainPost.title}
            </h2>
            <div className="relative aspect-2/1">
              <Image
                fill
                src={mainPost.imageUrl}
                alt=""
                className="w-full max-w-full"
              />
            </div>

            <p className="text-text dark:text-text-dark">{mainPost.content}</p>

            <div className="flex flex-wrap gap-2 pt-3">
              {mainPost.tags.map((tag, index) => {
                const colors = [
                  { bg: "bg-red-50", text: "text-red-400" },
                  { bg: "bg-green-50", text: "text-green-400" },
                  { bg: "bg-blue-50", text: "text-blue-400" },
                  { bg: "bg-yellow-50", text: "text-yellow-400" },
                  { bg: "bg-purple-50", text: "text-purple-400" },
                  { bg: "bg-pink-50", text: "text-pink-400" },
                  { bg: "bg-orange-50", text: "text-orange-400" },
                ];

                const color = colors[index % colors.length];
                return (
                  <span
                    key={tag}
                    className={`rounded-full px-3 py-1 text-xs ${color.text} ${color.bg}`}
                  >
                    {tag}
                  </span>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
