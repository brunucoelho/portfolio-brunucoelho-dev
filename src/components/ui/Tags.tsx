import { term } from "@/lib/terms";
import { T } from "./T";

export function Tags({ items, small }: { items: string[]; small?: boolean }) {
  return (
    <ul className={small ? "tags tags-sm" : "tags"} role="list">
      {items.map((item) => (
        <li className="tag" key={item}>
          <T v={term(item)} />
        </li>
      ))}
    </ul>
  );
}
