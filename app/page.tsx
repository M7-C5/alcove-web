import Image from "next/image";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "./components/SiteChrome";

const workflowSteps = [
  {
    badge: "1",
    title: "Scan",
    description:
      "Capture real walls, windows, doors, and furniture proportions into 3D using LiDAR & RoomPlan.",
  },
  {
    badge: "2",
    title: "Check",
    description:
      "Spot narrow walkways, furniture collisions, and clearance bottlenecks before moving a thing.",
  },
  {
    badge: "3",
    title: "Rearrange",
    description:
      "Move, rotate, swap, archive, or add beds, sofas, desks, tables, mirrors, and decor in 3D.",
    highlight: true,
  },
  {
    badge: "4",
    title: "Lighting",
    description:
      "Preview sunlight from sunrise to sunset and place ceiling, pendant, wall, floor, or desk lamps.",
  },
  {
    badge: "⚑",
    title: "Result & AR",
    description:
      "Compare Before & After with the split curtain slider, then step inside your redesign in 1:1 AR.",
  },
];

const features = [
  {
    tag: "LiDAR & RoomPlan",
    title: "1:1 Scanned Room Geometry",
    description:
      "Alcove maps your scanned floor polygon, wall segments, windows, doors, and furniture positions accurately into an interactive 3D studio—while keeping your original baseline layout untouched for comparison.",
  },
  {
    tag: "Live Spatial Feedback",
    title: "Clearance & Collision Guidance",
    description:
      "Color-coded selection halos and advisory banners highlight colliding items or tight walkways in real time while still letting tucked chairs and elevated wall pieces fit naturally.",
  },
  {
    tag: "Daylight & Fixtures",
    title: "Orientation-Aware Lighting",
    description:
      "Test warm-to-cool color temperatures (2200K–6500K), brightness levels, and natural daylight aligned to your room's captured orientation—or hide fixture models while keeping their glow visible.",
  },
  {
    tag: "ARKit Walkthrough",
    title: "Step Into Your Space at 1:1 Scale",
    description:
      "Anchor your redesigned room directly onto your floor in Augmented Reality, rotate or reposition the alignment, and walk through your future layout before lifting heavy furniture.",
  },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader active="home" />

      <main className="flex-1">
        {/* Hero */}
        <section className="py-12 md:py-14">
          <div className="mx-auto grid w-[min(1120px,calc(100%-40px))] items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-[#6D4531] bg-[#DDDDB1] px-3.5 py-1.5 text-sm font-extrabold">
                iPadOS 18+ · Interactive 3D &amp; 1:1 AR
              </span>
              <h1 className="font-display mb-4 text-[clamp(2.1rem,4.2vw,3.25rem)] leading-[1.12] text-[#6D4531]">
                Redesign your room before moving a single piece.
              </h1>
              <p className="mb-7 max-w-[54ch] text-[clamp(1.06rem,1.5vw,1.22rem)] font-semibold text-[#AA6B3B]">
                Alcove is an app that guides users through redesigning their own
                rooms in interactive 3D and AR—helping you rearrange furniture,
                experiment with lighting, and preview your space with an AI
                Otter companion.
              </p>

              <div className="mb-5 flex flex-wrap items-center gap-4">
                <a href="#workflow" className="alcove-pill-primary">
                  See How It Works
                </a>
                <Link href="/support" className="alcove-pill-secondary">
                  Support &amp; Compatibility
                </Link>
              </div>

              <p className="text-sm font-bold text-[#9C7966]">
                Built for iPad landscape · LiDAR RoomPlan scanning +
                ready-to-explore starter rooms.
              </p>
            </div>

            <div className="rounded-[30px] border-[3px] border-[#6D4531] bg-[#6D4531] p-3 shadow-[0_22px_44px_rgba(109,69,49,0.22)]">
              <Image
                src="/images/home-background.jpg"
                alt="Alcove welcome illustration featuring the Otter companion sketching a room floor plan on an iPad"
                width={1600}
                height={1201}
                priority
                className="aspect-[4/3] w-full rounded-[20px] object-cover"
              />
            </div>
          </div>
        </section>

        {/* 5-Step Workflow */}
        <section id="workflow" className="py-11">
          <div className="mx-auto w-[min(1120px,calc(100%-40px))]">
            <div className="mx-auto mb-8 max-w-[660px] text-center">
              <h2 className="font-display mb-2.5 text-[clamp(1.65rem,3vw,2.3rem)] leading-[1.18]">
                Five Clear Steps From Real Room to Result
              </h2>
              <p className="text-[1.05rem] font-semibold text-[#AA6B3B]">
                Capture your actual room footprint—or open a built-in starter
                layout—and redesign at your own pace.
              </p>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
              {workflowSteps.map((step) => (
                <article
                  key={step.title}
                  className="flex flex-col gap-2.5 rounded-[20px] border-[2.5px] border-[#6D4531] bg-[#FFF7E7] px-4 py-5"
                >
                  <div
                    className={`font-display grid h-[42px] w-[42px] place-items-center rounded-full border-2 border-[#6D4531] text-base font-extrabold ${
                      step.highlight ? "bg-[#FBD460]" : "bg-[#DDDDB1]"
                    }`}
                  >
                    {step.badge}
                  </div>
                  <h3 className="font-display text-xl">{step.title}</h3>
                  <p className="text-[0.94rem] font-semibold text-[#AA6B3B]">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Core Capabilities */}
        <section id="features" className="py-11">
          <div className="mx-auto w-[min(1120px,calc(100%-40px))]">
            <div className="mx-auto mb-8 max-w-[660px] text-center">
              <h2 className="font-display mb-2.5 text-[clamp(1.65rem,3vw,2.3rem)] leading-[1.18]">
                Designed for Confident Room Decisions
              </h2>
              <p className="text-[1.05rem] font-semibold text-[#AA6B3B]">
                Everything stays grounded in real spatial dimensions so what
                looks good on screen fits in real life.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {features.map((feature) => (
                <article
                  key={feature.title}
                  className="rounded-[28px] border-[2.5px] border-[#6D4531] bg-[#FFF7E7] p-6 shadow-[0_6px_0_rgba(109,69,49,0.14)]"
                >
                  <span className="mb-3 inline-block rounded-full border-[1.8px] border-[#6D4531] bg-[#FBD2AC] px-3 py-1 text-xs font-extrabold">
                    {feature.tag}
                  </span>
                  <h3 className="font-display mb-2 text-[1.32rem]">
                    {feature.title}
                  </h3>
                  <p className="font-semibold text-[#AA6B3B]">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Otter Spotlight */}
        <section className="py-11 pb-16">
          <div className="mx-auto w-[min(1120px,calc(100%-40px))]">
            <div className="grid items-center gap-7 rounded-[28px] border-[2.5px] border-[#6D4531] bg-[#FEEEDE] p-7 shadow-[0_8px_0_rgba(109,69,49,0.14)] md:grid-cols-[auto_1fr]">
              <Image
                src="/images/otter-mascot.png"
                alt="Alcove Otter design companion holding an iPad"
                width={310}
                height={315}
                className="mx-auto h-auto w-[140px]"
              />
              <div>
                <span className="mb-3 inline-block rounded-full border-[1.8px] border-[#6D4531] bg-[#FBD2AC] px-3 py-1 text-xs font-extrabold">
                  AI Companion
                </span>
                <h2 className="font-display mb-2.5 text-2xl md:text-[1.75rem]">
                  Design Alongside Your Otter Companion
                </h2>
                <p className="mb-5 font-semibold text-[#AA6B3B]">
                  Your Otter explores the 3D room with you, reacts to layout
                  changes, answers practical interior design questions in chat,
                  and shares clear &ldquo;What Works Well&rdquo; and &ldquo;Can
                  Be Improved&rdquo; reviews before each next stage.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/support" className="alcove-pill-secondary">
                    Visit Support &amp; FAQ
                  </Link>
                  <Link href="/privacy" className="alcove-pill-secondary">
                    Read Privacy Policy
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
