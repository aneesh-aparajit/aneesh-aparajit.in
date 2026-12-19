import { site } from "@/lib/site";

// The colophon, as a type specimen would print it.
export function Footer() {
  return (
    <footer className="foot">
      <span>{site.name}</span>
      <span>Set in Bricolage Grotesque and Geist Mono</span>
    </footer>
  );
}
