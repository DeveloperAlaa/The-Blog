import Banner from "@/components/Banner";
import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "The Blog | About",
  description: "The about page that contain the author personal and professional details.",
};

export default function About() {
  const skills = [
    "Content Writing",
    "SEO Optimization",
    "Research",
    "Editing",
    "Storytelling",
    "Digital Marketing",
  ];

  const experiences = [
    "5 years of experience as a UI designer, working on a variety of projects for clients in the tech and retail industries",
    "Led the design of a successful e-commerce website, resulting in a 25% increase in online sales",
    "Created wireframes and prototypes for a mobile banking app, leading to a 20% increase in app usage",
    "Conducted user research and usability testing to inform the redesign of a healthcare provider's website, resulting in a 15% increase in website traffic",
  ];

  const education = [
    "Bachelor's degree in Graphic Design",
    "Certified User Experience Designer (CUED)",
  ];

  return (
    <>
      <section>
        <Banner title="John Doe" />
      </section>

      <section>
        <div className={`relative max-h-[550px] w-full aspect-video overflow-hidden`}>
          <Image
            src={"/assets/author.png"}
            alt={"Author Image"}
            fill
            className=" w-full max-w-full object-cover"
            // sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </section>

      <section>
        <h3 className="text-foreground dark:text-foreground-dark my-5 text-xl font-semibold">
          About Me
        </h3>
        <p className="text-text dark:text-text-dark text-sm">
          As a passionate and experienced UI designer, I am dedicated to
          creating intuitive and engaging user experiences that meet the needs
          of my clients and their users. I have a strong understanding of design
          principles and a proficiency in design tools, and I am comfortable
          working with cross-functional teams to bring projects to fruition. I
          am confident in my ability to create designs that are both visually
          appealing and functional, and I am always looking for new challenges
          and opportunities to grow as a designer.
        </p>
      </section>

      <section>
        <h3 className="text-foreground dark:text-foreground-dark my-5 text-xl font-semibold">
          Skills:
        </h3>
        <ul className="text-text dark:text-text-dark list-disc px-10 text-sm space-y-2">
          {skills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="text-foreground dark:text-foreground-dark my-5 text-xl font-semibold">
          Experience:
        </h3>
        <ul className="text-text dark:text-text-dark list-disc px-10 text-sm space-y-2">
          {experiences.map((experience, index) => (
            <li key={index}>{experience}</li>
          ))}
        </ul>
      </section>

      <section className="mb-15">
        <h3 className="text-foreground dark:text-foreground-dark my-5 text-xl font-semibold">
          Education:
        </h3>
        <ul className="text-text dark:text-text-dark list-disc px-10 text-sm space-y-2">
          {education.map((edu, index) => (
            <li key={index}>{edu}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
