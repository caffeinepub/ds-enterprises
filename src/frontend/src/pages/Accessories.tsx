import ProductCard from "@/components/ProductCard";
import { accessories } from "@/data/products";
import { motion } from "motion/react";

export default function Accessories() {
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
              Genuine Products
            </p>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-white">
              Accessories
            </h1>
            <p className="text-white/60 mt-2">
              Original chargers, cables &amp; power banks from top brands
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 section-alt-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {accessories.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10 text-center"
          >
            <p className="text-muted-foreground text-sm mb-4">
              Need bulk accessories or a specific brand? Contact us!
            </p>
            <a
              href="https://wa.me/918483030101"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold px-7 py-3 rounded-full transition-colors text-sm"
              data-ocid="accessories.button"
            >
              Chat on WhatsApp
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
