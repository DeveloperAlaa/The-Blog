export default function Footer() {
  const links = ["twitter", "linkedin", "email", "rss feed", "add to feedy"];
  return (
    <footer className="text-foreground dark:text-foreground-dark px-[var(--wrapper-px)] py-5 md:px-[var(--wrapper-px-md)] text-center md:text-start">
      <ul className="flex gap-4 flex-col md:flex-row">

        {links.map((link) => {
          return <li key={link} className="capitalize hover:underline cursor-pointer">{link}</li>;
        })}
        <li>© 2025</li>
      </ul>
    </footer>
  );
}
