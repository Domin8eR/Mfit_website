export default function Footer() {
  return (
    <footer data-testid="site-footer" className="bg-background border-t border-zinc-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-2">
          <svg width="24" height="19" viewBox="0 0 500 400" xmlns="http://www.w3.org/2000/svg">
            <polygon points="15,385 185,60 280,230 210,230 185,185 90,385" fill="#004EEB" />
            <polygon points="160,385 330,60 490,385 415,385 330,215 235,385" fill="#004EEB" />
            <polygon points="330,385 415,240 500,385" fill="#09090B" />
          </svg>
          <span className="font-display font-bold text-sm text-ink">MFIT</span>
        </div>
        <p className="text-xs text-zinc-500">
          © 2024 MFIT Technologies Private Limited. All rights reserved.
        </p>
        <a
          href="mailto:rahul@mfit.co.in"
          data-testid="footer-email"
          className="text-xs text-zinc-600 hover:text-sapphire transition-colors"
        >
          rahul@mfit.co.in
        </a>
      </div>
    </footer>
  );
}
