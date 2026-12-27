import Link from "next/link";
import Template1 from "@/data/template1.json";
import Template2 from "@/data/template2.json";

export default function TemplatePage() {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Templates</h1>
      <ul>
        <li>
          <Link
            href={{
              pathname: "/board-page",
              query: { boardData: JSON.stringify(Template1) },
            }}
            className="text-blue-500"
          >
            Start with Template 1
          </Link>
        </li>
        <li>
          <Link
            href={{
              pathname: "/board-page",
              query: { boardData: JSON.stringify(Template2) },
            }}
            className="text-blue-500"
          >
            Start with Template 2
          </Link>
        </li>
      </ul>
    </div>
  );
}
