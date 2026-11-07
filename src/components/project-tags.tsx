export function ProjectTags({ tags }: { tags: string[] }) {
  return (
    <ul aria-label="Tags" className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-[4px] bg-pale px-3 py-1 font-sans text-xs leading-4 font-medium tracking-[0.04em] text-olive uppercase"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
