import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Smartphone } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);

  return (
    <footer className="footer-bg text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand + contact */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Smartphone className="w-5 h-5 text-emerald-400" />
              <span className="font-display font-bold text-lg">
                DS Enterprises
              </span>
            </div>
            <p className="text-white/60 text-sm mb-4">
              Pune's trusted destination for new phones, certified second-hand
              smartphones, and premium accessories.
            </p>
            <div className="flex items-start gap-2 text-sm text-white/60 mb-2">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-emerald-400" />
              <span>Baner Pancard Road, near Welworth Paradise, Pune</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-white/60">
              <Phone className="w-4 h-4 shrink-0 text-emerald-400" />
              <a
                href="tel:+918483030101"
                className="hover:text-white transition-colors"
              >
                +91 84830 30101
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-widest text-white/40 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { label: "Home", to: "/" },
                { label: "New Phones", to: "/new-phones" },
                { label: "Second Hand Phones", to: "/second-hand" },
                { label: "Accessories", to: "/accessories" },
                { label: "Contact Us", to: "/contact" },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Trust */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-widest text-white/40 mb-4">
              Why Choose Us
            </h3>
            <ul className="space-y-2 text-sm text-white/60">
              <li>✔ 7-Day Replacement Guarantee</li>
              <li>✔ IMEI Verified Devices</li>
              <li>✔ Cash on Delivery Available</li>
              <li>✔ Free Delivery in Pune</li>
              <li>✔ All Phones Fully Tested</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-white/40">
            © {year} DS Enterprises. All rights reserved.
          </p>
          <p className="text-xs text-white/40">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white/60 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
