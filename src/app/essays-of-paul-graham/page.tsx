import type { Metadata } from "next";
import { EB_Garamond } from "next/font/google";
import { readFileSync } from "node:fs";
import path from "node:path";

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "The Essays of Paul Graham",
  description:
    "A personal collection of Paul Graham's essays, compiled into three hardcover volumes and an ebook.",
};

type Essay = { title: string; date: string };

function parseEssayContents(): Essay[][] {
  const contents = readFileSync(
    path.join(process.cwd(), "src/data/pg-essays-contents.md"),
    "utf8",
  );
  const volumes: Essay[][] = [];
  let currentVolume: Essay[] | undefined;

  for (const line of contents.split(/\r?\n/)) {
    if (/^## Volume (I|II|III) \(\d+ essays\)$/.test(line)) {
      currentVolume = [];
      volumes.push(currentVolume);
      continue;
    }

    const essay = line.match(/^\d+\.\s+(.+)\s+\(([^()]*)\)$/);
    if (currentVolume && essay) {
      currentVolume.push({ title: essay[1].trim(), date: essay[2].trim() });
    }
  }

  return volumes;
}

const essayLists = parseEssayContents();

const volumes = [
  { number: 1, numeral: "I", years: "1993-2006" },
  { number: 2, numeral: "II", years: "2006-2012" },
  { number: 3, numeral: "III", years: "2012-2026" },
].map((volume) => ({
  ...volume,
  essays: essayLists[volume.number - 1] ?? [],
}));

export default function PgEssaysPage() {
  return (
    <section className={`${ebGaramond.className} py-8 text-base sm:text-lg`}>
      <header className="mb-10">
        <p className="mb-3 text-center text-sm italic text-muted-foreground">
          Last updated on December 10, 2026
        </p>
        <h1 className="text-center text-4xl font-normal leading-tight sm:text-5xl">
          The Essays of Paul Graham
        </h1>
        <p className="mt-6 text-justify leading-[1.55] [hyphens:auto] text-muted-foreground">
          Paul Graham&apos;s essays are among the most{" "}
          <a
            href="https://paulgraham.com/greatwork.html"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4 hover:text-foreground"
          >
            impactful
          </a>{" "}
          things I&apos;ve read. I had Claude compile them into three hardcover
          volumes to give to someone as a gift, and figured others might enjoy
          reading them in this format also. As of December 2026, the collection
          included 232 essays totaling 2,003 pages and about 570,000 words: 647 pages in
          Volume I, 699 in Volume II, and 657 in Volume III.
          <br />
          You can download each of the volumes below in PDF format, or
          download everything as a single file to send to your Kindle. You can
          read all of the original essays{" "}
          <a
            href="https://www.paulgraham.com/articles.html"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4 hover:text-foreground"
          >
            here
          </a>
          .
        </p>
      </header>

      <section className="mt-12 rounded-none border border-border bg-card p-6 sm:p-8">
        <h2 className="mt-2 text-xl font-semibold [font-variant-caps:small-caps] sm:text-2xl">
          Read on Kindle
        </h2>
        <p className="mt-3 text-justify leading-[1.55] [hyphens:auto] text-muted-foreground">
          Download the EPUB file, then click “Send to Kindle” and upload it to
          your device.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="/assets/pg-essays-book/book.epub"
            download
            className="inline-flex rounded-none border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
          >
            Download EPUB
          </a>
          <a
            href="https://www.amazon.com/sendtokindle"
            target="_blank"
            rel="noreferrer"
            className="inline-flex rounded-none border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
          >
            Send to Kindle
          </a>
        </div>
      </section>

      <div className="mt-8 grid grid-cols-1 gap-6">
        {volumes.map(({ number, numeral, years, essays }) => (
          <article key={number} className="min-w-0">
            <img
              src={`/assets/pg-essays-book/covers/volume${number}.png`}
              alt={`Full cover design for Paul Graham essays, volume ${number}`}
              className="block h-auto w-full"
            />
            <div className="flex items-center justify-between gap-4 py-3">
              <h2 className="whitespace-nowrap text-lg font-semibold [font-variant-caps:small-caps] sm:text-xl">
                Volume {numeral} ({years})
              </h2>
              <a
                href={`/assets/pg-essays-book/volume${number}.pdf`}
                download
                className="inline-flex shrink-0 rounded-none border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
              >
                Download PDF
              </a>
            </div>
            <details className="border-b border-border py-3">
              <summary className="cursor-pointer text-lg font-medium">
                View {essays.length} essays
              </summary>
              <ol className="ml-6 mt-4 list-decimal space-y-2 text-base sm:text-lg">
                {essays.map((essay) => (
                  <li
                    key={essay.title}
                    className="flex flex-wrap justify-between gap-x-6"
                  >
                    <span>{essay.title}</span>
                    {essay.date && (
                      <span className="italic text-muted-foreground">
                        {essay.date}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}
