import Banner from "@/components/Banner";
import Post from "@/components/Post";

import jsonPosts from "@/json/posts.json";
import { PostType } from "@/types";
import { Metadata } from "next";


export const metadata: Metadata = {
  title: "The Blog | Projects",
  description: "The projects page that contain latest projects.",
};

export default function Projects() {
  const posts: PostType[] = jsonPosts;

  const projectIndex = Math.floor(posts.length / 2);

  return (
    <>
      <section>
        <Banner title="Projects" />
      </section>

      <section>
        <h3 className="text-foreground dark:text-foreground-dark my-5 text-2xl font-semibold">
          Projects List
        </h3>
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2 lg:grid-rows-[auto_1fr_auto]">
          <Post
            id={posts[projectIndex].id}
            title={posts[projectIndex].title}
            content={posts[projectIndex].content}
            date={new Date(posts[projectIndex].date)}
            imageUrl={posts[projectIndex].imageUrl}
            tags={posts[projectIndex].tags}
            key={posts[projectIndex].id}
          />
          <Post
            id={posts[projectIndex + 1].id}
            title={posts[projectIndex + 1].title}
            content={posts[projectIndex + 1].content}
            date={new Date(posts[projectIndex + 1].date)}
            imageUrl={posts[projectIndex + 1].imageUrl}
            tags={posts[projectIndex + 1].tags}
            key={posts[projectIndex + 1].id}
          />
          <div className="lg:col-span-2">
            <Post
              id={posts[projectIndex + 2].id}
              title={posts[projectIndex + 2].title}
              content={posts[projectIndex + 2].content}
              date={new Date(posts[projectIndex + 2].date)}
              imageUrl={posts[projectIndex + 2].imageUrl}
              tags={posts[projectIndex + 2].tags}
              key={posts[projectIndex + 2].id}
              imageHeight="550px"
            />
          </div>
          <Post
            id={posts[projectIndex + 3].id}
            title={posts[projectIndex + 3].title}
            content={posts[projectIndex + 3].content}
            date={new Date(posts[projectIndex + 3].date)}
            imageUrl={posts[projectIndex + 3].imageUrl}
            tags={posts[projectIndex + 3].tags}
            key={posts[projectIndex + 3].id}
          />
          <Post
            id={posts[projectIndex + 4].id}
            title={posts[projectIndex + 4].title}
            content={posts[projectIndex + 4].content}
            date={new Date(posts[projectIndex + 4].date)}
            imageUrl={posts[projectIndex + 4].imageUrl}
            tags={posts[projectIndex + 4].tags}
            key={posts[projectIndex + 4].id}
          />
        </div>
      </section>
    </>
  );
}
