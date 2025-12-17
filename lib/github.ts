// lib/github.ts
export async function fetchMarkdownFile(path: string) {
  const res = await fetch(`https://raw.githubusercontent.com/bsartain/sunday-slides-content/main/${path}`);

  if (!res.ok) {
    throw new Error("Failed to fetch markdown");
  }

  return res.text();
}

export async function fetchPostSlugs() {
  const res = await fetch("https://api.github.com/repos/bsartain/sunday-slides-content/contents/liturgy");
  const files = await res.json();

  return files.map((file: any) => ({
    slug: file.name.replace(".md", ""),
  }));
}

export async function fetchMarkdownList(path: string = "") {
  const res = await fetch(`https://api.github.com/repos/bsartain/sunday-slides-content/contents/${path}`);
  console.log("🚀 ~ fetchMarkdownList ~ res:", res);

  if (!res.ok) {
    throw new Error("Failed to fetch file lis");
  }

  const files = await res.json();

  console.log("TOP: ", files);

  // Filter only markdown files
  return files
    .filter((file: any) => file.name.endsWith(".md"))
    .map((file: any) => ({
      name: file.name,
      url: file.download_url,
    }));
}
