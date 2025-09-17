import type { Metadata } from "next";
import Post from "../components/Post";
import Pagination from "../components/Pagination";

export const metadata: Metadata = {
  title: "",
  description: "",
};

export default function Home() {
  return (
    <>
      <section>
        <h2 className="text-foreground dark:text-foreground-dark border-text my-10 w-full border-y text-center text-[14vw] font-bold">
          THE BLOG
        </h2>
      </section>

      <section className="mb-15">
        <h3 className="text-foreground dark:text-foreground-dark my-5 text-2xl font-semibold">
          Recent blog posts
        </h3>
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2 xl:grid-rows-3">
          <div className="lg:col-span-2 xl:col-span-1 xl:row-span-2">
            <Post
              title="UX review presentations"
              content="A grid system is a design tool used to arrange content on a webpage."
              imageUrl={`/assets/mountains.png`}
              date={new Date("Sunday , 1 Jan 2023")}
              tags={["Design", "Research", "Presentation"]}
            />
          </div>
          <Post
            title="UX review presentations"
            content="A grid system is a design tool used to arrange content on a webpage."
            imageUrl={`/assets/mountains.png`}
            date={new Date("Sunday , 1 Jan 2023")}
            tags={["Design", "Research", "Presentation"]}
            layout="horizontal"
          />
          <Post
            title="UX review presentations"
            content="A grid system is a design tool used to arrange content on a webpage."
            imageUrl={`/assets/mountains.png`}
            date={new Date("Sunday , 1 Jan 2023")}
            tags={["Design", "Research", "Presentation"]}
            layout="horizontal"
          />
          <div className="lg:col-span-2">
            <Post
              title="UX review presentations"
              content="A grid system is a design tool used to arrange content on a webpage. It is a series of vertical and horizontal lines that create a matrix of intersecting points, which can be used to align and organize page elements. Grid systems are used to create a consistent look and feel across a website, and can help to make the layout more visually appealing and easier to navigate."
              imageUrl={`/assets/mountains.png`}
              date={new Date("Sunday , 1 Jan 2023")}
              tags={["Design", "Research", "Presentation"]}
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
          {Array.from("1111111").map((_, index) => {
            return (
              <Post
                key={index}
                title="UX review presentations"
                content="A grid system is a design tool used to arrange content on a webpage."
                imageUrl={`/assets/mountains.png`}
                date={new Date("Sunday , 1 Jan 2023")}
                tags={["Design", "Research", "Presentation"]}
              />
            );
          })}
        </div>
      </section>

      <section>
        <Pagination />
      </section>
    </>
  );
}
