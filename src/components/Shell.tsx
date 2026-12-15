import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        انتقلي إلى المحتوى
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="focus:outline-none">{children}</main>
      <SiteFooter />
    </>
  );
}
