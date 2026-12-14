import { asset } from "@/lib";
import Image from "next/image";

const inline = (t) =>
  t.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((s, i) => {
    if (s.startsWith("**")) return <strong key={i}>{s.slice(2, -2)}</strong>;
    const m = s.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (m) return <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer">{m[1]}</a>;
    return s;
  });

export default function Rich({ lines }) {
  const out = [];
  let list = [];

  const flush = () => {
    if (list.length) {
      out.push(<ul key={`u${out.length}`}>{list.map((l, i) => <li key={i}>{inline(l)}</li>)}</ul>);
      list = [];
    }
  };

  lines.forEach((l, i) => {
    if (l.startsWith("- ")) return list.push(l.slice(2));
    flush();
    if (l.startsWith("#### ")) out.push(<h4 key={i}>{l.slice(5)}</h4>);
    else if (l.startsWith("### ")) out.push(<h3 key={i}>{l.slice(4)}</h3>);
    else if (l.startsWith("## ")) out.push(<h2 key={i}>{l.slice(3)}</h2>);
    else if (l.startsWith("![")) {
      const m = l.match(/!\[(.*?)\]\((.*?)\)/);
      out.push(<Image key={i} src={asset(m[2])} alt={m[1]} width={1200} height={800} unoptimized loading="lazy" />);
    } else out.push(<p key={i}>{inline(l)}</p>);
  });
  flush();

  return <div className="prose-x">{out}</div>;
}