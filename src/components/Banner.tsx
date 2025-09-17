type Props = {
  title: string;
};

export default function Banner({ title }: Props) {
  return (
    <h2 className="text-foreground dark:text-foreground-dark border-text my-10 w-full border-y text-center text-[14vw] font-bold">
      {title}
    </h2>
  );
}
