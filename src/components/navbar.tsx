import Link from "next/link";
import { useRouter } from "next/router";
import { SignInButton, SignedIn, SignedOut, UserButton, useUser } from "@clerk/nextjs";
import { useState, useEffect } from "react";
import { api } from "~/utils/api";
import Image from "next/image";
import { Garland, SantaHat } from "~/components/christmas/art";
import { BOOK, BOOKINGS, CALENDAR, MobileTabBar, type Tab } from "~/components/mobile-tab-bar";
import { useChristmas } from "~/lib/season";

// The FAIR wordmark in its two versions, with each file's real pixel size so
// the browser can reserve the right space before the image loads. Update these
// whenever the files in /public are replaced.
const LOGO_WHITE = { src: "/logo.png", width: 7478, height: 2261 };
const LOGO_COLOR = { src: "/colored_logo.png", width: 8000, height: 2389 };

export function Navbar() {
  const router = useRouter();
  const { user } = useUser();
  const [isAdminDropdownOpen, setIsAdminDropdownOpen] = useState(false);
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [visible, setVisible] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  // Seasonal dressing only; see lib/season.ts.
  const christmas = useChristmas();

  const { data: dbUser, isLoading: isLoadingUser } = api.user.getCurrentUser.useQuery(
    undefined,
    {
      enabled: !!user,
      retry: 1,
    }
  );

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;
      const isVisible = prevScrollPos > currentScrollPos || currentScrollPos < 10;
      const atTop = currentScrollPos < 50 && router.pathname === "/";

      setPrevScrollPos(currentScrollPos);
      setVisible(isVisible);
      setIsAtTop(currentScrollPos < 50 && router.pathname === '/');
    };

    const currentScrollPos = window.scrollY;
    setIsAtTop(currentScrollPos < 50 && router.pathname === '/');

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [prevScrollPos, isMounted]);

  useEffect(() => {
    // Immediately update isAtTop when route changes
    const currentScrollPos = window.scrollY;
    setIsAtTop(currentScrollPos < 50 && router.pathname === '/');
  }, [router.pathname]); // This will run whenever the route changes

  useEffect(() => {
    // Close dropdown when clicking outside
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('[data-admin-menu]')) {
        setIsAdminDropdownOpen(false);
      }
    };

    if (isAdminDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isAdminDropdownOpen]);


  const isAdmin = () => {
    // Jangan tampilkan admin menu jika masih loading
    if (isLoadingUser || !user) return false;
    
    // Jika user sudah loaded tapi tidak ada dbUser, return false
    if (!dbUser) return false;
    
    // HANYA gunakan DB role sebagai sumber kebenaran, abaikan Clerk metadata
    const dbRole = dbUser?.role;
    
    // Hanya return true jika DB role adalah 'admin' atau 'super_admin'
    return dbRole === 'admin' || dbRole === 'super_admin';
  };

  const isSuperAdmin = () => {
    // Jangan tampilkan super admin menu jika masih loading
    if (isLoadingUser || !user || !dbUser) return false;
    
    // HANYA gunakan DB role sebagai sumber kebenaran
    const dbRole = dbUser?.role;
    
    // Hanya return true jika DB role adalah 'super_admin'
    return dbRole === 'super_admin';
  };

  // Over the landing hero the bar is clear with white text; everywhere else it is solid.
  const onHero = isAtTop && router.pathname === "/";

  // White on the hero and on the pine Christmas bar, colour on the white bar.
  const logo = christmas || onHero ? LOGO_WHITE : LOGO_COLOR;

  // A link in the desktop bar: plain text, full height, so its rule sits on the
  // bar's own bottom edge like a tab on building signage. The rule grows out
  // from the centre on hover (grey) and stays for the current page (orange).
  const linkClasses = (active: boolean) =>
    `relative inline-flex h-16 items-center text-sm transition-colors duration-200 hover:cursor-pointer focus-visible:outline-none after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:rounded-t-sm after:origin-center after:transition-transform after:duration-200 focus-visible:after:scale-x-100 ${
      active
        ? onHero
          ? "font-medium text-white after:scale-x-100 after:bg-white"
          : "font-medium text-gray-900 after:scale-x-100 after:bg-orange-500"
        : onHero
          ? "text-white/85 after:scale-x-0 after:bg-white/60 hover:text-white hover:after:scale-x-100"
          : "text-gray-600 after:scale-x-0 after:bg-gray-300 hover:text-gray-900 hover:after:scale-x-100"
    }`;

  const renderLink = (tab: Tab, label: string) => {
    const active = tab.owns(router.pathname);
    return (
      <Link
        key={tab.href}
        href={tab.href}
        aria-current={active ? "page" : undefined}
        className={linkClasses(active)}
      >
        {label}
      </Link>
    );
  };

  const adminLinks = [
    { href: "/admin/dashboard", label: "Admin Dashboard" },
    { href: "/admin/lab-search", label: "Book as Admin" },
    { href: "/admin/manage-booking", label: "Manage Booking" },
    ...(isSuperAdmin() ? [{ href: "/admin/manage-admin", label: "Manage Admin" }] : []),
  ];

  return (
    <>
    <nav
      data-site-nav
      data-solid={onHero ? undefined : ""}
      data-hidden={isMounted && !visible ? "" : undefined}
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-300 ${
        isMounted && !visible ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      {/* The bar's fill is its own layer, not the nav's background, so the
          Christmas garland can be drawn behind it (see styles/christmas.css). */}
      <div
        data-nav-bg
        aria-hidden="true"
        className={`absolute inset-0 border-b transition-colors duration-300 ${
          onHero ? "border-transparent bg-transparent" : "border-gray-200 bg-white/90 backdrop-blur-md"
        }`}
      />
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center">
          <Link href="/" className="flex shrink-0 items-center">
            {/* The divider lives on the wrapper so the logo itself is never
                stretched: it keeps its own proportions at a fixed height. */}
            <div
              className={`mr-2 flex h-10 items-center border-r-2 pr-2 transition-colors duration-300 ${
                onHero ? "border-white/40" : "border-gray-300"
              }`}
            >
              <Image
                src={logo.src}
                alt="FAIR"
                width={logo.width}
                height={logo.height}
                priority
                className="h-10 w-auto"
              />
            </div>
            <div className="relative flex shrink-0 flex-col">
              {christmas && (
                <SantaHat className="pointer-events-none absolute -left-[5px] -top-[13px] h-[21px] w-[25px] -rotate-[6deg]" />
              )}
              <span className={`text-lg font-bold leading-none tracking-tight transition-colors duration-300 sm:text-xl ${onHero ? "text-white" : "text-gray-900"}`}>
                Book
              </span>
              <span className={`text-lg font-bold leading-none tracking-tight transition-colors duration-300 sm:text-xl ${onHero ? "text-white/80" : "text-orange-500"}`}>
                Lab
              </span>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden sm:ml-8 sm:flex sm:items-center sm:gap-7">
            {renderLink(BOOK, "Book room")}
            {renderLink(CALENDAR, "Calendar")}
            <SignedIn>
              {renderLink(BOOKINGS, "My bookings")}
              {isAdmin() && (
                <div className="relative" data-admin-menu>
                  <button
                    type="button"
                    onClick={() => setIsAdminDropdownOpen(!isAdminDropdownOpen)}
                    aria-expanded={isAdminDropdownOpen}
                    className={`${linkClasses(router.pathname.startsWith("/admin"))} gap-1`}
                  >
                    Admin
                    <svg
                      className={`h-4 w-4 transition-transform duration-200 ${isAdminDropdownOpen ? "rotate-180" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {isAdminDropdownOpen && (
                    <div
                      data-xmas-reset
                      role="menu"
                      className="absolute left-0 top-full z-50 mt-2 w-56 rounded-xl border border-gray-200 bg-white py-1.5 shadow-xl"
                    >
                      {adminLinks.map((link) => {
                        const active = router.pathname.startsWith(link.href);
                        return (
                          <Link
                            key={link.href}
                            href={link.href}
                            role="menuitem"
                            onClick={() => setIsAdminDropdownOpen(false)}
                            className={`flex items-center justify-between px-4 py-2.5 text-sm transition-colors hover:bg-gray-50 ${
                              active ? "font-medium text-gray-900" : "text-gray-600 hover:text-gray-900"
                            }`}
                          >
                            {link.label}
                            {active && <span className="h-1.5 w-1.5 rounded-full bg-orange-600" />}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </SignedIn>
          </div>
        </div>

        {/* Account */}
        <div className="flex shrink-0 items-center">
          <SignedOut>
            <SignInButton mode="modal">
              <button
                className={`hidden h-9 items-center rounded-md px-4 text-sm font-medium transition-colors duration-300 hover:cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:inline-flex ${
                  onHero
                    ? "bg-white/15 text-white hover:bg-white/25"
                    : "bg-orange-600 text-white hover:bg-orange-700 focus-visible:ring-orange-500"
                }`}
              >
                Sign in
              </button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            {user?.firstName && (
              <span
                className={`mr-3 hidden text-sm transition-colors duration-300 lg:inline ${
                  onHero ? "text-white/85" : "text-gray-600"
                }`}
              >
                Hi, <span className={onHero ? "font-medium text-white" : "font-medium text-gray-900"}>{user.firstName}</span>
              </span>
            )}
            <UserButton
              appearance={{
                elements: {
                  userButtonAvatarBox: "w-9 h-9 rounded-full border border-gray-200",
                },
              }}
            />
          </SignedIn>
        </div>
      </div>

      {christmas && <Garland className="xmas-garland" />}
    </nav>
    {/* Phones: the links live in the bottom tab bar. */}
    <MobileTabBar isAdmin={isAdmin()} isSuperAdmin={isSuperAdmin()} />
    </>
  );
}
