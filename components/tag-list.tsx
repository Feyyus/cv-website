export function TagList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2 text-xs text-zinc-500 dark:text-zinc-400">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-black/10 px-2 py-0.5 dark:border-white/10"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
