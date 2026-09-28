import Nav from "@/components/Nav";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight } from "lucide-react";

const b = import.meta.env.BASE_URL;

const PLAYLISTS = [
  {
    id: "PLVoaXKRxO25o_ttbnjnFnxUmuXJ6QB350",
    title: "108 Ramarchan Mahayagya: Ceremony Recordings",
    desc: "Full recordings from the ceremony days: Ram Naam Sankirtan, Ramcharitmanas Path, and the sacred fire offerings.",
  },
  {
    id: "PLVoaXKRxO25p2flnb8Hql_iGwfEv7eFBk",
    title: "Satsang & Teachings: Shri Ram Series",
    desc: "Teachings and discourses by Jagadguru Mahayogi Siddhababa on the life and dharma of Bhagwan Shri Ram, offered during the Mahayagya.",
  },
];

export default function RamarchanDetail() {
  return (
    <div className="min-h-screen bg-[#faf9f6] font-['Inter']">
      <Nav />

      {/* ── HERO ── */}
      <section className="relative h-[60vh] min-h-[420px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={`${b}images/ramarchan-mahayagya.jpg`}
            alt="108 Ramarchan Mahayagya, collective offering to Bhagwan Shri Ram"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a0803]/75 via-[#2c1205]/45 to-[#faf9f6]" />
        </div>
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-[#e8c56a]/60" />
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
              <path d="M12 2C12 2 15 9 22 12C22 12 15 15 12 22C12 22 9 15 2 12C2 12 9 9 12 2Z" stroke="#e8c56a" strokeWidth="1.5" fill="none"/>
            </svg>
            <div className="h-px w-10 bg-[#e8c56a]/60" />
          </div>
          <p className="text-[#e8c56a] text-xs uppercase tracking-[0.3em] font-medium mb-3">Nepal · 2023</p>
          <h1 className="font-['Cormorant_Garamond'] text-5xl md:text-6xl font-light text-white leading-tight">
            108 Ramarchan Mahayagya
          </h1>
          <p className="text-[#f0e4c8] text-base tracking-widest uppercase font-light mt-4">
            The Complete Worship of Lord Ram
          </p>
        </div>
      </section>

      {/* ── BREADCRUMB ── */}
      <div className="bg-[#faf9f6] border-b border-[#e8dece]">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <Link href="/events" className="inline-flex items-center gap-2 text-sm text-[#b8892a] hover:text-[#9a6f1e] transition-colors font-medium">
            <ArrowLeft size={15} />
            Back to Events
          </Link>
        </div>
      </div>

      {/* ── STATS BANNER ── */}
      <section className="bg-[#1a0c03] py-10 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "108", label: "Complete Ramarchans" },
            { value: "Full Day", label: "for each Ramarchan" },
            { value: "2023", label: "Year of the Mahayagya" },
            { value: "Chaturmas", label: "season of the Mahayagya" },
          ].map(({ value, label }) => (
            <div key={label}>
              <p className="font-['Cormorant_Garamond'] text-3xl md:text-4xl text-[#e8c56a] font-light">{value}</p>
              <p className="text-[#c8a96a]/70 text-sm uppercase tracking-[0.2em] mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CONTEXT ── */}
      <section className="py-20 px-6 bg-[#faf9f6]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#b8892a] text-xs uppercase tracking-[0.3em] font-medium mb-3">The Context</p>
            <div className="w-12 h-px bg-[#b8892a]/40 mx-auto" />
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-5 text-[#4a3f35] text-base leading-relaxed">
              <p>
                During Chaturmas in 2023, Jagadguru Mahayogi Siddhababa convened the 108 Ramarchan Mahayagya, a collective offering of 108 complete, full-day Ramarchan ceremonies to Bhagwan Shri Ram and Sita Mata.
              </p>
              <p>
                <em>Ramarchan</em> is a complete Vedic worship that honours the wider divine family before culminating in the invocation of Shri Sita Ram. Each ceremony unfolds over a full day through mantra, offerings, prayer, and the sharing of prasad. Completing 108 such ceremonies during Chaturmas was an act of collective devotion for the welfare of all beings.
              </p>
              <p>
                The ceremony drew Vedic scholars, devoted seekers, and community members from across Nepal, India, and the Academy's international centres, united in a single current of bhakti, offering all to the Maryada Purushottam, the Supreme Ideal of Dharma.
              </p>
            </div>
            <div className="bg-[#f4ede0] rounded-2xl p-8 border border-[#e8dece]">
              <p className="font-['Cormorant_Garamond'] text-2xl text-[#5c3d1e] italic leading-snug mb-4">
                "Bhagwan Shri Ram is not merely a historical figure; he is the living ideal of the fully human and the fully divine, the one whose name alone is liberation."
              </p>
              <p className="text-[#9a8f84] text-sm">Jagadguru Mahayogi Siddhababa</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT IS RAMARCHAN ── */}
      <section className="py-20 px-6 bg-[#f4ede0]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#b8892a] text-xs uppercase tracking-[0.3em] font-medium mb-3">The Practice</p>
            <h2 className="font-['Cormorant_Garamond'] text-4xl text-[#2c1a08] font-light">What is Ramarchan?</h2>
            <div className="w-12 h-px bg-[#b8892a]/40 mx-auto mt-4" />
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-5 text-[#4a3f35] text-base leading-relaxed">
              <p>
                <em>Archan</em> (from the Sanskrit <em>arc</em>, meaning "to praise" or "to honour") is worship through offerings and the recitation of divine names. In Ramarchan, worship begins by honouring the guardians of the directions, sages, Vastu deities, planets, celestial beings, and the 33 koti devatas, before culminating in the invocation of Shri Sita Ram.
              </p>
              <p>
                A complete Ramarchan takes a full day. Mantra, flower offerings, sanctified materials, and the participation of devotees bring the worship together. Offerings made first to Shri Sita Ram and then to Hanuman Ji become Mahaprasad, shared generously with all.
              </p>
              <p>
                The tradition tells of Parvati asking Shiva for a path that serves the welfare of the world; Shiva reveals Ramarchan as a practice of devotion and compassion. Another account tells of Brahma receiving guidance to perform Ramarchan before beginning creation.
              </p>
              <p>
                Performed for <em>lok kalyan</em>, the welfare of all beings, Ramarchan is a prayer for peace, the removal of obstacles, and inner transformation. The spiritual merit of one Ramarchan is traditionally regarded as equivalent to that of more than 1,000 Ashwamedha Yagyas.
              </p>
            </div>
            <div className="space-y-4">
              <div className="bg-[#faf9f6] rounded-xl border border-[#e8dece] p-5">
                <p className="text-[#b8892a] text-sm uppercase tracking-[0.2em] font-semibold mb-1">The Worship</p>
                <p className="text-[#3a2f28] text-sm leading-relaxed">The divine family of creation is honoured first, with the ceremony culminating in worship of Shri Sita Ram.</p>
              </div>
              <div className="bg-[#faf9f6] rounded-xl border border-[#e8dece] p-5">
                <p className="text-[#b8892a] text-sm uppercase tracking-[0.2em] font-semibold mb-1">The Number</p>
                <p className="text-[#3a2f28] text-sm leading-relaxed">108 is a sacred number in Vedic practice, reflected in the beads of a mala. The average Earth-to-Sun distance is about 108 times the Sun's diameter; the average Earth-to-Moon distance is roughly 110 times the Moon's diameter. These are approximate ratios, not fixed measurements.</p>
              </div>
              <div className="bg-[#faf9f6] rounded-xl border border-[#e8dece] p-5">
                <p className="text-[#b8892a] text-sm uppercase tracking-[0.2em] font-semibold mb-1">The Prasad</p>
                <p className="text-[#3a2f28] text-sm leading-relaxed">Sharing prasad with all is a central tenet of Ramarchan. After offerings are made to Shri Sita Ram and Hanuman Ji, the Mahaprasad is distributed generously to everyone, expressing that the blessings of the yagya are meant for all.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── VIDEO PLAYLISTS ── */}
      <section className="py-20 px-6 bg-[#faf9f6] border-t-4 border-[#d6b77a]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#b8892a] text-xs uppercase tracking-[0.3em] font-medium mb-3">Watch</p>
            <h2 className="font-['Cormorant_Garamond'] text-4xl text-[#2c1a08] font-light">Ceremony Recordings</h2>
            <p className="text-[#6a5c48] text-base mt-4 max-w-xl mx-auto leading-relaxed">
              The complete ceremony recordings and teachings from the 108 Ramarchan Mahayagya, available on the Himalayan Siddha Mahayog YouTube channel.
            </p>
            <div className="w-12 h-px bg-[#b8892a]/40 mx-auto mt-4" />
          </div>
          <div className="space-y-12">
            {PLAYLISTS.map(({ id, title, desc }) => (
              <div key={id}>
                <div className="mb-4">
                  <h3 className="font-['Cormorant_Garamond'] text-2xl text-[#2c1a08] font-light">{title}</h3>
                  <p className="text-[#6a5c48] text-sm mt-1 leading-relaxed">{desc}</p>
                </div>
                <div className="rounded-2xl overflow-hidden shadow-xl border border-[#e8dece] aspect-video w-full">
                  <iframe
                    src={`https://www.youtube.com/embed/videoseries?list=${id}`}
                    title={title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
                <p className="text-[#9a8f84] text-xs mt-2 text-right uppercase tracking-[0.15em]">
                  Himalayan Siddha Mahayog · YouTube Channel
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLOSING QUOTE ── */}
      <section className="relative py-28 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={`${b}images/ramarchan-mahayagya.jpg`}
            alt=""
            aria-hidden
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/72" />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="mx-auto mb-6 opacity-60">
            <path d="M12 2C12 2 15 9 22 12C22 12 15 15 12 22C12 22 9 15 2 12C2 12 9 9 12 2Z" stroke="#e8c56a" strokeWidth="1.2" fill="none"/>
          </svg>
          <blockquote className="font-['Cormorant_Garamond'] text-3xl md:text-4xl text-white font-light italic leading-snug mb-6">
            "Those who participated in the 108 Ramarchan Mahayagya carried home not merely memories, but a tangible shift in their inner state, the fruit of days spent in the current of sacred intention, mantra, and the Guru's grace."
          </blockquote>
          <p className="text-[#e8c56a] text-sm tracking-widest uppercase">Mahayogi Siddhababa Spiritual Academy</p>
        </div>
      </section>

      {/* ── FOOTER NAV ── */}
      <section className="bg-[#faf9f6] py-12 px-6 border-t border-[#e8dece]">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <Link href="/events#historic"
            className="inline-flex items-center gap-2 text-sm text-[#8a7860] hover:text-[#b8892a] transition-colors">
            <ArrowLeft size={14} />
            All Historic Events
          </Link>
          <Link href="/events/historic/hanumad-mahayagya"
            className="sm:ml-auto inline-flex items-center gap-2 text-sm text-[#8a7860] hover:text-[#b8892a] transition-colors">
            Next: Hanumad Mahayagya
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </div>
  );
}
