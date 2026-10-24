import { useState } from "react";
import { Send } from "lucide-react";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";

export default function Wishes({ data }) {
  const [wishes, setWishes] = useState(data.wishes || []);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const submit = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedMessage) return;
    setWishes((prev) => [
      {
        id: `local-${Date.now()}`,
        name: trimmedName,
        message: trimmedMessage,
      },
      ...prev,
    ]);
    setName("");
    setMessage("");
  };

  return (
    <Section>
      <Reveal className="relative z-10 flex flex-col items-center">
        <h2 className="font-great-vibes text-[44px] leading-tight text-[#a3233a]">
          Tilaklar
        </h2>
        <p className="mt-2 max-w-[300px] font-cormorant-garamond text-lg italic leading-snug text-[#3b2a25]/85">
          To'y egaslariga o'z ezgu tilaklaringizni qoldiring
        </p>
      </Reveal>

      <Reveal delay={0.1} className="relative z-10 mt-5 w-full max-w-[360px]">
        <div className="relative w-full rounded-3xl border border-[#e7d3c8] bg-[#fffaf6]/80 p-4 shadow-[0_20px_50px_rgba(120,70,60,0.12)] backdrop-blur-sm">
          <form className="space-y-3" onSubmit={submit}>
            <input
              required
              maxLength={100}
              aria-label="Ismingiz"
              placeholder="Ismingiz"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="w-full rounded-xl border border-[#e7d3c8] bg-white/70 px-4 py-3 font-cormorant-garamond text-lg italic text-[#3b2a25] placeholder:text-[#3b2a25]/40 focus:border-[#a3233a]/50 focus:outline-none"
            />
            <textarea
              required
              rows={2}
              maxLength={500}
              aria-label="Kelin-kuyovga tilagingiz..."
              placeholder="Kelin-kuyovga tilagingiz..."
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className="w-full resize-none rounded-xl border border-[#e7d3c8] bg-white/70 px-4 py-3 font-cormorant-garamond text-lg italic text-[#3b2a25] placeholder:text-[#3b2a25]/40 focus:border-[#a3233a]/50 focus:outline-none"
            />
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#b98a91] py-3 font-cormorant-garamond text-lg italic text-white shadow-md transition-transform active:scale-[0.98]"
            >
              <Send size={16} aria-hidden="true" />
              Tilak yuborish
            </button>
          </form>
        </div>
      </Reveal>

      <ul className="no-scrollbar relative z-10 mt-4 max-h-[52dvh] w-full max-w-[360px] space-y-2.5 overflow-y-auto">
        {wishes.map((wish, index) => (
          <Reveal
            key={wish.id}
            y={14}
            blur={0}
            duration={0.6}
            amount={0.35}
            delay={Math.min(index * 0.05, 0.3)}
            className="rounded-2xl border border-[#ecdcd3] bg-[#fffaf6]/80 px-4 py-3 text-left"
          >
            <p className="font-great-vibes text-xl text-[#a3233a] [overflow-wrap:anywhere]">
              {wish.name}
            </p>
            <p className="font-cormorant-garamond text-base italic leading-snug text-[#3b2a25] [overflow-wrap:anywhere]">
              {wish.message}
            </p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
