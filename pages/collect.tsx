import { fetchMarkdownList } from "@/lib/github";
import matter from "gray-matter";

type Post = {
  name: string;
  content: string;
  data: any;
};

export default function Collect({ posts }: { posts: Post[] }) {
  console.log(posts);
  return <div>Collects</div>;
}

export async function getStaticProps() {
  // Step 1: get list of files
  const files = await fetchMarkdownList("posts");

  // Step 2: fetch each file’s content and parse with gray-matter
  const posts = await Promise.all(
    files.map(async (file: any) => {
      const res = await fetch(file.url);
      const text = await res.text();
      const { content, data } = matter(text);
      return { name: file.name, content, data };
    })
  );

  // Step 3: return as props
  return {
    props: {
      posts,
    },
  };
}
