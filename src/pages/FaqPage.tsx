import { useState } from 'react';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { CtaSection, FaqAccordion } from '../components/ReusableCards';
import { IMG_OFFICE } from '../data/seedPartA';

const FAQ_GROUPS = [
  {
    category: 'Visa Consultancy',
    items: [
      {
        question: 'Does Flyxone guarantee visa approval or job offers?',
        answer:
          'No. Final visa, immigration, employment, and university admission decisions rest solely with official government embassies, employers, and institutions. Flyxone provides transparent documentation review and honest eligibility guidance.',
      },
      {
        question: 'How early should I begin preparing my visa application?',
        answer:
          'For tourist visas we recommend 4–6 weeks ahead; for work permits and student admissions we recommend 3–6 months prior to allow time for credential attestation, university offers, and embassy appointments.',
      },
      {
        question: 'Can Flyxone review my existing documents before I submit at VFS?',
        answer:
          'Yes. You can book a dedicated documentation review where our advisors verify financial statements, cover letters, NOCs, and travel reservations.',
      },
    ],
  },
  {
    category: 'Student Admissions',
    items: [
      {
        question: 'Can I apply to universities without IELTS?',
        answer:
          'Some universities accept Medium of Instruction (MOI) letters or preparatory language programs (such as Russian Preparatory Faculty or Japanese language schools), while most UK, US, Australian, and Canadian universities require IELTS/TOEFL/PTE.',
      },
      {
        question: 'Does Flyxone assist with scholarship applications?',
        answer:
          'We guide students on eligibility and deadlines for official government and university merit awards such as Chevening, DAAD, MEXT, GKS, and university entrance bursaries.',
      },
    ],
  },
  {
    category: 'Travel, Flights & Umrah',
    items: [
      {
        question: 'What is the difference between Economy, Standard, and Premium Umrah packages?',
        answer:
          'The core difference is hotel proximity to Masjid al-Haram and Masjid an-Nabawi, room occupancy, breakfast inclusion, and ground transfer mode (group coach vs. Haramain High-Speed Rail & private cars).',
      },
      {
        question: 'How does flight ticket booking work on Flyxone?',
        answer:
          'Because airfares fluctuate in real time, our Flight Booking page lets you submit one-way, round-trip, or multi-city route requests so our ticketing desk can send verified live fare options.',
      },
    ],
  },
  {
    category: 'Language Academy',
    items: [
      {
        question: 'Can complete beginners join Russian or Japanese classes?',
        answer:
          'Yes. Both Russian Level 1 (A1) and Japanese JLPT N5 start from zero knowledge—teaching Cyrillic, Hiragana, and Katakana from the very first week.',
      },
      {
        question: 'Are classes available both online and in-person?',
        answer:
          'Yes. Learners may join live interactive online batches from anywhere or attend in-person classroom sessions at our training center.',
      },
    ],
  },
];

export function FaqPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const allItems = FAQ_GROUPS.flatMap((g) =>
    g.items.map((item) => ({ ...item, category: g.category }))
  );

  const filtered = allItems.filter((item) => {
    const matchesCat = activeCategory === 'All' || item.category === activeCategory;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <>
      <PageMeta
        title="Frequently Asked Questions"
        description="Answers to common questions about Flyxone visa consultancy, student admissions, Umrah packages, flight booking, and Russian & Japanese courses."
      />

      <PageHero
        kicker="Help Center"
        title="Frequently Asked Questions"
        subtitle="Clear, transparent answers across every Flyxone service division."
        imageUrl={IMG_OFFICE}
        imageAlt="Flyxone FAQ and Help Center"
        breadcrumbs={[{ label: 'FAQ' }]}
      />

      <section className="py-16 lg:py-20 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center">
            <div className="flex flex-wrap gap-2">
              {['All', ...FAQ_GROUPS.map((g) => g.category)].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded font-body text-[13px] font-semibold transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-secondary text-on-secondary'
                      : 'bg-surface-container-low border border-outline-variant text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search questions..."
              className="rounded border border-outline-variant bg-surface px-3.5 py-2 font-body text-[14px] text-on-surface focus:outline-none focus:border-secondary"
            />
          </div>

          {filtered.length > 0 ? (
            <FaqAccordion items={filtered} />
          ) : (
            <div className="p-8 rounded-md border border-outline-variant bg-surface-container-low text-center font-body text-[15px] text-on-surface-variant">
              No matching questions found. Try another keyword or contact our advisors directly.
            </div>
          )}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
