import type { Metadata } from "next";
import Link from "next/link";
import { HelmetSizeChart } from "@/components/HelmetSizeChart";
import { SEO_CONFIG } from "@/config/seo";

export const metadata: Metadata = {
  title: "Как выбрать мотошлем по размеру — гид по посадке",
  description:
    "Как измерить голову и подобрать размер мотошлема: таблица размеров, проверка посадки, чем отличается модульный шлем. Прокат шлема в Воронеже — Beri36.",
  alternates: { canonical: "/kak-vybrat-shlem/" },
  openGraph: {
    title: "Как выбрать мотошлем по размеру — Beri36",
    description:
      "Таблица размеров, проверка посадки и советы перед первой поездкой в шлеме.",
    url: "/kak-vybrat-shlem/",
  },
};

const STEPS = [
  {
    n: "1",
    title: "Измерьте обхват головы",
    text: "Сантиметровая лента должна проходить над бровями и ушами, а сзади — по самой выступающей точке затылка. Держите ленту плотно, но не стягивайте кожу. Измерьте два-три раза и возьмите наибольшее значение.",
  },
  {
    n: "2",
    title: "Сверьтесь с таблицей",
    text: "Производители указывают диапазон обхвата в сантиметрах. Если замер оказался между двумя размерами, для новой подкладки обычно выбирают меньший — она слегка разносится. Но примерить перед оплатой всё равно нужно.",
  },
  {
    n: "3",
    title: "Проверьте посадку на месте",
    text: "Шлем должен сидеть плотно, не давить отдельными точками и не вращаться вокруг головы. Возьмитесь двумя руками за бока шлема и попробуйте слегка повернуть его: кожа головы должна двигаться вместе с подкладкой. Ремешок застёгнут, под подбородком проходит один-два пальца.",
  },
];

export default function HelmetGuidePage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link href="/" className="text-sm text-amber-400 hover:underline">
        ← На главную
      </Link>
      <h1 className="font-display mt-4 text-2xl font-extrabold text-amber-50 sm:text-3xl">
        Как выбрать мотошлем по размеру
      </h1>
      <p className="mt-2 text-sm text-zinc-500">
        Прокат {SEO_CONFIG.cityInFormat} · {SEO_CONFIG.brandName}
      </p>

      <p className="mt-6 text-zinc-300">
        Неправильно выбранный размер — главная причина, по которой шлем мешает
        в первой поездке: большой болтается и перекрывает обзор, маленький давит.
        Ниже — короткая инструкция, как подобрать размер дома и что проверить
        перед тем, как выезжать.
      </p>

      <ol className="mt-8 space-y-5">
        {STEPS.map((step) => (
          <li
            key={step.n}
            className="rounded-2xl border border-white/10 bg-zinc-900/40 p-5"
          >
            <h2 className="font-display text-lg font-bold text-amber-50">
              {step.n}. {step.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              {step.text}
            </p>
          </li>
        ))}
      </ol>

      <section className="mt-8 rounded-2xl border border-white/10 bg-zinc-900/40 p-5">
        <h2 className="font-display text-xl text-amber-50">
          Таблица размеров
        </h2>
        <p className="mt-1 text-sm text-zinc-400">
          Типовая сетка для модульных мотошлемов: обхват головы в сантиметрах.
        </p>
        <HelmetSizeChart className="mt-4" />
        <p className="mt-3 text-xs text-zinc-500">
          У разных производителей размеры могут немного отличаться. В наличии
          Beri36 — размеры M и L; перед оплатой шлем можно примерить.
        </p>
      </section>

      <section className="mt-8 space-y-3 text-sm leading-relaxed text-zinc-300">
        <h2 className="font-display text-xl text-amber-50">
          Модульный шлем: на что обратить внимание
        </h2>
        <p>
          В прокате — JIEKAI JK902: модульная конструкция с поднимаемым визором
          и солнцезащитными очками. Такой шлем подходит для экзамена в ГИБДД,
          короткой поездки с пассажиром или первых выездов. Проверьте, что визор
          поднимается и опускается без заеданий, а застёжка ремешка закрывается
          одной рукой.
        </p>
        <p>
          Перед поездкой наденьте шлем, застегните ремешок и постойте в нём
          минуту. Если через 30–60 секунд появляется резкая боль или немеет
          голова — размер не ваш. Лёгкое равномерное давление по бокам — нормально:
          подкладка должна держать голову.
        </p>
        <p>
          Не используйте шлем после серьёзного удара и не покупайте б/у без
          истории. Для пассажира нужен отдельный шлем подходящего размера.
        </p>
      </section>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/catalog/jiekai-jk902-black-matt/"
          className="inline-flex min-h-11 items-center rounded-full bg-amber-500 px-4 font-semibold text-zinc-950 hover:bg-amber-400"
        >
          Шлем JIEKAI JK902 — 500 ₽/сутки
        </Link>
        <Link
          href="/faq/"
          className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-4 text-amber-200 hover:border-amber-400"
        >
          Частые вопросы о прокате
        </Link>
      </div>

      <p className="mt-8 text-sm text-zinc-500">
        Остались вопросы?{" "}
        <a
          href={`tel:${SEO_CONFIG.phoneE164}`}
          className="text-amber-400 hover:underline"
        >
          {SEO_CONFIG.phoneDisplay}
        </a>{" "}
        или{" "}
        <a
          href={SEO_CONFIG.telegram}
          target="_blank"
          rel="noopener noreferrer"
          className="text-amber-400 hover:underline"
        >
          Telegram
        </a>
        .
      </p>
    </article>
  );
}
