export default function Footer() {
  const links = ["twitter", "linkedin", "email", "rss feed", "add to feedy"];
  return (
    <footer className="text-foreground dark:text-foreground-dark px-[var(--wrapper-px)] py-5 md:px-[var(--wrapper-px-md)]">
      <ul className="flex gap-4 flex-col md:flex-row">
        <li>© 2025</li>

        {links.map((link) => {
          return <li key={link} className="capitalize underline cursor-pointer">{link}</li>;
        })}
      </ul>
    </footer>
  );
}
