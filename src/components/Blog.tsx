import Image from "next/image";
import { blog, type BlogPost } from "@/content/site";
import { Icon, PillLink, SectionLabel } from "./ui";

const dateFormat = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

function PostDate({ date, className = "" }: { date: string; className?: string }) {
  return (
    <time dateTime={date} className={`block text-[14px] tracking-[-0.01em] text-muted ${className}`}>
      {dateFormat.format(new Date(`${date}T00:00:00Z`))}
    </time>
  );
}

function SectionHeader({ label, title, subtitle }: { label: string; title: string; subtitle: string }) {
  return (
    <div>
      <SectionLabel>{label}</SectionLabel>
      <h2 data-split className="heading-xl mt-5 text-[clamp(2rem,4.2vw,3rem)]">
        {title}
      </h2>
      <p data-reveal className="mt-5 max-w-[27rem] text-[15px] leading-relaxed text-muted">
        {subtitle}
      </p>
    </div>
  );
}

function PostCard({ post }: { post: BlogPost }) {
  return (
    <li data-reveal>
      <a href={post.href} className="group block">
        <div className="relative aspect-square overflow-hidden rounded-[var(--radius-card)] bg-shell">
          <Image
            src={post.image}
            alt=""
            fill
            placeholder={typeof post.image === "string" ? "empty" : "blur"}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-4 right-4 grid h-13 w-13 place-items-center rounded-full bg-lime text-ink transition-transform duration-300 group-hover:rotate-45"
          >
            <Icon name="arrow" className="h-5 w-5" strokeWidth={2.2} />
          </span>
        </div>
        <PostDate date={post.date} className="mt-5" />
        <h3 className="mt-2 text-[clamp(1.2rem,1.7vw,1.375rem)] leading-[1.4] tracking-[-0.035em]">{post.title}</h3>
      </a>
    </li>
  );
}

export default function Blog() {
  const { featured, recent } = blog;

  return (
    <section id="blog" className="pb-24 sm:pb-28">
      <div className="container-x">
        {/* Latest insights: header + featured article */}
        <SectionHeader label={blog.label} title={blog.title} subtitle={blog.subtitle} />

        <article className="mt-12 grid items-center gap-8 md:mt-14 md:grid-cols-2 md:gap-9">
          <a
            href={featured.href}
            tabIndex={-1}
            aria-hidden="true"
            data-reveal
            className="group relative block aspect-[3/2] overflow-hidden rounded-[var(--radius-card)] bg-shell"
          >
            <Image
              src={featured.image}
              alt=""
              fill
              placeholder={typeof featured.image === "string" ? "empty" : "blur"}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </a>

          <div data-reveal>
            <PostDate date={featured.date} />
            <h3 className="mt-5 max-w-[26rem] text-[clamp(1.75rem,2.7vw,2.25rem)] leading-[1.18] tracking-[-0.045em]">
              <a href={featured.href} className="transition-colors hover:text-muted">
                {featured.title}
              </a>
            </h3>
            {featured.excerpt && (
              <p className="mt-6 max-w-[37rem] text-[15px] leading-relaxed text-muted">{featured.excerpt}</p>
            )}
            <div className="mt-8">
              <PillLink href={featured.href} variant="dark">
                {featured.cta}
                <span className="sr-only">: {featured.title}</span>
              </PillLink>
            </div>
          </div>
        </article>

        {/* Recently published: 3-column grid */}
        <div className="mt-24 sm:mt-32">
          <SectionHeader label={recent.label} title={recent.title} subtitle={recent.subtitle} />

          <ul className="mt-12 grid gap-x-6 gap-y-11 sm:grid-cols-2 md:mt-14 lg:grid-cols-3">
            {recent.posts.map((post) => (
              <PostCard key={post.title} post={post} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
