import matter from "gray-matter";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { fetchMarkdownFile, fetchPostSlugs } from "@/lib/github";

type PostProps = {
  content: string; // the markdown content
  data: {
    title: string; // metadata for the post
    // add more fields if needed, e.g. date, author, etc.
  };
};

export default function Post({ content, data }: PostProps) {
  console.log("🚀 ~ Post ~ content:", content);
  return (
    <article>
      <h1>{data.title}</h1>
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
    </article>
  );
}

export async function getStaticPaths() {
  const posts = await fetchPostSlugs();

  return {
    paths: posts.map((post: any) => ({
      params: { slug: post.slug },
    })),
    fallback: "blocking",
  };
}

export async function getStaticProps({ params }: any) {
  const raw = await fetchMarkdownFile(`posts/${params.slug}.md`);
  const { content, data } = matter(raw);

  return {
    props: {
      content,
      data: {
        ...data,
        date: data.date ? data.date.toString() : null,
      },
    },
    revalidate: 60,
  };
}
