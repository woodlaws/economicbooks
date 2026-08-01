"use client";

import { useId, useState } from "react";

export function ExpandableContents({ items }: { items: string[] }) {
  const [expanded, setExpanded] = useState(false);
  const regionId = useId();

  if (items.length <= 6) {
    return <ol>{items.map((item) => <li key={item}>{item}</li>)}</ol>;
  }

  return (
    <>
      <ol>{items.slice(0, 5).map((item) => <li key={item}>{item}</li>)}</ol>
      <div id={regionId} hidden={!expanded}>
        <ol start={6}>{items.slice(5).map((item) => <li key={item}>{item}</li>)}</ol>
      </div>
      <button className="contents-toggle" type="button" aria-expanded={expanded} aria-controls={regionId} onClick={() => setExpanded((value) => !value)}>
        {expanded ? "목차 접기" : "전체 목차 보기"}
      </button>
    </>
  );
}
