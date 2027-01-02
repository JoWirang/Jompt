import type { Metadata } from "next";
import Link from "next/link";
import HomeHeroCatalog from "@/components/HomeHeroCatalog";
import FaqAccordion from "@/components/FaqAccordion";
import HomeRandomCatalog from "@/components/HomeRandomCatalog";
import ScrollMemory from "@/components/ScrollMemory";
import { Tx } from "@/components/Lang";
import type { K } from "@/lib/i18n";
import { cardsBySlug, store } from "@/lib/store";
import { HERO_SHOTS } from "@/lib/cat3d/picks";
import { specLive, specSoon } from "@/lib/prd/config";

export const metadata: Metadata = {
  alternates: { canonical: "/", languages: { en: "/", "x-default": "/" } },
};

const FEATURES: { title: K; desc: K }[] = [
  { title: "home.f1t", desc: "home.f1d" },
  { title: "home.f2t", desc: "home.f2d" },
  { title: "home.f3t", desc: "home.f3d" },
  { title: "home.f4t", desc: "home.f4d" },
  { title: "home.f5t", desc: "home.f5d" },
];

export default async function Home() {
  // A random pool from the whole catalog, preferring templates with a real
  // screenshot. The seed changes with every build, and each section shuffles
  // its own share in the browser, so visits differ without extra requests.
  const all = (await store.list({ sort: "random", seed: Math.floor(Math.random() * 2 ** 31) + 1, perPage: 60 })).items;
  const withShot = all.filter((r) => r.shot || r.orig);
  const pool = withShot.length >= 24 ? withShot : all;
  const heroPool = pool.slice(0, Math.ceil((pool.length * 2) / 3));
  const explorePool = pool.slice(heroPool.length);
  const shots = await cardsBySlug(HERO_SHOTS);

  return (
    <div className="mx-auto flex max-w-[1264px] 2xl:max-w-[1480px] flex-col gap-10 px-4 py-10 md:gap-[72px] md:px-6 md:py-16">
      <HomeHeroCatalog pool={heroPool} shots={shots} specEnabled={specLive()} specSoon={specSoon()} />

      {/* Why Jompt */}
      <section>
        <h2 className="mb-6 text-xl font-semibold text-[#171717] md:text-2xl"><Tx k="home.why" /></h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-xl border border-[#EBEBEB] bg-white p-5 v0-hover">
              <h3 className="text-base font-semibold text-[#171717]"><Tx k={f.title} /></h3>
              <p className="mt-1 text-sm text-neutral-500"><Tx k={f.desc} /></p>
            </div>
          ))}
        </div>
      </section>

      {/* Random picks from the whole catalog */}
      <HomeRandomCatalog pool={explorePool} />

      {/* Final CTA */}
      <section>
        <div className="rounded-xl border border-[#EBEBEB] bg-white p-6 text-center sm:p-8 md:p-10">
          <h2 className="text-xl font-semibold text-[#171717] md:text-2xl">
            <Tx k="home.ctaH" />
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-neutral-500">
            <Tx k="home.ctaP" />
          </p>
          <Link
            href="/templates"
            className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-[#171717] px-5 py-2.5 text-sm font-medium text-white transition-opacity duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:opacity-85"
          >
            <Tx k="home.ctaBtn" />
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq">
        <h2 className="mb-4 text-xl font-semibold text-[#171717] md:text-2xl"><Tx k="faq.title" /></h2>
        <FaqAccordion />
      </section>

      {/* Back from a template brings the visitor to where they were on this page */}
      <ScrollMemory ns="home" />
    </div>
  );
}
