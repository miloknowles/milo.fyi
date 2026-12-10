import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Essays of Paul Graham",
  description:
    "A personal collection of Paul Graham's essays, compiled into three hardcover volumes and an ebook.",
};

const volumes = [
  { number: 1, numeral: "I", years: "1993-2006" },
  { number: 2, numeral: "II", years: "2006-2012" },
  { number: 3, numeral: "III", years: "2012-2026" },
];

export default function PgEssaysPage() {
  return (
    <section className="py-8">
      <header className="mb-10">
        <p className="mb-3 text-sm uppercase tracking-[0.18em] text-primary">
          Last updated on December 10, 2026
        </p>
        <h1 className="font-serif text-5xl font-normal leading-tight tracking-tight sm:text-6xl">
          The Essays of Paul Graham
        </h1>
        <p className="mt-6 max-w-prose text-lg leading-relaxed text-muted-foreground">
          Paul Graham&apos;s essays are among the most impactful things I&apos;ve
          read. I recently compiled them into three hardcover volumes to give
          to someone as a gift. You can download each of the volumes below in
          PDF format, or download everything as a single file to send to your
          Kindle. You can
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

      <section className="mt-12 rounded-xl border border-border bg-card p-6 sm:p-8">
        <p className="text-sm uppercase tracking-[0.18em] text-primary">
          Ebook edition
        </p>
        <h2 className="mt-2 font-serif text-3xl">Read on your Kindle</h2>
        <p className="mt-3 max-w-prose leading-relaxed text-muted-foreground">
          Download the EPUB file with all three volumes, then upload it at the
          link below.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="/assets/pg-essays-book/book.epub"
            download
            className="inline-flex rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-85"
          >
            Download EPUB
          </a>
          <a
            href="https://www.amazon.com/sendtokindle"
            target="_blank"
            rel="noreferrer"
            className="inline-flex rounded-md border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
          >
            Open Send to Kindle ↗
          </a>
        </div>
      </section>

      <div className="mt-8 grid grid-cols-1 gap-6">
        {volumes.map(({ number, numeral, years }) => (
          <article key={number} className="min-w-0">
            <img
              src={`/assets/pg-essays-book/covers/volume${number}.png`}
              alt={`Full cover design for Paul Graham essays, volume ${number}`}
              className="block h-auto w-full"
            />
            <div className="flex items-center justify-between gap-4 py-3">
              <h2 className="whitespace-nowrap font-serif text-xl sm:text-2xl">
                Volume {numeral} ({years})
              </h2>
              <a
                href={`/assets/pg-essays-book/volume${number}.pdf`}
                download
                className="inline-flex shrink-0 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-85"
              >
                Download PDF
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
