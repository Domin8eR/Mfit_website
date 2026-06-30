import logo from "../assets/MFIT_final.jpg";

export default function Footer() {
  return (
    <footer data-testid="site-footer" className="bg-background border-t border-zinc-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-2">
          <img src={logo} alt="MFIT" className="w-6 h-6 object-contain" />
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
