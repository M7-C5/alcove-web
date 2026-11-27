import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "../components/SiteChrome";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Alcove — explaining camera, motion, on-device storage, and AI design companion data handling.",
};

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader active="privacy" />

      <main className="flex-1">
        <section className="pt-11 pb-6">
          <div className="mx-auto w-[min(1120px,calc(100%-40px))]">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-[#6D4531] bg-[#DDDDB1] px-3.5 py-1.5 text-sm font-extrabold">
              Effective Date: November 27, 2026
            </span>
            <h1 className="font-display mb-2.5 text-[clamp(1.9rem,3.6vw,2.7rem)] leading-tight">
              Privacy Policy
            </h1>
            <p className="max-w-[62ch] text-[1.08rem] font-semibold text-[#AA6B3B]">
              Alcove is designed with privacy first. Your room scans, furniture
              layouts, and lighting setups stay on your iPad.
            </p>
          </div>
        </section>

        <section className="mx-auto flex w-[min(1120px,calc(100%-40px))] flex-col gap-5 pb-16">
          <article className="rounded-[28px] border-[2.5px] border-[#6D4531] bg-[#FEEEDE] p-7 shadow-[0_6px_0_rgba(109,69,49,0.14)]">
            <h2 className="font-display mb-3 text-[1.38rem]">
              Summary at a Glance
            </h2>
            <ul className="list-disc space-y-2 pl-5 font-medium text-[#5B3928]">
              <li>
                <strong>No Account Required:</strong> Alcove does not require
                sign-up, login, or personal profile creation.
              </li>
              <li>
                <strong>No Tracking or Ads:</strong> Alcove contains zero
                third-party advertising SDKs, analytics trackers, or cross-app
                tracking.
              </li>
              <li>
                <strong>On-Device Storage:</strong> Your scanned rooms, layouts,
                thumbnails, and lighting settings are stored locally on your
                iPad.
              </li>
            </ul>
          </article>

          <article className="space-y-6 rounded-[28px] border-[2.5px] border-[#6D4531] bg-[#FFF7E7] p-7 font-medium text-[#5B3928] shadow-[0_6px_0_rgba(109,69,49,0.14)]">
            <div>
              <h2 className="font-display mb-2 text-[1.38rem] text-[#6D4531]">
                1. Camera &amp; LiDAR Spatial Data
              </h2>
              <p className="mb-2">
                When you use <strong>RoomScan</strong> (via Apple RoomPlan) or
                the <strong>1:1 AR Walkthrough</strong> (via Apple ARKit),
                Alcove accesses your iPad&apos;s camera and LiDAR sensor
                strictly in real time on your device to measure wall geometry,
                openings, and furniture bounding boxes or anchor your 3D room in
                physical space.
              </p>
              <p>
                Raw camera video and depth frames are never saved as video
                files, never uploaded to Alcove servers, and never shared with
                third parties. Only the extracted 3D room geometry and layout
                models are persisted locally on your iPad via SwiftData.
              </p>
            </div>

            <div>
              <h2 className="font-display mb-2 text-[1.38rem] text-[#6D4531]">
                2. Motion &amp; Orientation Sensors
              </h2>
              <p>
                During a RoomPlan scan, Alcove reads device motion attitude data
                solely to align your captured room with magnetic orientation so
                simulated sunlight angles reflect real-world compass direction.
                Motion data is processed on-device and is not used for tracking.
              </p>
            </div>

            <div>
              <h2 className="font-display mb-2 text-[1.38rem] text-[#6D4531]">
                3. AI Companion &amp; Evaluation Requests
              </h2>
              <p className="mb-2">
                When you chat with the Otter companion or request an AI stage
                evaluation (if an AI API key is configured), Alcove sends your
                text question along with a structured text summary of your
                current room layout (room dimensions, furniture category names,
                positions, and clearance warnings) directly to Google&apos;s
                Gemini API over encrypted HTTPS. No photos, camera video, or
                personally identifiable account details are included in these
                requests.
              </p>
              <p>
                When offline or unconfigured, Alcove automatically uses its
                built-in local rulebook engine on-device without making network
                requests. Any optional API key you provide is stored locally in
                the iOS Keychain on your device.
              </p>
            </div>

            <div>
              <h2 className="font-display mb-2 text-[1.38rem] text-[#6D4531]">
                4. Your Control &amp; Data Deletion
              </h2>
              <p>
                Because room models, thumbnails, and preferences reside locally
                on your iPad, you can delete individual rooms anytime inside
                Alcove&apos;s Dashboard or remove all local app data by
                uninstalling Alcove from your device.
              </p>
            </div>

            <div>
              <h2 className="font-display mb-2 text-[1.38rem] text-[#6D4531]">
                5. Contact Us
              </h2>
              <p>
                If you have any questions about this Privacy Policy, please
                reach out via our{" "}
                <Link href="/support" className="font-bold underline">
                  Support page
                </Link>{" "}
                or open an issue at{" "}
                <a
                  href="https://github.com/M7-C5/alcove/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline"
                >
                  github.com/M7-C5/alcove/issues
                </a>
                .
              </p>
            </div>
          </article>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
