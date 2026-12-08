export default function Footer() {
  return (
    <footer className="mt-12 border-t border-gray-200 pt-6 pb-8 px-4 text-center text-lg leading-tight text-gray-600 space-y-1.5">
      <p>© {new Date().getFullYear()} Karan Sketchbook. All rights reserved.</p>
      <p>All artworks are original creations and protected under copyright law.</p>
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-1">
        <a
          href="https://www.instagram.com/karansketchbook/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 hover:text-black transition underline-offset-4 hover:underline"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="h-5 w-5"
          >
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
          </svg>
          <span>
            Instagram (@karansketchbook)
          </span>
        </a>

        <a
          href="https://www.behance.net/karansketchbook"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 hover:text-black transition underline-offset-4 hover:underline"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="h-5 w-5"
          >
            <path d="M2 6.5h5.2c2.1 0 3.4 1 3.4 2.7 0 1.2-.6 2-1.6 2.4 1.3.4 2 1.4 2 2.8 0 1.9-1.4 3.1-3.7 3.1H2v-11zm2.2 2v2.4h2.7c.9 0 1.4-.4 1.4-1.2s-.5-1.2-1.4-1.2H4.2zm0 4.3v2.7h2.9c1 0 1.6-.5 1.6-1.35 0-.9-.6-1.35-1.6-1.35H4.2zM15.4 7.2h5v1.4h-5V7.2zM18 9.8c2.3 0 3.9 1.6 3.9 4.1v.6h-5.7c.2 1 .9 1.5 1.9 1.5.8 0 1.4-.3 1.7-.8l1.7.8c-.7 1.1-1.8 1.7-3.5 1.7-2.4 0-4-1.6-4-4s1.6-3.9 4-3.9zm-1.8 3.1h3.5c-.2-.9-.8-1.5-1.7-1.5-.9 0-1.5.6-1.8 1.5z" />
          </svg>
          <span>
            Behance (@karansketchbook)
          </span>
        </a>
      </div>
    </footer>
  );
}
