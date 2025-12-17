import { Fragment } from "react/jsx-runtime";
import Image from "next/image";
import { fetchMarkdownList } from "@/lib/github";
import matter from "gray-matter";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";

type Post = {
  name: string;
  content: string;
  data: any;
};

export default async function Home() {
  const files = await fetchMarkdownList("liturgy");

  const posts = await Promise.all(
    files.map(async (file: any) => {
      const res = await fetch(file.url);
      const text = await res.text();
      const { content, data } = matter(text);
      return { name: file.name, content, data };
    })
  );

  const filteredPosts = posts.filter((post: any) => post.data.show).sort((b, a) => b.data.order - a.data.order);
  console.log("FILTERED POSTS: ", filteredPosts);
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        {/* <Image className="dark:invert" src="/next.svg" alt="Next.js logo" width={100} height={20} priority /> */}
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          {filteredPosts.map((post: any, index: number) => {
            console.log("BLA: ", post.data.postImage);
            return (
              <Fragment key={index}>
                {post?.data?.postImage ? (
                  <img src={`https://raw.githubusercontent.com/bsartain/sunday-slides-content/main/${post.data.postImage}`} alt="image" />
                ) : null}

                <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">{post.data.title}</h1>
                <ReactMarkdown remarkPlugins={[remarkGfm, remarkBreaks]}>{post.content}</ReactMarkdown>
              </Fragment>
            );
          })}
        </div>
      </main>
    </div>
  );
}
