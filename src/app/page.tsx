import type { Metadata } from "next";
import Post from "../components/Post";
import Pagination from "../components/Pagination";
import Banner from "@/components/Banner";

import jsonPosts from "@/json/posts.json";
import { PostType } from "@/types";

export const metadata: Metadata = {
  title: "The Blog | Blog",
  description: "The main blog page that contain all blog posts.",
};

export default function Home() {
  const posts: PostType[] = jsonPosts;
  const latestPosts = [...posts].reverse();
  return (
    <>
      <section>
        <Banner title="THE BLOG" />
      </section>

      <section className="mb-15">
        <h3 className="text-foreground dark:text-foreground-dark my-5 text-2xl font-semibold">
          Recent blog posts
        </h3>
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2 xl:grid-rows-3">
          <div className="lg:col-span-2 xl:col-span-1 xl:row-span-2">
            <Post
              id={latestPosts[0].id}
              title={latestPosts[0].title}
              content={latestPosts[0].content}
              date={new Date(latestPosts[0].date)}
              imageUrl={latestPosts[0].imageUrl}
              tags={latestPosts[0].tags}
              key={latestPosts[0].id}
            />
          </div>
          <Post
            id={latestPosts[1].id}
            title={latestPosts[1].title}
            content={latestPosts[1].content}
            date={new Date(latestPosts[1].date)}
            imageUrl={latestPosts[1].imageUrl}
            tags={latestPosts[1].tags}
            key={latestPosts[1].id}
            layout="horizontal"
          />
          <Post
            id={latestPosts[2].id}
            title={latestPosts[2].title}
            content={latestPosts[2].content}
            date={new Date(latestPosts[2].date)}
            imageUrl={latestPosts[2].imageUrl}
            tags={latestPosts[2].tags}
            key={latestPosts[2].id}
            layout="horizontal"
          />
          <div className="lg:col-span-2">
            <Post
              id={latestPosts[3].id}
              title={latestPosts[3].title}
              content={latestPosts[3].content}
              date={new Date(latestPosts[3].date)}
              imageUrl={latestPosts[3].imageUrl}
              tags={latestPosts[3].tags}
              key={latestPosts[3].id}
              layout="horizontal"
            />
          </div>
        </div>
      </section>

      <section className="border-text border-b pb-10">
        <h3 className="text-foreground dark:text-foreground-dark my-5 text-2xl font-semibold">
          All blog posts
        </h3>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-3">
          {posts.map((post) => {
            return (
              <Post
                id={post.id}
                title={post.title}
                content={post.content}
                date={new Date(post.date)}
                imageUrl={post.imageUrl}
                tags={post.tags}
                key={post.id}
              />
            );
          })}
        </div>
      </section>

      <section>
        <Pagination pages={posts.length / 5} />
      </section>
    </>
  );
}
