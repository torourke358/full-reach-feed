"use client";

import { useEffect, useState } from "react";

type Post = { id: number; author: string; text: string; when: string; mine?: boolean };

const FOLLOWERS = 42;

const SEED: Post[] = [
  { id: 1, author: "maria.codes", text: "Shipped a tiny CLI today. No algorithm decided whether you'd see this — you follow me, so you did.", when: "2h ago" },
  { id: 2, author: "brew_and_board", text: "New café menu drops Friday. Every single follower is seeing this, which is why I'm not paying to 'boost' it.", when: "4h ago" },
  { id: 3, author: "janet.paints", text: "Finished the harbor commission. Posting here first because reach isn't a slot machine on this feed.", when: "7h ago" },
  { id: 4, author: "oak_and_ash", text: "Workshop dates for August are up.", when: "1d ago" },
];

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [draft, setDraft] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const s = localStorage.getItem("frf.posts");
      setPosts(s ? (JSON.parse(s) as Post[]) : SEED);
    } catch {
      setPosts(SEED);
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem("frf.posts", JSON.stringify(posts));
  }, [posts, loaded]);

  function publish(e: React.FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setPosts((p) => [{ id: Date.now(), author: "you", text, when: "now", mine: true }, ...p]);
    setDraft("");
  }

  if (!loaded) return null;

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-xl flex-col px-5 py-8">
      <header className="mb-8 flex items-baseline justify-between">
        <div>
          <span className="font-mono text-sm font-bold tracking-[0.18em]">FULL REACH</span>{" "}
          <span className="ml-2 text-xs text-mut">by Smart AI Automations</span>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-mut">
          chronological · no algorithm
        </span>
      </header>

      <div className="rounded-lg border border-line bg-surface p-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mut">
          your promise: <span className="text-violet-bright">100% delivery</span>
        </p>
        <form onSubmit={publish} className="mt-3 flex gap-2">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={`Say it to all ${FOLLOWERS} followers`}
            className="w-full rounded-md border border-line bg-raised px-4 py-2.5 text-sm text-ink placeholder:text-mut"
          />
          <button
            type="submit"
            className="shrink-0 rounded-md bg-violet px-5 py-2.5 text-sm font-semibold text-bg hover:bg-violet-bright"
          >
            Post
          </button>
        </form>
      </div>

      <main className="mt-6 flex-1">
        {posts.map((p, i) => (
          <article
            key={p.id}
            className="rise-in mb-4 rounded-lg border border-line bg-surface p-5"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <div className="flex items-baseline justify-between">
              <span className={`font-mono text-xs font-medium ${p.mine ? "text-violet-bright" : "text-sec"}`}>
                @{p.author}
              </span>
              <span className="font-mono text-[11px] text-mut">{p.when}</span>
            </div>
            <p className="mt-2 text-ink">{p.text}</p>
            <p className="mt-3 border-t border-line/60 pt-2 font-mono text-[11px] text-good">
              ✓ delivered to all {FOLLOWERS} of {FOLLOWERS} followers
            </p>
          </article>
        ))}
      </main>

      <footer className="mt-8 border-t border-line pt-4 text-xs text-mut">
        Prototype — demo data only, nothing is saved to a server. Inspired by{" "}
        <a
          className="underline hover:text-sec"
          href="https://www.reddit.com/r/AppIdeas/comments/1uy5k47/a_social_media_platform_where_100_of_your/"
        >
          this r/AppIdeas post
        </a>
        .
      </footer>
    </div>
  );
}
