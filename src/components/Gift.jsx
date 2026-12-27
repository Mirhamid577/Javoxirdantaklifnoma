import { useState } from "react";
import { Copy, Check } from "lucide-react";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";

export default function Gift({ data }) {
  const [copied, setCopied] = useState(false);

  const copyCard = async () => {
    try {
      await navigator.clipboard.writeText(data.giftCardNumber);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Section>
      <Reveal className="relative z-10 flex flex-col items-center">
        <img
          src={data.media.iconGift}
          alt=""
          width={128}
          height={128}
          loading="lazy"
          className="mb-3 h-28 w-28 object-contain"
        />
        <h2 className="font-great-vibes text-[44px] leading-tight text-[#a3233a]">
          Подарок
        </h2>
      </Reveal>

      <Reveal delay={0.1} className="relative z-10 mt-5 max-w-[310px]">
        <p className="font-cormorant-garamond text-xl italic leading-snug text-[#3b2a25]">
          {data.giftText}
        </p>
      </Reveal>

      <Reveal delay={0.2} y={30} className="relative z-10 mt-8 w-full max-w-[340px]">
        <div className="relative w-full rounded-3xl border border-[#e7d3c8] bg-[#fffaf6]/80 px-6 py-7 shadow-[0_20px_50px_rgba(120,70,60,0.12)] backdrop-blur-sm">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a3233a]/70">
            Номер карты
          </p>
          <p className="mt-2 whitespace-nowrap font-playfair text-[clamp(17px,5vw,22px)] tracking-[0.08em] tabular-nums text-[#1f1512]">
            {data.giftCardNumber}
          </p>
          <p className="mt-3 font-great-vibes text-2xl text-[#a3233a] [overflow-wrap:anywhere]">
            {data.giftCardOwner}
          </p>
          <button
            type="button"
            onClick={copyCard}
            className="mx-auto mt-5 flex items-center gap-2 rounded-full bg-[#d98b98] px-7 py-3 font-cormorant-garamond text-lg italic text-white shadow-md transition-transform active:scale-95"
          >
            {copied ? (
              <Check size={16} aria-hidden="true" />
            ) : (
              <Copy size={16} aria-hidden="true" />
            )}
            {copied ? "Скопировано" : "Копировать"}
          </button>
        </div>
      </Reveal>
    </Section>
  );
}
