import Post from "@/components/Post";

export default function Newsletter() {
  return (
    <>
      <section className="mx-auto max-w-[600px] py-5 text-center">
        <h4 className="text-c-purple mb-5">Newlatters</h4>
        <h5 className="text-foreground dark:text-foreground-dark mb-8 text-3xl font-bold md:text-4xl">
          Stories and interviews
        </h5>
        <p className="text-text dark:text-text-dark mb-8">
          Subscribe to learn about new product features, the latest in
          technology, solutions, and updates.
        </p>
        <form className="">
          <div className="mb-2 flex items-center justify-center gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="rounded-xl bg-gray-200 px-2 py-2 md:px-4 md:py-3"
            />
            <button
              type="submit"
              className="bg-c-purple text-foreground-dark cursor-pointer rounded-xl px-2 py-2 md:px-5 md:py-3"
            >
              Subscribe
            </button>
          </div>
          <div>
            <p className="text-text dark:text-text-dark -ml-20 text-xs md:-ml-30">
              We care about your data in our{" "}
              <span className="cursor-pointer underline">privacy policy</span>
            </p>
          </div>
        </form>
      </section>

      <section className="border-text border-b pb-10">
        <h3 className="text-foreground dark:text-foreground-dark my-5 text-2xl font-semibold">
          Recent blog posts
        </h3>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-3">
          {Array.from("111").map((_, index) => {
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
    </>
  );
}
