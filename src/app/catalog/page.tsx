import type { Metadata } from "next";
import Link from "next/link";
import { CATALOG } from "@/data/catalog";
import { formatRub } from "@/lib/rental";
import { SEO_CONFIG } from "@/config/seo";

export const metadata: Metadata = {
  title: "Каталог — что сдать напрокат в Воронеже | Beri36",
  description:
    "Каталог проката Beri36 в Воронеже: мотошлем JIEKAI JK902 от 500 ₽/сутки и другие позиции. Цены, размеры, условия брони и залога.",
  alternates: { canonical: "/catalog/" },
  openGraph: {
    title: "Каталог проката — Beri36, Воронеж",
    description: "Мотошлемы и другие предметы напрокат в Воронеже.",
    url: "/catalog/",
  },
};

export default function CatalogPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link href="/" className="text-sm text-amber-400 hover:underline">
        ← На главную
      </Link>
      <h1 className="font-display mt-4 text-2xl font-extrabold text-amber-50 sm:text-3xl">
        Каталог проката
      </h1>
      <p className="mt-2 text-sm text-zinc-500">
        {SEO_CONFIG.brandName} · {SEO_CONFIG.locationLabel}
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {CATALOG.map((p) => (
          <Link
            key={p.slug}
            href={`/catalog/${p.slug}/`}
            className="rounded-2xl border border-white/10 bg-zinc-900/40 p-5 transition-colors hover:border-amber-500/50"
          >
            <span className="text-xs uppercase tracking-wider text-amber-400">
              {p.categoryName}
            </span>
            <h2 className="font-display mt-1 text-lg font-bold text-amber-50">
              {p.title}
            </h2>
            <p className="mt-2 text-sm text-zinc-400">{p.description}</p>
            <p className="mt-3 font-semibold text-amber-200">
              {formatRub(p.pricePerDay)} / сутки
            </p>
            {p.sizes.length > 0 ? (
              <p className="mt-1 text-xs text-zinc-500">
                Размеры в наличии: {p.sizes.join(", ")}
              </p>
            ) : null}
          </Link>
        ))}
      </div>

      <p className="mt-8 text-sm text-zinc-500">
        Бронь — по телефону{" "}
        <a
          href={`tel:${SEO_CONFIG.phoneE164}`}
          className="text-amber-400 hover:underline"
        >
          {SEO_CONFIG.phoneDisplay}
        </a>{" "}
        или в Telegram.{" "}
        <Link href="/kak-vybrat-shlem/" className="text-amber-400 hover:underline">
          Как выбрать размер шлема →
        </Link>
      </p>
    </article>
  );
}
