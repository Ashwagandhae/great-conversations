import { error } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";

const modules = import.meta.glob<{ html: string; metadata?: Record<string, unknown> }>(
  "/src/posts/*.typ",
  { query: "?typst=html" }
);

export const load: PageServerLoad = async ({ params }) => {
      const importer = modules[`/src/posts/${params.slug}.typ`];
  if (!importer) error(404, "Post not found");

  const { html, metadata } = await importer();
  return {
    html,
    title: (metadata?.title as string) ?? params.slug,
    author: (metadata?.author as string) ?? "Anonymous"
  };
};
