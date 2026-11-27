import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  BookOpen,
  Compass,
  Layers,
  Library,
  Menu,
  Sliders,
  X,
} from 'lucide-react';
import { BrandLogoMark } from '../ui/BrandLogoMark';

const NAV_ITEMS = [
  { to: '/explore', label: 'Explore', icon: Compass },
  { to: '/hub', label: 'Learn', icon: BookOpen },
  { to: '/principles', label: 'Principles Library', icon: Library },
  { to: '/playground', label: 'Playground', icon: Sliders },
  { to: '/workshop', label: 'Workshop', icon: Layers },
];

const AUTO_HIDE_DELAY_MS = 2200;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const location = useLocation();

  const isHoveringNavRef = useRef(false);
  const isFocusWithinRef = useRef(false);
  const hideTimerRef = useRef<number | null>(null);
  const lastScrollYRef = useRef(0);

  const clearHideTimer = useCallback(() => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  const scheduleHide = useCallback(() => {
    clearHideTimer();
    if (isHoveringNavRef.current || isFocusWithinRef.current || menuOpen) {
      return;
    }
    hideTimerRef.current = window.setTimeout(() => {
      if (!isHoveringNavRef.current && !isFocusWithinRef.current && !menuOpen) {
        setVisible(false);
      }
    }, AUTO_HIDE_DELAY_MS);
  }, [clearHideTimer, menuOpen]);

  const revealNavbar = useCallback(
    (autoHideAfter = true) => {
      setVisible(true);
      if (autoHideAfter) {
        scheduleHide();
      } else {
        clearHideTimer();
      }
    },
    [clearHideTimer, scheduleHide]
  );

  // Close mobile menu and briefly show navbar on route changes
  useEffect(() => {
    setMenuOpen(false);
    revealNavbar(true);
  }, [location.pathname, location.search, revealNavbar]);

  // Global mouse-top-edge & scroll listeners for smooth auto-hide / hover-reveal
  useEffect(() => {
    lastScrollYRef.current = window.scrollY;
    scheduleHide();

    const onMouseMove = (e: MouseEvent) => {
      if (e.clientY <= 84) {
        revealNavbar(false);
      } else if (!isHoveringNavRef.current && !isFocusWithinRef.current && !menuOpen) {
        scheduleHide();
      }
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollYRef.current;

      if (delta < -6) {
        // Scrolling up reveals navbar briefly
        revealNavbar(true);
      } else if (delta > 10 && !isHoveringNavRef.current && !menuOpen) {
        // Scrolling down hides promptly
        clearHideTimer();
        setVisible(false);
      }

      lastScrollYRef.current = currentY;
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      clearHideTimer();
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [clearHideTimer, menuOpen, revealNavbar, scheduleHide]);

  const isShown = visible || menuOpen;

  return (
    <>
      {/* Top-edge hover sensor + minimal subtle cue when navbar is auto-hidden */}
      <div
        aria-hidden="true"
        onMouseEnter={() => revealNavbar(false)}
        className="fixed top-0 inset-x-0 z-40 h-7 flex items-start justify-center pt-2 pointer-events-auto"
      >
        <span
          className={`h-1 w-12 rounded-full bg-black/15 backdrop-blur-md transition-all duration-300 ${
            isShown ? 'opacity-0 scale-x-75' : 'opacity-100 scale-x-100'
          }`}
        />
      </div>

      <header
        onMouseEnter={() => {
          isHoveringNavRef.current = true;
          revealNavbar(false);
        }}
        onMouseLeave={() => {
          isHoveringNavRef.current = false;
          scheduleHide();
        }}
        onFocusCapture={() => {
          isFocusWithinRef.current = true;
          revealNavbar(false);
        }}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            isFocusWithinRef.current = false;
            scheduleHide();
          }
        }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isShown
            ? 'translate-y-0 opacity-100'
            : '-translate-y-[120%] opacity-0 pointer-events-none'
        }`}
      >
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <div className="mx-auto flex max-w-7xl flex-col items-center px-3 sm:px-6 pt-3">
          {/* Centered Light Crystal Glass Pill (Logo Mark Only + Nav Items) */}
          <div className="flex h-13 w-full lg:w-auto items-center justify-between lg:justify-center gap-3 rounded-full border border-white/65 ring-1 ring-black/[0.06] bg-white/25 px-3.5 sm:px-4 backdrop-blur-md backdrop-saturate-150 shadow-[0_8px_24px_rgba(10,10,10,0.05),inset_0_1px_0_rgba(255,255,255,0.8)]">
            {/* Brand Logo Mark Only */}
            <Link
              to="/"
              aria-label="Design Playground Home"
              className="group flex shrink-0 items-center text-ink no-underline"
            >
              <BrandLogoMark className="h-8 w-8 shrink-0 transition-transform duration-150 group-hover:scale-[1.06]" />
            </Link>

            <span
              aria-hidden="true"
              className="hidden lg:block h-4 w-px bg-black/10 shrink-0"
            />

            {/* Centered Nav Items */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-0.5"
            >
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `rounded-full px-3 py-1.5 font-display text-[12.5px] font-semibold whitespace-nowrap transition-all duration-150 no-underline ${
                      isActive
                        ? 'bg-dark text-white shadow-2xs'
                        : 'text-ink/75 hover:bg-white/55 hover:text-ink'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-white/40 text-ink hover:bg-white/70 lg:hidden cursor-pointer"
            >
              {menuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>

          {/* Mobile Glassy Drawer */}
          {menuOpen && (
            <div
              id="mobile-nav-drawer"
              className="mt-2 w-full rounded-2xl border border-white/65 ring-1 ring-black/[0.06] bg-white/60 p-3 backdrop-blur-md backdrop-saturate-150 shadow-[0_14px_40px_rgba(10,10,10,0.08)] lg:hidden"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={({ isActive }) =>
                        `flex min-h-[42px] items-center gap-2.5 rounded-xl px-3.5 py-2 font-display text-sm font-semibold no-underline transition-colors ${
                          isActive
                            ? 'bg-dark text-white'
                            : 'text-ink/80 hover:bg-black/[0.05] hover:text-ink'
                        }`
                      }
                    >
                      <Icon size={15} aria-hidden="true" />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
