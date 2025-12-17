import { Fragment } from "react/jsx-runtime";
import matter from "gray-matter";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { fetchMarkdownFile, fetchPostSlugs } from "@/lib/github";
import remarkBreaks from "remark-breaks";
import "@/app/globals.css";

type PostProps = {
  content: string; // the markdown content
  data: {
    title: string;
    postImage: string; // metadata for the post
    // add more fields if needed, e.g. date, author, etc.
  };
};

export default function Post({ content, data }: PostProps) {
  console.log("🚀 ~ Post ~ data:", data);
  console.log("🚀 ~ Post ~ content:", content);
  return (
    <>
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
          <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
            <Fragment>
              {data?.postImage ? (
                <img src={`https://raw.githubusercontent.com/bsartain/sunday-slides-content/main/${data?.postImage}`} alt="Post Image" />
              ) : null}
              <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">{data.title}</h1>
              <ReactMarkdown remarkPlugins={[remarkGfm, remarkBreaks]}>{content}</ReactMarkdown>
            </Fragment>
          </div>
        </main>
      </div>
    </>
  );
}

export async function getStaticPaths() {
  const posts = await fetchPostSlugs();
  console.log("STATIC PATHS: ", posts);

  return {
    paths: posts.map((post: any) => ({
      params: { slug: post.slug },
    })),
    fallback: "blocking",
  };
}

export async function getStaticProps({ params }: any) {
  const raw = await fetchMarkdownFile(`liturgy/${params.slug}.md`);
  console.log("🚀 ~ getStaticProps ~ raw:", raw);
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
