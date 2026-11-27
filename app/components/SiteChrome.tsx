import Image from "next/image";
import Link from "next/link";

type ActiveNav = "home" | "support" | "privacy";

export function SiteHeader({ active }: { active: ActiveNav }) {
  const navItemClass = (isCurrent: boolean) =>
    [
      "inline-flex min-h-[44px] items-center rounded-full border-2 px-4 py-2 text-[0.96rem] font-bold transition-colors",
      isCurrent
        ? "border-[#6D4531] bg-[#FFF7E7]"
        : "border-transparent hover:border-[#6D4531] hover:bg-[#FFF7E7]",
    ].join(" ");

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#6D4531]/12 bg-[#FEF6ED]/88 py-3.5 backdrop-blur-md">
      <div className="mx-auto flex w-[min(1120px,calc(100%-40px))] flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-3 font-extrabold text-[#6D4531] no-underline"
        >
          <span className="grid h-11 w-11 place-items-center rounded-[14px] border-[2.5px] border-[#6D4531] bg-[#FFF7E7] p-1 shadow-[0_4px_0_#6D4531]">
            <Image
              src="/images/otter-badge.png"
              alt="Alcove Otter mascot icon"
              width={97}
              height={96}
              className="h-8 w-8 object-contain"
              priority
            />
          </span>
          <span className="font-display text-2xl leading-none">Alcove</span>
        </Link>

        <nav aria-label="Primary" className="flex flex-wrap items-center gap-2">
          {active === "home" ? (
            <>
              <a href="#workflow" className={navItemClass(false)}>
                Workflow
              </a>
              <a href="#features" className={navItemClass(false)}>
                Features
              </a>
            </>
          ) : (
            <Link href="/" className={navItemClass(false)}>
              Overview
            </Link>
          )}
          <Link
            href="/support"
            aria-current={active === "support" ? "page" : undefined}
            className={navItemClass(active === "support")}
          >
            Support
          </Link>
          <Link
            href="/privacy"
            aria-current={active === "privacy" ? "page" : undefined}
            className={navItemClass(active === "privacy")}
          >
            Privacy
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t-2 border-[#6D4531]/14 bg-[#FEEEDE]/70 py-8">
      <div className="mx-auto flex w-[min(1120px,calc(100%-40px))] flex-wrap items-center justify-between gap-4 text-[0.94rem] font-bold text-[#AA6B3B]">
        <span>&copy; 2026 Alcove. All rights reserved.</span>
        <div className="flex flex-wrap gap-5">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <Link href="/support" className="hover:underline">
            Support
          </Link>
          <Link href="/privacy" className="hover:underline">
            Privacy Policy
          </Link>
          <a
            href="https://github.com/M7-C5/alcove"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
