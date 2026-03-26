import ProductCard from "@/components/ProductCard";
import { secondHandPhones } from "@/data/products";
import { Battery, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

export default function SecondHand() {
  return (
    <main className="min-h-screen">
      <section className="header-bg py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-emerald-400 text-sm font-semibold uppercase tracking-widest mb-2">
              Certified Pre-Owned
            </p>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-white">
              Second Hand Phones
            </h1>
            <p className="text-white/60 mt-2">
              Every phone is tested, IMEI verified &amp; comes with 7-day
              replacement
            </p>
          </motion.div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-wrap gap-6 items-center">
            {[
              { icon: ShieldCheck, text: "7-Day Replacement Guarantee" },
              { icon: Battery, text: "Battery Health Checked" },
              { icon: ShieldCheck, text: "IMEI Verified" },
            ].map((t) => (
              <div
                key={t.text}
                className="flex items-center gap-2 text-sm text-muted-foreground"
              >
                <t.icon className="w-4 h-4 text-emerald-500" />
                {t.text}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 section-alt-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {secondHandPhones.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10 text-center p-8 rounded-3xl bg-white shadow-card"
          >
            <p className="text-sm text-muted-foreground mb-4">
              Want a specific model not listed here? We source it for you!
            </p>
            <a
              href="https://wa.me/918483030101"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold px-7 py-3 rounded-full transition-colors text-sm"
              data-ocid="secondhand.button"
            >
              Request a Phone on WhatsApp
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
