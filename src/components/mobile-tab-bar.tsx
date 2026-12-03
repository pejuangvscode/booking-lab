import { SignedIn, SignedOut, SignInButton } from "@clerk/nextjs";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import {
  AdminIcon,
  BookingsIcon,
  BookRoomIcon,
  CalendarIcon,
  HomeIcon,
  SignInIcon,
  type TabIcon,
} from "~/components/tab-icons";

export type Tab = {
  href: string;
  label: string;
  icon: TabIcon;
  /** Whether this tab owns the given route. */
  owns: (pathname: string) => boolean;
};

const HOME: Tab = { href: "/", label: "Home", icon: HomeIcon, owns: (p) => p === "/" };
export const BOOK: Tab = {
  href: "/book-room",
  label: "Book",
  icon: BookRoomIcon,
  // The booking form belongs to Book; the calendar and a booking's detail do not.
  owns: (p) => p.startsWith("/book-room") || p === "/booking",
};
export const CALENDAR: Tab = {
  href: "/booking-calendar",
  label: "Calendar",
  icon: CalendarIcon,
  owns: (p) => p.startsWith("/booking-calendar"),
};
export const BOOKINGS: Tab = {
  href: "/dashboard",
  label: "Bookings",
  icon: BookingsIcon,
  owns: (p) =>
    p.startsWith("/dashboard") || p.startsWith("/booking-detail") || p.startsWith("/complete-booking"),
};

const itemClass =
  "flex w-full flex-col items-center gap-0.5 pb-1.5 pt-2 text-xs transition-colors hover:cursor-pointer focus-visible:outline-none";

/** The icon in its capsule, and the label under it. */
function TabFace({ icon: Icon, label, active }: { icon: TabIcon; label: string; active: boolean }) {
  return (
    <>
      <span
        className={`flex h-8 w-14 items-center justify-center rounded-full transition-colors ${
          active ? "bg-orange-50 text-orange-600" : "text-gray-500"
        }`}
      >
        <Icon className="h-6 w-6" />
      </span>
      <span className={active ? "font-medium text-orange-600" : "text-gray-500"}>{label}</span>
    </>
  );
}

/**
 * Phone navigation: a tab bar along the bottom edge, in thumb's reach, in
 * place of the top bar's menu. Hidden from sm up, where the top bar carries
 * the links. Admins get an extra tab that opens their pages in a sheet.
 */
export function MobileTabBar({ isAdmin, isSuperAdmin }: { isAdmin: boolean; isSuperAdmin: boolean }) {
  const router = useRouter();
  const [adminOpen, setAdminOpen] = useState(false);
  const onAdminPage = router.pathname.startsWith("/admin");

  // Escape closes the admin sheet, like every other sheet and dialog in the app.
  useEffect(() => {
    if (!adminOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setAdminOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [adminOpen]);

  const adminLinks = [
    { href: "/admin/dashboard", label: "Admin Dashboard" },
    { href: "/admin/lab-search", label: "Book as Admin" },
    { href: "/admin/manage-booking", label: "Manage Booking" },
    ...(isSuperAdmin ? [{ href: "/admin/manage-admin", label: "Manage Admin" }] : []),
  ];

  const renderTab = (tab: Tab) => {
    const active = !adminOpen && tab.owns(router.pathname);
    return (
      <li key={tab.href} className="min-w-0 flex-1">
        <Link href={tab.href} aria-current={active ? "page" : undefined} className={itemClass}>
          <TabFace icon={tab.icon} label={tab.label} active={active} />
        </Link>
      </li>
    );
  };

  return (
    <>
      {/* Admin sheet. No close icon: tapping outside it, or the tab again, closes it. */}
      {adminOpen && (
        <div
          className="fixed inset-0 z-50 bg-gray-900/30 backdrop-blur-[2px] sm:hidden"
          onClick={() => setAdminOpen(false)}
        >
          <div
            id="admin-sheet"
            role="menu"
            className="absolute inset-x-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] overflow-hidden rounded-2xl border border-gray-100 bg-white py-1.5 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            {adminLinks.map((link) => {
              const active = router.pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  role="menuitem"
                  onClick={() => setAdminOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 text-sm transition-colors hover:bg-gray-50 ${
                    active ? "font-medium text-gray-900" : "text-gray-600"
                  }`}
                >
                  {link.label}
                  {active && <span className="h-2 w-2 rounded-full bg-orange-600" />}
                </Link>
              );
            })}
          </div>
        </div>
      )}

      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-200 bg-white/95 backdrop-blur-md sm:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <ul className="mx-auto flex h-16 max-w-md items-stretch px-1">
          {renderTab(HOME)}
          {renderTab(BOOK)}
          {renderTab(CALENDAR)}
          <SignedIn>
            {renderTab(BOOKINGS)}
            {isAdmin && (
              <li className="min-w-0 flex-1">
                <button
                  type="button"
                  onClick={() => setAdminOpen(!adminOpen)}
                  aria-expanded={adminOpen}
                  aria-controls="admin-sheet"
                  className={itemClass}
                >
                  <TabFace icon={AdminIcon} label="Admin" active={adminOpen || onAdminPage} />
                </button>
              </li>
            )}
          </SignedIn>
          <SignedOut>
            <li className="min-w-0 flex-1">
              <SignInButton mode="modal">
                <button type="button" className={itemClass}>
                  <TabFace icon={SignInIcon} label="Sign in" active={false} />
                </button>
              </SignInButton>
            </li>
          </SignedOut>
        </ul>
      </nav>
    </>
  );
}
