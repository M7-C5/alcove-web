import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../components/SiteChrome";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Support, compatibility details, troubleshooting, and contact links for Alcove on iPad.",
};

const faqs = [
  {
    question:
      "My iPad says LiDAR / Hardware Required when tapping Scan New Room. Why?",
    answer:
      "Apple's RoomPlan 3D capture relies on a hardware LiDAR Scanner (available on iPad Pro models). If your iPad does not have LiDAR, you can still use the full 3D Rearrange, Lighting Simulation, Before/After Result, and Otter AI chat features using Alcove's preloaded starter room.",
  },
  {
    question:
      "Camera preview shows a permission card in RoomScan or AR Walkthrough.",
    answer:
      "Open the iPad Settings app → Privacy & Security → Camera (or tap Open Settings inside Alcove's prompt) and allow camera access for Alcove.",
  },
  {
    question:
      "How do I move, rotate, swap, or archive furniture in Stage 3 (Rearrange)?",
    answer:
      "Tap any furniture piece to select it and show the floating action ring. Drag horizontally across the room floor to move it, spin or tap the rotate controls, or use Swap, Archive, and Delete actions. Use one finger on empty space to orbit, pinch with two fingers to zoom, and drag with two fingers to pan the camera focus.",
  },
  {
    question:
      "How do I keep track of my original layout while editing?",
    answer:
      "Alcove keeps your original baseline layout separate from your active working edits, so you can always inspect or compare Before & After in Result without losing your starting room.",
  },
];

export default function SupportPage() {
  return (
    <>
      <SiteHeader active="support" />

      <main className="flex-1">
        <section className="pt-11 pb-6">
          <div className="mx-auto w-[min(1120px,calc(100%-40px))]">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-[#6D4531] bg-[#DDDDB1] px-3.5 py-1.5 text-sm font-extrabold">
              Alcove Support Center
            </span>
            <h1 className="font-display mb-2.5 text-[clamp(1.9rem,3.6vw,2.7rem)] leading-tight">
              Need a hand with Alcove?
            </h1>
            <p className="max-w-[62ch] text-[1.08rem] font-semibold text-[#AA6B3B]">
              Find compatibility details, quick troubleshooting steps for
              scanning and AR, or reach out with feedback and bug reports.
            </p>
          </div>
        </section>

        <section className="mx-auto flex w-[min(1120px,calc(100%-40px))] flex-col gap-5 pb-16">
          <article className="flex flex-wrap items-center justify-between gap-5 rounded-[28px] border-[2.5px] border-[#6D4531] bg-[#FEEEDE] p-7 shadow-[0_6px_0_rgba(109,69,49,0.14)]">
            <div>
              <h2 className="font-display mb-2 text-[1.38rem]">
                Contact &amp; Bug Reports
              </h2>
              <p className="max-w-[56ch] font-medium text-[#5B3928]">
                Have a question, feature request, or issue on your iPad? Open an
                issue on our public repository so our team can respond quickly.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                className="alcove-pill-primary"
                href="https://github.com/M7-C5/alcove/issues/new"
                target="_blank"
                rel="noopener noreferrer"
              >
                Report an Issue
              </a>
              <a
                className="alcove-pill-secondary"
                href="https://github.com/M7-C5/alcove/issues"
                target="_blank"
                rel="noopener noreferrer"
              >
                View All Issues
              </a>
            </div>
          </article>

          <article className="rounded-[28px] border-[2.5px] border-[#6D4531] bg-[#FFF7E7] p-7 shadow-[0_6px_0_rgba(109,69,49,0.14)]">
            <h2 className="font-display mb-3 text-[1.38rem]">
              Device Compatibility
            </h2>
            <ul className="list-disc space-y-2 pl-5 font-medium text-[#5B3928]">
              <li>
                <strong>Operating System:</strong> iPadOS 18.0 or later
                (designed for iPad landscape).
              </li>
              <li>
                <strong>3D Room Studio, Lighting &amp; Sample Rooms:</strong>{" "}
                Supported on all iPadOS 18+ iPads—a starter sample room is
                automatically loaded on launch so you can explore every stage
                immediately.
              </li>
              <li>
                <strong>3D LiDAR Room Scanning (RoomPlan):</strong> Requires an
                iPad Pro equipped with a LiDAR Scanner and Camera access
                enabled.
              </li>
              <li>
                <strong>1:1 Life-Size AR Walkthrough:</strong> Requires ARKit
                world-tracking support and Camera access enabled.
              </li>
            </ul>
          </article>

          <article className="rounded-[28px] border-[2.5px] border-[#6D4531] bg-[#FFF7E7] p-7 shadow-[0_6px_0_rgba(109,69,49,0.14)]">
            <h2 className="font-display mb-4 text-[1.38rem]">
              Frequently Asked Questions
            </h2>
            <div className="divide-y-2 divide-dashed divide-[#6D4531]/20">
              {faqs.map((faq) => (
                <div key={faq.question} className="py-4 first:pt-0 last:pb-0">
                  <h3 className="mb-1.5 text-[1.08rem] font-extrabold text-[#6D4531]">
                    {faq.question}
                  </h3>
                  <p className="font-medium text-[#5B3928]">{faq.answer}</p>
                </div>
              ))}
            </div>
          </article>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
