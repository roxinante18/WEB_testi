export default function Footer() {
  return (
    <footer className="bg-[#1B1B1B]">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-6 py-10 text-center">
        {/* TODO: ganti "#" dengan link Instagram asli */}
        <a
          href="#"
          aria-label="Instagram"
          className="text-brown-100/60 transition-colors hover:text-brown-100"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
          </svg>
        </a>

        <p className="font-sans text-xs text-brown-100/60">
          © 2026 Kopi Tiam Bangkalan. Dibuat dengan sederhana.
        </p>
      </div>
    </footer>
  );
}
