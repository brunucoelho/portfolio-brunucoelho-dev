import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";

const components = {
  a: (props: React.ComponentProps<"a">) => <a className="text-link" {...props} />,
  table: (props: React.ComponentProps<"table">) => (
    <div className="prose-table">
      <table {...props} />
    </div>
  ),
};

/** Renderiza Markdown (.md) ou MDX (.mdx) no build. */
export async function Markdown({ source, format = "mdx" }: { source: string; format?: "md" | "mdx" }) {
  const { default: Content } = await evaluate(source, { ...runtime, format, remarkPlugins: [remarkGfm] });
  return <Content components={components} />;
}
