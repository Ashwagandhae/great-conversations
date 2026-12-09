type TypstModule = {
	html: string;
	metadata: Record<string, unknown> | undefined;
};

const modules = import.meta.glob<TypstModule>(
	["/src/posts/*.typ", "!/src/posts/lib.typ"],
	{ query: "?typst=html", eager: true },
);

export function load() {
	const posts = Object.entries(modules).map(([path, mod]) => {
		const slug = path
			.split("/")
			.pop()!
			.replace(/\.typ$/, "");
		return {
			slug,
			title: (mod.metadata?.title as string | undefined) ?? slug,
		};
	});

	return { posts };
}
