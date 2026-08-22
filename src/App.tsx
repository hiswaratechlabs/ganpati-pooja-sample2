import { motion, useScroll, useTransform } from "framer-motion";
import Ambience from "./components/Ambience";
import Countdown from "./components/Countdown";
import Diya from "./components/Diya";
import ScrollReveal from "./components/ScrollReveal";
import SmoothScroll from "./components/SmoothScroll";
import Magnetic from "./components/Magnetic";
import SpotlightCard from "./components/SpotlightCard";
import Marquee from "./components/Marquee";
import Intro from "./components/Intro";
import AudioPlayer from "./components/AudioPlayer";
import { useState, useEffect, useRef } from "react";

const imgPath = "./public/images/";

const galleryRow1 = [
  "image1.jpeg",
  "image2.jpeg",
  "image3.webp",
  "image4.jpeg",
];
const galleryRow2 = [
  "image5.webp",
  "image6.jpeg",
  "image7.webp",
  "image8.webp"
];

const fadeUp = {
  hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { delay: i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

function SectionSeparator() {
  return (
    <div className="relative mx-auto my-6 flex w-full max-w-4xl items-center justify-center py-4 opacity-90">
      <div className="absolute h-px w-full bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
      <div className="relative flex items-center gap-6 bg-[#14061f] px-8">
        <span className="text-xl text-amber-400/40">✧</span>
        <img
          src="/images/mandala.png"
          className="h-12 w-12 animate-spin-slow opacity-70 mix-blend-screen drop-shadow-[0_0_10px_rgba(245,199,107,0.3)]"
          alt=""
        />
        <span className="text-xl text-amber-400/40">✧</span>
      </div>
    </div>
  );
}

function Divider() {
  return (
    <div className="mx-auto my-10 flex max-w-md items-center gap-4 px-6">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-amber-400/60" />
      <span className="text-2xl text-amber-300">✦</span>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-amber-400/60" />
    </div>
  );
}

function SectionTitle({ en, mr }: { en: string; mr: string }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
      className="mb-8 text-center"
    >
      <p className="font-marathi text-2xl text-gold-gradient sm:text-3xl">{mr}</p>
      <h2 className="font-cinzel mt-1 text-sm uppercase tracking-[0.35em] text-amber-200/70 sm:text-base">
        {en}
      </h2>
    </motion.div>
  );
}

const events = [
  {
    mr: "सत्यनारायण महापूजा",
    en: "SATYANARAYAN MAHAPUJA",
    desc: "श्री गणपती स्थापना निमित्त आयोजित मंगलमय सत्यनारायण महापूजा.",
    icon: "🕉️",
  },
  {
    mr: "सत्यनारायण कथा",
    en: "SATYANARAYAN KATHA",
    desc: "श्री सत्यनारायण देवाची कथा व पूजन विधी.",
    icon: "📖",
  },
  {
    mr: "महाआरती व महाप्रसाद",
    en: "AARTI & MAHAPRASAD",
    desc: "आरतीनंतर महाप्रसादाचे सस्नेह आयोजन.",
    icon: "🪔",
  },
];

const timelineEvents = [
  { time: "09:00 AM", mr: "सत्यनारायण महापूजा", en: "Satyanarayan Mahapuja", desc: "श्री गणपती स्थापना निमित्त आयोजित सत्यनारायण महापूजा." },
  { time: "10:30 AM", mr: "सत्यनारायण कथा", en: "Satyanarayan Katha", desc: "श्री सत्यनारायण देवाची कथा व पूजन विधी." },
  { time: "12:00 PM", mr: "आरती व नैवेद्य", en: "Aarti & Naivedya", desc: "पूजा सांगता, आरती व नैवेद्य." },
  { time: "01:00 PM", mr: "महाप्रसाद", en: "Mahaprasad", desc: "सर्व उपस्थितांसाठी महाप्रसाद." },
];

export default function App() {
  const [introFinished, setIntroFinished] = useState(false);
  const galleryRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: galleryRef,
    offset: ["start end", "end start"],
  });

  const x1 = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-15%", "0%"]);

  useEffect(() => {
    if (!introFinished) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [introFinished]);

  return (
    <>
      <AudioPlayer />
      {!introFinished && <Intro onComplete={() => setIntroFinished(true)} />}
      <SmoothScroll>
        <motion.div
          initial={{ scale: 1.1, filter: "blur(20px)" }}
          animate={{ scale: introFinished ? 1 : 1.1, filter: introFinished ? "blur(0px)" : "blur(20px)" }}
          transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
          className="relative min-h-screen overflow-x-clip bg-[#14061f]"
        >
          {/* deep radial glow backdrop */}
          <div
            className="pointer-events-none fixed inset-0 z-0"
            style={{
              background:
                "radial-gradient(circle at 50% -10%, rgba(120,30,80,0.55), transparent 55%), radial-gradient(circle at 80% 90%, rgba(80,20,60,0.5), transparent 50%), radial-gradient(circle at 15% 60%, rgba(60,15,90,0.45), transparent 55%)",
            }}
          />
          <Ambience />
          <ScrollReveal />

          {/* ================= HERO ================= */}
          <header className="relative z-10 flex min-h-screen flex-col items-center justify-center px-5 py-16 text-center">
            {/* rotating mandalas */}
            <img
              src="/images/mandala.png"
              alt=""
              className="animate-spin-slow pointer-events-none absolute left-1/2 top-1/2 w-[130vw] max-w-[900px] -translate-x-1/2 -translate-y-1/2 opacity-[0.13] mix-blend-screen sm:w-[80vw]"
            />
            <img
              src="/images/mandala.png"
              alt=""
              className="animate-spin-rev pointer-events-none absolute left-1/2 top-1/2 w-[80vw] max-w-[520px] -translate-x-1/2 -translate-y-1/2 opacity-[0.10] mix-blend-screen"
            />

            <motion.p
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="font-marathi text-lg text-amber-200/80 sm:text-xl"
            >
              ॥ श्री गणेशाय नमः ॥
            </motion.p>

            {/* Ganesha 3D float */}
            <div className="scene my-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.6, rotateY: 40 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="preserve-3d animate-floaty"
              >
                <div className="relative">
                  <div className="animate-glow absolute inset-0 rounded-full bg-amber-400/30 blur-3xl" />
                  <img
                    src="/images/ganesha.png"
                    alt="Lord Ganesha"
                    className="relative mx-auto h-52 w-52 rounded-full object-cover sm:h-64 sm:w-64"
                    style={{
                      maskImage: "radial-gradient(circle, #000 60%, transparent 72%)",
                      WebkitMaskImage: "radial-gradient(circle, #000 60%, transparent 72%)",
                      filter: "drop-shadow(0 20px 40px rgba(255,150,40,0.35))",
                    }}
                  />
                </div>
              </motion.div>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="font-marathi text-gold-gradient text-4xl leading-tight drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)] sm:text-6xl"
            >
              श्री गणपती स्थापना निमित्त
              <br />
              <span className="font-yatra text-3xl sm:text-5xl">सत्यनारायण महापूजा</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="mt-4 font-cinzel text-xs uppercase tracking-[0.4em] text-amber-200/70 sm:text-sm"
            >
              A Sacred Family Celebration · 2026
            </motion.p>

            {/* date chip */}
            <Magnetic>
              <motion.div
                initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="card-3d mt-7 rounded-full px-7 py-3"
              >
                <span className="font-cinzel text-lg tracking-wide text-amber-100 sm:text-xl">
                  सोमवार • १४ सप्टेंबर २०२६
                </span>
              </motion.div>
            </Magnetic>

            <div className="mt-9 w-full max-w-xl">
              <Countdown />
            </div>

            <motion.a
              href="#invite"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4 }}
              className="mt-10 flex flex-col items-center text-amber-200/70"
            >
              <span className="text-xs uppercase tracking-[0.3em]">Scroll</span>
              <motion.span
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 1.6 }}
                className="text-2xl"
              >
                ⌄
              </motion.span>
            </motion.a>
          </header>

          <Marquee text="॥ श्री गणेशाय नमः ॥ • GANPATI BAPPA MORYA • " />

          {/* ================= INVITATION / SHLOKA ================= */}
          <section id="invite" className="relative z-10 px-5 pt-4 pb-12">
            <div className="mx-auto flex justify-center gap-10">
              <Diya className="animate-floaty" />
              <Diya className="animate-floaty" />
              <Diya className="animate-floaty" />
            </div>
            <Divider />
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              className="mx-auto max-w-2xl text-center"
            >
              <p className="font-marathi text-xl leading-relaxed text-amber-100/90 sm:text-2xl">
                “वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।
                <br />
                निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥”
              </p>
              <p className="mt-8 font-marathi text-lg leading-relaxed text-amber-50/90 sm:text-xl">
                श्री गणपती स्थापना निमित्त आयोजित सत्यनारायण महापूजेस आपणांस सहकुटुंब सस्नेह निमंत्रण.
              </p>
              <p className="mt-6 font-cormorant text-base italic text-amber-200/60">
                With the blessings of Lord Ganesha, we warmly invite you and your family
                to join us for the auspicious Satyanarayan Mahapuja.
              </p>
            </motion.div>
          </section>

          <SectionSeparator />

          {/* ================= EVENT CARDS ================= */}
          <section className="relative z-10 px-5 py-8">
            <SectionTitle mr="कार्यक्रमाची रूपरेषा" en="The Celebrations" />
            <div className="mx-auto flex max-w-5xl flex-col gap-6 md:grid md:grid-cols-3 md:gap-8 pb-4">
              {events.map((e, i) => (
                <motion.div
                  key={e.en}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  <SpotlightCard className="group relative flex h-full flex-col items-center justify-center p-8 text-center sm:p-10">
                    <div
                      className="mb-6 inline-flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl text-4xl shadow-inner ring-1 ring-white/10"
                      style={{
                        background: "linear-gradient(145deg, rgba(245,199,107,0.1), rgba(74,14,46,0.2))",
                      }}
                    >
                      {e.icon}
                    </div>
                    <h3 className="font-marathi text-2xl text-gold-gradient sm:text-3xl">{e.mr}</h3>
                    <p className="font-cinzel mt-2 text-xs uppercase tracking-[0.25em] text-amber-200/60">
                      {e.en}
                    </p>
                    <p className="mt-6 font-marathi text-base leading-relaxed text-amber-50/75">
                      {e.desc}
                    </p>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </section>

          <SectionSeparator />

          {/* ================= TIMELINE ================= */}
          <section className="relative z-10 px-5 py-8 md:py-16">
            <SectionTitle mr="दिवसाचा क्रम" en="Order of the Day" />
            <div className="mx-auto max-w-4xl pb-4 mt-10">
              <SpotlightCard className="overflow-hidden p-6 sm:p-12 border border-amber-500/10">
                <div className="relative">
                  {/* Vertical line */}
                  <div className="absolute left-[23px] top-4 bottom-4 w-px bg-gradient-to-b from-amber-500/10 via-amber-500/40 to-amber-500/10 sm:left-[144px]" />
                  
                  <div className="flex flex-col gap-10 sm:gap-14">
                    {timelineEvents.map((t, i) => (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        className="group relative flex flex-col pl-16 sm:flex-row sm:items-center sm:gap-12 sm:pl-0"
                      >
                        {/* Time indicator container (Desktop: 120px wide) */}
                        <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full border border-amber-500/20 bg-[#1a0b2e]/80 shadow-[0_0_15px_rgba(245,199,107,0.1)] transition-all group-hover:border-amber-400/50 group-hover:shadow-[0_0_20px_rgba(245,199,107,0.3)] sm:relative sm:top-0 sm:h-auto sm:w-[120px] sm:shrink-0 sm:justify-end sm:rounded-none sm:border-none sm:bg-transparent sm:shadow-none">
                          <div className="hidden sm:block rounded-xl border border-amber-500/10 bg-amber-500/5 px-4 py-3 text-center backdrop-blur-md transition-all duration-300 group-hover:border-amber-500/40 group-hover:bg-amber-500/10 group-hover:shadow-[0_0_15px_rgba(245,199,107,0.15)] group-hover:-translate-y-1">
                            <span className="font-cinzel text-sm font-bold tracking-widest text-amber-300">
                              {t.time}
                            </span>
                          </div>
                          {/* Mobile time label (Icon style) */}
                          <span className="font-cinzel text-xs font-semibold tracking-wider text-amber-300 sm:hidden">
                            {t.time.split(" ")[0]}
                          </span>
                        </div>
                        
                        {/* Timeline decorative node */}
                        <div className="hidden sm:flex absolute left-[144px] top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#14061f] z-10 transition-transform duration-500 group-hover:rotate-90 group-hover:scale-125">
                          <img src="/images/mandala.png" className="h-full w-full opacity-80 mix-blend-screen drop-shadow-[0_0_10px_rgba(245,199,107,0.8)]" alt="" />
                        </div>
                        
                        {/* Content area */}
                        <div className="flex-1 rounded-3xl border border-white/5 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 group-hover:border-amber-500/20 group-hover:bg-black/40 group-hover:shadow-[0_8px_30px_rgba(245,199,107,0.1)]">
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                            <div>
                              <h3 className="font-marathi text-2xl text-gold-gradient transition-all duration-300 group-hover:text-amber-200">{t.mr}</h3>
                              <p className="font-cinzel mt-1 text-xs uppercase tracking-[0.2em] text-amber-200/50">
                                {t.en}
                              </p>
                            </div>
                            {/* Shows full time on mobile inside the card for clarity */}
                            <div className="inline-flex shrink-0 items-center justify-center rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1.5 sm:hidden self-start">
                              <span className="font-cinzel text-xs font-bold tracking-wider text-amber-300">{t.time}</span>
                            </div>
                          </div>
                          <div className="mt-5 h-px w-16 bg-gradient-to-r from-amber-500/50 to-transparent transition-all duration-500 group-hover:w-full" />
                          <p className="mt-4 font-marathi text-base leading-relaxed text-amber-50/80">
                            {t.desc}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </section>

          <SectionSeparator />

          {/* ================= CINEMATIC GALLERY ================= */}
          <section ref={galleryRef} className="relative z-10 overflow-hidden py-10">
            <SectionTitle mr="मंगलमय क्षण" en="Divine Memories" />
            <div className="mt-10 flex flex-col gap-8">
              {/* Row 1 */}
              <div className="flex w-full gap-4 overflow-x-auto px-5 pb-4 snap-x snap-mandatory hide-scrollbar md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:px-5 md:pb-0">
                {galleryRow1.map((src, i) => (
                  <div key={i} className="relative h-64 w-[80vw] flex-none snap-center sm:h-80 sm:w-[45vw] md:h-64 md:w-auto lg:h-80 xl:h-96">
                    <SpotlightCard className="group h-full w-full overflow-hidden p-2">
                      <img src={imgPath + src} alt="Ganesha" className="h-full w-full rounded-2xl object-cover transition-transform duration-700 group-hover:scale-110" />
                    </SpotlightCard>
                  </div>
                ))}
              </div>

              {/* Row 2 */}
              <div className="flex w-full gap-4 overflow-x-auto px-5 pb-4 snap-x snap-mandatory hide-scrollbar md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:px-5 md:pb-0">
                {galleryRow2.map((src, i) => (
                  <div key={i} className="relative h-64 w-[80vw] flex-none snap-center sm:h-80 sm:w-[45vw] md:h-64 md:w-auto lg:h-80 xl:h-96">
                    <SpotlightCard className="group h-full w-full overflow-hidden p-2">
                      <img src={imgPath + src} alt="Ganesha" className="h-full w-full rounded-2xl object-cover transition-transform duration-700 group-hover:scale-110" />
                    </SpotlightCard>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <SectionSeparator />

          {/* ================= VENUE ================= */}
          <section className="relative z-10 px-5 py-8 md:py-12">
            <SectionTitle mr="स्थळ" en="The Venue" />
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              className="mx-auto max-w-4xl"
            >
              <SpotlightCard className="p-0">
                <div className="grid md:grid-cols-5">
                  <div className="p-10 md:col-span-3">
                    <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/10 text-3xl ring-1 ring-amber-500/20">
                      📍
                    </div>
                    <h3 className="font-marathi text-3xl text-gold-gradient">
                      जोशी निवास
                    </h3>
                    <p className="mt-4 font-cormorant text-xl leading-relaxed text-amber-50/85">
                      Joshi Nivas, Shivaji Nagar,
                      <br />
                      Near Shri Vitthal Mandir,
                      <br />
                      Pune, Maharashtra 411005
                    </p>
                    <a
                      href="https://maps.google.com/?q=Shivaji+Nagar+Pune"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-8 inline-block rounded-full border border-amber-300/40 bg-amber-400/15 px-8 py-3.5 font-cinzel text-sm uppercase tracking-widest text-amber-50 backdrop-blur-sm transition-all hover:bg-amber-400/30 hover:shadow-[0_0_30px_rgba(245,199,107,0.3)]"
                    >
                      Get Directions
                    </a>
                  </div>
                  <div className="group relative min-h-[250px] overflow-hidden md:col-span-2">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                      style={{
                        backgroundImage:
                          "linear-gradient(135deg, rgba(74,14,46,0.3), rgba(26,11,46,0.7)), url('/images/mandala.png')",
                        backgroundBlendMode: "screen",
                      }}
                    />
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          </section>

          <SectionSeparator />

          {/* ================= RSVP ================= */}
          <section className="relative z-10 px-5 py-8 md:py-12">
            <SectionTitle mr="संपर्क व निमंत्रण" en="RSVP & Blessings" />
            <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
              {[
                { name: "श्री. अनिल जोशी", role: "Anil Joshi", phone: "+91 98765 XXXXX" },
                { name: "सौ. सुनीता जोशी", role: "Sunita Joshi", phone: "+91 98765 XXXXX" },
              ].map((c, i) => (
                <Magnetic key={c.role} className="block h-full">
                  <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="block h-full">
                    <SpotlightCard className="flex h-full flex-col items-center justify-center text-center">
                      <p className="font-marathi text-2xl text-gold-gradient">{c.name}</p>
                      <p className="font-cormorant mt-2 text-lg italic text-amber-200/60">{c.role}</p>
                      <p className="font-cinzel mt-5 rounded-full bg-amber-500/10 px-5 py-2 text-sm tracking-wider text-amber-100 ring-1 ring-amber-500/20 transition-all hover:bg-amber-500/20">
                        📞 {c.phone}
                      </p>
                    </SpotlightCard>
                  </a>
                </Magnetic>
              ))}
            </div>
          </section>

          <Marquee text="॥ शुभं भवतु ॥ • AWAITING YOUR PRESENCE • " />

          {/* ================= FOOTER ================= */}
          <footer className="relative z-10 px-5 pb-14 pt-8 text-center">
            <Divider />
            <div className="mb-6 flex justify-center gap-8">
              <Diya className="animate-floaty" />
              <Diya className="animate-floaty" />
            </div>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="font-marathi text-2xl text-gold-gradient"
            >
              आपल्या शुभ आशीर्वादांनी सोहळ्याची शोभा वाढवावी...
            </motion.p>
            <p className="mt-2 font-cormorant text-lg italic text-amber-100/70">
              Awaiting your gracious presence...
            </p>
            <p className="mt-6 font-marathi text-lg uppercase tracking-widest text-amber-200/60">
              — जोशी परिवार —
            </p>
            <p className="mt-4 font-marathi text-lg text-amber-300/80">॥ श्री गणेशाय नमः ॥</p>
            <p className="mt-12 font-cinzel text-xs tracking-wider text-amber-100/40">
              Developed by HiSwaraTechLabs - <a href="tel:9049261203" className="hover:text-amber-200/80 transition-colors">(9049261203)</a>
            </p>
          </footer>
        </motion.div>
      </SmoothScroll>
    </>
  );
}
