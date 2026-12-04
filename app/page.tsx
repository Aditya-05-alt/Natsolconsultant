import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faCompass,
  faCrosshairs,
  faTerminal,
} from "@fortawesome/free-solid-svg-icons";
import AssetSlot from "@/components/AssetSlot";
import ClientCarousel from "@/components/ClientCarousel";
import DivisionExplorer from "@/components/DivisionExplorer";
import GlobalOpsCard from "@/components/GlobalOpsCard";
import LeadershipBoard from "@/components/LeadershipBoard";
import MineralSlider from "@/components/MineralSlider";
import ProjectLedger from "@/components/ProjectLedger";
import ServiceFlowDiagram from "@/components/ServiceFlowDiagram";
import SiteFooter from "@/components/SiteFooter";
import StatsCounter from "@/components/StatsCounter";
import { company } from "@/content/company";

const wrap = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const photos = company.assets.photos;

function SectionHead({
  index,
  title,
  aside,
  lead,
}: {
  index: string;
  title: string;
  aside?: string;
  lead?: string;
}) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-4 border-b border-geo-rule pb-8 md:flex-row md:items-end">
      <div>
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-geo-teal">
          {index}
        </span>
        <h2 className="mt-2 text-2xl font-bold text-geo-obsidian sm:text-4xl">
          {title}
        </h2>
        {lead && (
          <p className="mt-2 max-w-2xl text-sm text-geo-muted sm:text-base">
            {lead}
          </p>
        )}
      </div>
      {aside && (
        <span className="border border-geo-rule bg-geo-stone px-3 py-1.5 font-mono text-xs text-geo-muted">
          {aside}
        </span>
      )}
    </div>
  );
}

export default function Home() {
  const { contact } = company;

  return (
    <main className="flex-1 bg-geo-stone pt-[7.75rem]">
      {/* HERO */}
      <section
        id="top"
        className="topo-canvas relative overflow-hidden border-b border-geo-rule"
      >
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
          viewBox="0 0 1440 700"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            d="M-80 140 C 260 60, 520 260, 880 150 C 1180 60, 1340 190, 1540 120"
            stroke="#1A4F8B"
            strokeWidth="1"
            strokeDasharray="6 6"
          />
          <path
            d="M-80 280 C 310 190, 580 410, 940 290 C 1220 195, 1360 320, 1540 260"
            stroke="#2563EB"
            strokeWidth="0.9"
            opacity="0.6"
          />
          <path
            d="M-80 460 C 290 380, 620 560, 990 440 C 1250 355, 1380 470, 1540 410"
            stroke="#103070"
            strokeWidth="1"
          />
        </svg>

        <div className={`relative ${wrap} py-14 lg:py-20`}>
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 border border-geo-rule bg-white px-3 py-1.5">
                <span className="size-2 bg-geo-teal" />
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-geo-teal">
                  Geological, Mining &amp; Environmental Consultancy
                </span>
              </div>

              <h1 className="text-3xl font-bold leading-[1.08] text-geo-obsidian sm:text-5xl lg:text-[54px]">
                Precision Subsurface Intelligence for Global Mining Enterprises
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-geo-muted sm:text-lg">
                <strong className="text-geo-obsidian">{company.tagline}.</strong>{" "}
                Delivering{" "}
                {["UNFC", "SAMREC", "JORC"].map((code) => (
                  <span
                    key={code}
                    className="mx-0.5 border border-geo-teal/20 bg-geo-teal-tint px-1.5 py-0.5 font-mono text-sm font-semibold text-geo-teal"
                  >
                    {code}
                  </span>
                ))}{" "}
                compliant exploration, core drilling, mine planning,
                environmental clearances, and Geo-Python training since{" "}
                {company.established}.
              </p>

              <div className="flex flex-col gap-3.5 pt-1 sm:flex-row">
                <a
                  href="#capabilities"
                  className="inline-flex items-center justify-center gap-2.5 bg-geo-ochre px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-geo-ochre-hover sm:text-sm"
                >
                  <span>Explore Technical Scope</span>
                  <FontAwesomeIcon icon={faArrowRight} className="size-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2.5 bg-geo-obsidian px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-geo-charcoal sm:text-sm"
                >
                  <span>Initiate Consultation</span>
                  <FontAwesomeIcon
                    icon={faTerminal}
                    className="size-4 text-sky-300"
                  />
                </a>
              </div>

              <StatsCounter />
            </div>

            <div className="lg:col-span-5">
              <GlobalOpsCard />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-2 border border-geo-rule bg-white p-2 sm:grid-cols-3 lg:grid-cols-6">
            <AssetSlot
              src={photos.rockFold}
              label="Rock Fold"
              size="400×280"
              className="aspect-[10/7]"
              alt="Geological rock fold structure"
            />
            <AssetSlot
              src={photos.excavator}
              label="Excavator"
              size="400×280"
              className="aspect-[10/7]"
              alt="Mining excavator on site"
            />
            <AssetSlot
              src={photos.rockSpecimen}
              label="Rock Specimen"
              size="400×280"
              className="aspect-[10/7]"
              alt="Banded rock specimen in field"
            />
            <AssetSlot
              src={photos.openPitTeam}
              label="Open Pit Team"
              size="400×280"
              className="aspect-[10/7]"
              alt="Open pit geological team"
            />
            <AssetSlot
              src={photos.fieldExcavator}
              label="Field Excavator"
              size="400×280"
              className="aspect-[10/7]"
              alt="Field excavator operations"
            />
            <AssetSlot
              src={photos.mineralSample}
              label="Mineral Sample"
              size="400×280"
              className="aspect-[10/7]"
              alt="Mineral sample tray"
            />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="border-b border-geo-rule bg-white py-16 lg:py-24"
      >
        <div className={wrap}>
          <SectionHead
            index="Institutional Profile & Empanelments"
            title="Scientific Pedigree & Statutory Authorizations"
            aside="REG: MSME GOVT. OF INDIA • ISO 9001:2015"
          />

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="arch-card flex flex-col justify-between space-y-6 p-6 sm:p-8 lg:col-span-7">
              <div className="space-y-4">
                <div className="inline-block border border-sky-300 bg-geo-ochre-light px-2.5 py-1 font-mono text-xs font-bold uppercase text-geo-ochre-text">
                  {company.about.establishedNote} • {company.location}
                </div>
                <h3 className="text-xl font-bold text-geo-obsidian sm:text-2xl">
                  End-to-End Geological, Geotechnical, Mining &amp; Groundwater
                  Solutions
                </h3>
                <p className="text-sm leading-relaxed text-geo-muted sm:text-base">
                  {company.about.summary}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <AssetSlot
                  src={photos.fieldExcavator}
                  label="Field Excavator"
                  size="320×220"
                  className="aspect-[8/5]"
                  alt="Field excavator operations"
                />
                <AssetSlot
                  src={photos.rockSpecimen}
                  label="Rock Specimen"
                  size="320×220"
                  className="aspect-[8/5]"
                  alt="Rock specimen analysis"
                />
                <AssetSlot
                  src={photos.mineralSample}
                  label="Mineral Sample"
                  size="320×220"
                  className="aspect-[8/5]"
                  alt="Mineral sample tray"
                />
              </div>

              <div className="grid gap-3 border-t border-geo-rule pt-4 sm:grid-cols-2">
                {company.empanelment.map((e, i) => (
                  <div
                    key={e}
                    className="border border-geo-rule bg-geo-stone p-3.5"
                  >
                    <div className="font-mono text-[10px] font-bold uppercase text-geo-ochre">
                      State Empanelment {i === 0 ? "I" : "II"}
                    </div>
                    <div className="mt-1 text-xs font-bold text-geo-obsidian sm:text-sm">
                      {e}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="arch-card flex flex-1 flex-col justify-center border-l-4 border-l-geo-teal p-6 sm:p-7">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-geo-teal">
                    Our Mission
                  </span>
                  <FontAwesomeIcon
                    icon={faCrosshairs}
                    className="size-5 text-geo-teal"
                  />
                </div>
                <p className="font-display text-xl font-bold leading-snug text-geo-obsidian sm:text-2xl">
                  &ldquo;{company.mission}&rdquo;
                </p>
              </div>
              <div className="arch-card flex flex-1 flex-col justify-center border-l-4 border-l-geo-ochre p-6 sm:p-7">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-geo-ochre">
                    Our Vision
                  </span>
                  <FontAwesomeIcon
                    icon={faCompass}
                    className="size-5 text-geo-ochre"
                  />
                </div>
                <p className="font-display text-xl font-bold leading-snug text-geo-obsidian sm:text-2xl">
                  &ldquo;{company.vision}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section
        id="capabilities"
        className="border-b border-geo-rule bg-geo-stone py-16 lg:py-24"
      >
        <div className={wrap}>
          <div className="mb-10">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-geo-teal">
              Technical Capabilities &amp; Divisions
            </span>
            <h2 className="mt-2 text-2xl font-bold text-geo-obsidian sm:text-4xl">
              {company.services.length} Core Service Pillars &amp; Dual Operating
              Divisions
            </h2>
          </div>

          <ServiceFlowDiagram />

          <DivisionExplorer />
        </div>
      </section>

      {/* MINERALS */}
      <section
        id="minerals"
        className="border-b border-geo-rule bg-white py-16 lg:py-24"
      >
        <div className={wrap}>
          <SectionHead
            index="Multi-Commodity Geological Experience"
            title={`Mineral & Commodity Index (${company.minerals.length} Commodities)`}
            lead="Periodic-style technical index of energy fuels, metallic ores, precious gemstones, and industrial minerals explored and evaluated by Natsol Consultant."
          />
          <MineralSlider />
        </div>
      </section>

      {/* TRACK RECORD */}
      <section
        id="track-record"
        className="border-b border-geo-rule bg-geo-stone py-16 lg:py-24"
      >
        <div className={wrap}>
          <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-geo-teal">
                Cross-Border Execution Ledger
              </span>
              <h2 className="mt-2 text-2xl font-bold text-geo-obsidian sm:text-4xl">
                International Projects Ledger (
                {company.internationalProjects.length} Assignments)
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-geo-muted sm:text-base">
                Filter by jurisdiction or search by mineral commodity and client
                across{" "}
                <strong className="text-geo-obsidian">
                  Indonesia, Oman, Morocco, Peru, Zambia, and Tanzania
                </strong>
                .
              </p>
            </div>
          </div>
          <ProjectLedger />
        </div>
      </section>

      {/* LEADERSHIP */}
      <section
        id="leadership"
        className="border-b border-geo-rule bg-white py-16 lg:py-24"
      >
        <div className={wrap}>
          <LeadershipBoard />
        </div>
      </section>

      {/* CLIENTS */}
      <section
        id="clients"
        className="border-b border-geo-rule bg-geo-stone pt-16 pb-10 lg:pt-24 lg:pb-12"
      >
        <div className={wrap}>
          <SectionHead
            index="Institutional & Industrial Trust"
            title={`Esteemed Clientele Wall (${company.clients.length} Organizations)`}
            lead="Serving state mineral development corporations, government departments, academic institutions, international exploration companies, and major Indian steel & mining enterprises."
          />

          <ClientCarousel />
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-white pt-10 pb-12 lg:pt-12 lg:pb-14">
        <div className={wrap}>
          <div className="mb-8">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-geo-teal">
              Kolkata Headquarters &amp; Consultation Desk
            </span>
            <h2 className="mt-2 text-2xl font-bold text-geo-obsidian sm:text-4xl">
              Initiate a Geological, Mining or Training Engagement
            </h2>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="relative aspect-[3/2] w-full overflow-hidden border border-geo-rule bg-geo-stone">
                <iframe
                  title="Natsol Consultant Corporate Office Map"
                  src="https://maps.google.com/maps?q=6,+U.+K.+Dutta+Road,+Kolkata-700028,+West+Bengal,+India&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <div className="arch-card border-l-4 border-l-geo-ochre p-6">
                <div className="font-mono text-xs font-bold uppercase text-geo-ochre">
                  Corporate Office
                </div>
                <h3 className="mt-1 font-display text-lg font-bold text-geo-obsidian">
                  {company.name}
                </h3>
                <p className="mt-1 text-sm text-geo-muted">
                  {contact.corporateOffice}
                </p>
              </div>

              <div className="space-y-4 bg-geo-obsidian p-6 text-white">
                <div className="font-mono text-xs font-bold uppercase tracking-wider text-sky-300">
                  Direct Desk Coordinates
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="font-mono text-xs text-slate-400">
                      TELEPHONE
                    </span>
                    <a
                      href={`tel:${contact.phone.replace(/\s/g, "")}`}
                      className="font-mono font-semibold hover:text-sky-300"
                    >
                      {contact.phone}
                    </a>
                  </div>
                  {contact.mobile.map((m, i) => (
                    <div
                      key={m}
                      className="flex items-center justify-between border-b border-white/10 pb-2"
                    >
                      <span className="font-mono text-xs text-slate-400">
                        MOBILE {i === 0 ? "I" : "II"}
                      </span>
                      <a
                        href={`tel:${m.replace(/\s/g, "")}`}
                        className="font-mono font-semibold hover:text-sky-300"
                      >
                        {m}
                      </a>
                    </div>
                  ))}
                  {contact.emails.map((e, i) => (
                    <div
                      key={e}
                      className="flex items-center justify-between border-b border-white/10 pb-2"
                    >
                      <span className="font-mono text-xs text-slate-400">
                        {i === 0 ? "PRIMARY EMAIL" : "ALT EMAIL"}
                      </span>
                      <a
                        href={`mailto:${e}`}
                        className="font-mono text-xs font-semibold hover:text-sky-300"
                      >
                        {e}
                      </a>
                    </div>
                  ))}
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-mono text-xs text-slate-400">
                      PORTAL
                    </span>
                    <span className="font-mono text-xs text-sky-300">
                      {contact.website}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <form className="arch-card space-y-4 p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div className="mb-2 border-b border-geo-rule pb-5">
                <h3 className="text-xl font-bold text-geo-obsidian sm:text-2xl">
                  Technical Consultation &amp; Proposal Form
                </h3>
                <p className="mt-1 text-sm text-geo-muted">
                  Specify your division, commodity, or training requirement for
                  prompt review by our Kolkata technical desk.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block font-mono text-xs font-bold uppercase text-geo-obsidian">
                    Full Name *
                  </span>
                  <input
                    type="text"
                    placeholder="Dr. / Mr. / Ms. Full Name"
                    className="w-full border border-geo-rule bg-geo-stone px-4 py-3 text-sm focus:border-geo-teal focus:bg-white focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block font-mono text-xs font-bold uppercase text-geo-obsidian">
                    Organization *
                  </span>
                  <input
                    type="text"
                    placeholder="Mining Company / Govt. Dept"
                    className="w-full border border-geo-rule bg-geo-stone px-4 py-3 text-sm focus:border-geo-teal focus:bg-white focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block font-mono text-xs font-bold uppercase text-geo-obsidian">
                    Email *
                  </span>
                  <input
                    type="email"
                    placeholder="official@organization.com"
                    className="w-full border border-geo-rule bg-geo-stone px-4 py-3 text-sm focus:border-geo-teal focus:bg-white focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block font-mono text-xs font-bold uppercase text-geo-obsidian">
                    Phone *
                  </span>
                  <input
                    type="tel"
                    placeholder="+91 98312 XXXXX"
                    className="w-full border border-geo-rule bg-geo-stone px-4 py-3 text-sm focus:border-geo-teal focus:bg-white focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-1.5 block font-mono text-xs font-bold uppercase text-geo-obsidian">
                  Technical Brief *
                </span>
                <textarea
                  rows={4}
                  placeholder="Outline your exploration stage, drilling meterage, RQP report requirement, or Geo-Python batch inquiry..."
                  className="w-full border border-geo-rule bg-geo-stone px-4 py-3 text-sm focus:border-geo-teal focus:bg-white focus:outline-none"
                />
              </label>

              <button
                type="button"
                className="flex w-full items-center justify-center gap-2 bg-geo-ochre px-6 py-4 font-mono text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-geo-ochre-hover sm:text-sm"
              >
                Transmit Inquiry to Natsol Desk
                <FontAwesomeIcon icon={faArrowRight} className="size-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}