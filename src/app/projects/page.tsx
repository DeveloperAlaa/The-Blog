import Banner from "@/components/Banner";
import Post from "@/components/Post";

export default function Projects() {
  return (
    <>
      <section>
        <Banner title="Projects" />
      </section>

      <section>
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2 lg:grid-rows-[auto_1fr_auto]">
          <Post
            title="UX review presentations"
            content="A grid system is a design tool used to arrange content on a webpage."
            imageUrl={`/assets/mountains.png`}
            date={new Date("Sunday , 1 Jan 2023")}
            tags={["Design", "Research", "Presentation"]}
          />
          <Post
            title="UX review presentations"
            content="A grid system is a design tool used to arrange content on a webpage."
            imageUrl={`/assets/mountains.png`}
            date={new Date("Sunday , 1 Jan 2023")}
            tags={["Design", "Research", "Presentation"]}
          />
          <div className="lg:col-span-2">
            <Post
              title="UX review presentations "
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
          />
          <Post
            title="UX review presentations"
            content="A grid system is a design tool used to arrange content on a webpage."
            imageUrl={`/assets/mountains.png`}
            date={new Date("Sunday , 1 Jan 2023")}
            tags={["Design", "Research", "Presentation"]}
          />
        </div>
      </section>
    </>
  );
}
