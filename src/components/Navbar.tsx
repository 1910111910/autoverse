import {Bookmark, LogOut, User} from 'lucide-react';

interface NavbarProps {
  shortlistCount: number;
  onOpenShortlist: () => void;
  userEmail: string | null;
  onOpenAuth: () => void;
  onSignOut: () => void;
}

export function Navbar({
  shortlistCount,
  onOpenShortlist,
  userEmail,
  onOpenAuth,
  onSignOut,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#222834] bg-[#090b10]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        <a
          href="#"
          className="font-display text-2xl font-semibold tracking-[0.2em] text-[#f4f3ef] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d5a84f]"
        >
          AUTO<span className="text-[#d5a84f]">VERSE</span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 text-sm font-medium text-[#a5aab5] md:flex"
        >
          <a
            href="#"
            className="transition-colors duration-150 hover:text-[#f4f3ef] hover:underline decoration-[#d5a84f]/70 underline-offset-8 whitespace-nowrap shrink-0"
          >
            Showroom
          </a>
          <a
            href="#catalog"
            className="transition-colors duration-150 hover:text-[#f4f3ef] hover:underline decoration-[#d5a84f]/70 underline-offset-8 whitespace-nowrap shrink-0"
          >
            Catalog
          </a>
          <a
            href="#marques"
            className="transition-colors duration-150 hover:text-[#f4f3ef] hover:underline decoration-[#d5a84f]/70 underline-offset-8 whitespace-nowrap shrink-0"
          >
            Marques
          </a>
          <a
            href="#inquire"
            className="transition-colors duration-150 hover:text-[#f4f3ef] hover:underline decoration-[#d5a84f]/70 underline-offset-8 whitespace-nowrap shrink-0"
          >
            Inquire
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          {userEmail ? (
            <div className="flex items-center gap-2">
              <span
                title={userEmail}
                className="hidden max-w-[150px] truncate text-xs text-[#a5aab5] sm:inline"
              >
                {userEmail}
              </span>
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#252c3a] bg-[#141922] px-3 py-2 text-xs font-semibold text-[#d0d4dc] transition-colors duration-150 hover:border-[#d5a84f] hover:text-[#f4f3ef] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d5a84f]"
              >
                <LogOut className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#252c3a] bg-[#141922] px-3.5 py-2 text-xs font-semibold text-[#d0d4dc] transition-colors duration-150 hover:border-[#d5a84f] hover:text-[#f4f3ef] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d5a84f]"
            >
              <User className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Sign In</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenShortlist}
            className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#d5a84f]/60 bg-[#141922] px-4 py-2 text-xs font-semibold tracking-wide text-[#f4f3ef] transition-colors duration-150 hover:border-[#d5a84f] hover:bg-[#d5a84f] hover:text-[#090b10] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d5a84f]"
          >
            <Bookmark className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Shortlist</span>
            {shortlistCount > 0 && (
              <span className="font-mono text-[11px] tabular-nums opacity-90">
                ({shortlistCount})
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
