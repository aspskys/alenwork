import { DOCS_SLUGS, docsPath } from "./docs";

const REPO = new URL("https://repo.invalid/");
const MARKDOWN_LINK = /(\]\()([^)\s]+)(\))/g;

/** Resolves a repo doc's relative links: published docs become site pages, any other file opens on GitHub. */
export function rewriteDocsLinks(markdown: string, slug: string): string {
  return rewriteRepoLinks(markdown, `docs/${slug}.md`);
}

/** The same, for a markdown file at `path` from the repository root. */
export function rewriteRepoLinks(markdown: string, path: string): string {
  const source = new URL(path, REPO);
  return markdown.replace(MARKDOWN_LINK, (match, open: string, href: string, close: string) => {
    if (/^(?:[a-z][a-z0-9+.-]*:|#|\/)/i.test(href)) return match;
    const target = new URL(href, source);
    if (target.origin !== REPO.origin) return match;
    const doc = /^\/docs\/([\w/-]+)\.md$/.exec(target.pathname)?.[1];
    if (!doc || !DOCS_SLUGS.includes(doc)) return match;
    return `${open}${docsPath(doc)}${target.hash}${close}`;
  });
}
