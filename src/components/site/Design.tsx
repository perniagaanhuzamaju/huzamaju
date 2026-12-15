import Link from "next/link";
import { href, type Lang } from "@/lib/i18n";
import { COMPANY, waLink } from "@/lib/company";
import { STOCK } from "@/lib/stock";
import { DESIGN_DELIVERABLES, DESIGN_PACKAGES, DESIGN_STEPS } from "@/lib/design";
import { Photo } from "./ui";
import { IconArrow, IconCheck, IconWhatsApp } from "./icons";

const waText = (ms: boolean) => (ms ? "Assalamualaikum, saya berminat dengan servis arkitek & reka bentuk dalaman." : "Hello, I'm interested in architecture & interior design.");

/** Homepage feature section for architecture & interior design. */
export function DesignSection({ lang }: { lang: Lang }) {
  const ms = lang === "ms";
  return (
    <section className="bg-sand py-20 md:py-28">
      <div className="wrap">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
          <div className="relative order-last lg:order-first">
            <div className="grid grid-cols-[1.25fr_1fr] gap-4">
              <Photo src={STOCK.livingRoom} alt={ms ? "Contoh reka bentuk ruang tamu" : "Example living room design"} lang={lang} actual={false} className="h-full min-h-[280px] rounded-[24px]" sizes="(max-width: 1024px) 60vw, 28vw" />
              <div className="grid gap-4">
                <Photo src={STOCK.blueprint} alt={ms ? "Lukisan pelan arkitek" : "Architectural plan drawings"} lang={lang} actual={false} className="aspect-square rounded-[24px]" sizes="(max-width: 1024px) 40vw, 20vw" />
                <Photo src={STOCK.kitchen} alt={ms ? "Contoh reka bentuk dapur" : "Example kitchen design"} lang={lang} actual={false} className="aspect-square rounded-[24px]" sizes="(max-width: 1024px) 40vw, 20vw" />
              </div>
            </div>
            <div className="hv-card absolute -bottom-6 left-4 max-w-[80%] sm:left-6">
              <p className="hv-k">{ms ? "Pilihan pakej" : "Package options"}</p>
              <p className="hv-v">{DESIGN_PACKAGES[lang].map(([k]) => k).join(" · ")}</p>
            </div>
          </div>
          <div>
            <span className="eyebrow">{ms ? "Arkitek & Reka Bentuk Dalaman" : "Architecture & Interior Design"}</span>
            <h2 className="h2">
              {ms ? "Direka oleh pasukan yang akan membinanya." : "Designed by the team that will build it."}
            </h2>
            <p className="lead">
              {ms
                ? "Dari pelan rumah dan kelulusan PBT hingga visual 3D dan reka bentuk dalaman untuk kediaman, kedai dan pejabat. Setiap reka bentuk disemak dengan harga sebenar bahan dan kerja, jadi apa yang anda lihat dalam 3D boleh dibina dalam bajet anda."
                : "From house plans and council approval to 3D visuals and interior design for homes, shops and offices. Every design is checked against real material and labour prices, so what you see in 3D can be built within your budget."}
            </p>
            <ul className="mt-7 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {DESIGN_DELIVERABLES[lang].map((x) => (
                <li key={x} className="flex items-center gap-2.5 text-[15px] font-medium"><IconCheck className="shrink-0 text-gold-strong" /> {x}</li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={href(lang, "/solutions/arkitek-reka-bentuk-dalaman")} className="btn-dark">
                {ms ? "Mula reka bentuk" : "Start your design"} <IconArrow />
              </Link>
              <a href={waLink(waText(ms))} target="_blank" rel="noopener" className="btn-wa">
                <IconWhatsApp /> {COMPANY.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
        <ol className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {DESIGN_STEPS[lang].map(([title, text], i) => (
            <li key={title} className="card p-6">
              <span className="font-mono text-[12px] font-bold text-gold-strong">0{i + 1}</span>
              <h3 className="mt-2 font-bold">{title}</h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-mute">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Extra detail block on the architecture & interior design solutions page. */
export function DesignDetails({ lang }: { lang: Lang }) {
  const ms = lang === "ms";
  return (
    <section className="bg-sand py-20 md:py-24">
      <div className="wrap">
        <span className="eyebrow">{ms ? "Proses kami" : "Our process"}</span>
        <h2 className="h2">{ms ? "Dari idea hingga serah kunci." : "From idea to handover."}</h2>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {DESIGN_STEPS[lang].map(([title, text], i) => (
            <li key={title} className="card p-5">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-sm font-extrabold text-amber">{i + 1}</span>
              <h3 className="mt-4 font-bold">{title}</h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-mute">{text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="text-xl font-extrabold">{ms ? "Apa yang anda terima" : "What you receive"}</h3>
            <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              {DESIGN_DELIVERABLES[lang].map((x) => (
                <li key={x} className="flex items-center gap-2.5 text-[15px] font-medium"><IconCheck className="shrink-0 text-gold-strong" /> {x}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-extrabold">{ms ? "Pilihan pakej" : "Package options"}</h3>
            <div className="mt-5 grid gap-3">
              {DESIGN_PACKAGES[lang].map(([k, v]) => (
                <div key={k} className="card flex items-baseline justify-between gap-4 px-5 py-4">
                  <span className="shrink-0 font-bold">{k}</span>
                  <span className="text-right text-[14px] text-mute">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-10 max-w-3xl text-[14px] leading-relaxed text-mute">
          {ms
            ? "Serahan pelan ke pihak berkuasa tempatan dibuat melalui arkitek atau pelukis pelan bangunan berdaftar. Yuran reka bentuk disebut harga secara bertulis selepas taklimat dan lawatan tapak."
            : "Council plan submissions are made through a registered architect or building draughtsman. Design fees are quoted in writing after the brief and site visit."}
        </p>
      </div>
    </section>
  );
}

export { waText as designWaText };
