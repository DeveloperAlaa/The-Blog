import Image from "next/image";
import Link from "next/link";
import { MdArrowOutward } from "react-icons/md";

type Props = {
  id: number;
  date: Date;
  title: string;
  content: string;
  imageUrl: string;
  tags: string[];
  layout?: "horizontal" | "vertical";
  imageHeight?: string;
};

export default function Post({
  id,
  date,
  title,
  content,
  imageUrl,
  tags,
  layout = "vertical",
  imageHeight,
}: Props) {
  const isHorizontal = layout === "horizontal";

  return (
    <article
      className={`flex h-full gap-6 ${
        isHorizontal ? "flex-col lg:flex-row" : "flex-col"
      }`}
    >
      {/* Image Section */}
      <div
        className={`relative max-h-[300px] ${
          isHorizontal ? "w-full lg:aspect-4/1  xl:w-1/2" : null
        } aspect-video w-full overflow-hidden`}
        style={{ maxHeight: imageHeight }}
      >
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="max-w-full object-cover"
          // sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      {/* Text Content */}
      <div className={`space-y-4 ${isHorizontal ? "w-[70%]" : ""}`}>
        <p className="text-c-purple text-sm">{date.toDateString()}</p>

        <Link href={`/posts/${id}`} className="block">
          <h4 className="text-foreground dark:text-foreground-dark flex items-center justify-between text-xl font-semibold">
            <span>{title}</span>
            <span>
              <MdArrowOutward />
            </span>
          </h4>
        </Link>

        <p className="text-text dark:text-text-dark text-sm">{content}</p>

        <div className="flex flex-wrap gap-2 pt-3">
          {tags.map((tag, index) => {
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
      </div>
    </article>
  );
}
