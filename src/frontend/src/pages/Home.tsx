import ProductCard from "@/components/ProductCard";
import { accessories, secondHandPhones } from "@/data/products";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CreditCard,
  RefreshCw,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import { motion } from "motion/react";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
      role="img"
      aria-label="WhatsApp"
    >
      <title>WhatsApp</title>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const STAR_KEYS = ["star-1", "star-2", "star-3", "star-4", "star-5"] as const;

const reviews = [
  {
    name: "Rahul Sharma",
    location: "Pune",
    rating: 5,
    text: "Bought a Redmi Note for my son. Excellent condition and battery health as described. Very happy with DS Enterprises!",
    avatar: "RS",
  },
  {
    name: "Priya Desai",
    location: "Baner, Pune",
    rating: 5,
    text: "Got OPPO charger at half the price. Genuine product, fast delivery, and amazing service. Highly recommend!",
    avatar: "PD",
  },
  {
    name: "Amit Kulkarni",
    location: "Aundh, Pune",
    rating: 4,
    text: "The POCO C75 5G I bought is working perfectly. 7-day replacement guarantee gives total peace of mind.",
    avatar: "AK",
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="header-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Left: image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex justify-center"
            >
              <div className="relative">
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <img
                    src="/assets/uploads/2bb26052-6c01-4b24-ae28-98f80cac28bf-019d2824-dedc-764e-ba03-dac9f9ca3279-6.jpeg"
                    alt="Phones showcase"
                    className="w-56 h-56 md:w-72 md:h-72 object-cover rounded-2xl"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-emerald-500 text-white text-xs font-bold px-3 py-2 rounded-xl shadow-lg">
                  ✔ IMEI Verified
                </div>
                <div className="absolute -top-4 -left-4 bg-white text-foreground text-xs font-bold px-3 py-2 rounded-xl shadow-lg">
                  7-Day Guarantee
                </div>
              </div>
            </motion.div>

            {/* Right: text + CTAs */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <p className="text-emerald-400 text-sm font-semibold uppercase tracking-widest mb-3">
                Baner, Pune
              </p>
              <h1 className="font-display text-3xl md:text-5xl font-bold text-white leading-tight mb-4">
                Best Deals on Smartphones &amp; Certified{" "}
                <span className="text-emerald-400">Second-Hand Phones</span> in
                India
              </h1>
              <p className="text-white/60 text-lg mb-8">
                Save Big. Shop Smart. Trusted by thousands of happy customers in
                Pune.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/new-phones"
                  className="inline-flex items-center justify-center gap-2 bg-white text-foreground font-semibold px-6 py-3 rounded-xl hover:bg-white/90 transition-colors"
                  data-ocid="hero.primary_button"
                >
                  Shop New Phones <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/second-hand"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/20 transition-colors border border-white/20"
                  data-ocid="hero.secondary_button"
                >
                  Shop Used Phones
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Collections */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
              Our Collections
            </h2>
            <p className="text-muted-foreground mt-2">
              Everything you need for your mobile life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                label: "New Phones",
                sub: "Latest smartphones at best prices",
                to: "/new-phones",
                image:
                  "/assets/uploads/2bb26052-6c01-4b24-ae28-98f80cac28bf-019d2824-dedc-764e-ba03-dac9f9ca3279-6.jpeg",
              },
              {
                label: "Second Hand Phones",
                sub: "Certified & tested devices",
                to: "/second-hand",
                image:
                  "/assets/uploads/7d5a3c39-2827-4298-b958-443751f7a933-019d2824-d5c6-710f-8046-bec7c1b6234f-2.jpeg",
              },
              {
                label: "Accessories",
                sub: "Chargers, cables, power banks",
                to: "/accessories",
                image:
                  "/assets/uploads/f44eb146-05ec-4bfe-a5a0-409a4b370a4e-019d2824-e272-740b-86d2-6f29f5131a0f-10.jpeg",
              },
            ].map((cat, i) => (
              <motion.div
                key={cat.to}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to={cat.to}
                  className="relative block rounded-2xl overflow-hidden aspect-[4/3] group"
                  data-ocid={`collections.item.${i + 1}`}
                >
                  <img
                    src={cat.image}
                    alt={cat.label}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="font-display font-bold text-white text-lg">
                      {cat.label}
                    </p>
                    <p className="text-white/70 text-sm">{cat.sub}</p>
                    <div className="flex items-center gap-1 mt-2 text-emerald-400 text-sm font-semibold">
                      Shop Now <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 section-alt-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Second-Hand Phones */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Second-Hand Phones
                </h2>
                <p className="text-muted-foreground text-sm">
                  Certified, tested &amp; IMEI verified
                </p>
              </div>
              <Link
                to="/second-hand"
                className="text-sm font-semibold text-emerald-600 hover:text-emerald-500 flex items-center gap-1"
                data-ocid="home.link"
              >
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {secondHandPhones.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </motion.div>

          {/* Accessories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Popular Accessories
                </h2>
                <p className="text-muted-foreground text-sm">
                  Genuine chargers, cables &amp; power banks
                </p>
              </div>
              <Link
                to="/accessories"
                className="text-sm font-semibold text-emerald-600 hover:text-emerald-500 flex items-center gap-1"
                data-ocid="home.link"
              >
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {accessories.slice(0, 4).map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust + Reviews */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Trust */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                Why Choose DS Enterprises?
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    icon: ShieldCheck,
                    label: "7-Day Replacement",
                    sub: "No questions asked",
                  },
                  {
                    icon: RefreshCw,
                    label: "Fully Tested",
                    sub: "All devices verified",
                  },
                  {
                    icon: Truck,
                    label: "Free Delivery",
                    sub: "In Pune & PCMC",
                  },
                  {
                    icon: CreditCard,
                    label: "COD Available",
                    sub: "Pay on delivery",
                  },
                ].map((feat, i) => (
                  <motion.div
                    key={feat.label}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex flex-col gap-2 p-5 rounded-2xl section-alt-bg"
                    data-ocid={`trust.item.${i + 1}`}
                  >
                    <feat.icon className="w-7 h-7 text-emerald-500" />
                    <p className="font-semibold text-sm text-foreground">
                      {feat.label}
                    </p>
                    <p className="text-xs text-muted-foreground">{feat.sub}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Reviews */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                Customer Reviews
              </h2>
              <div className="flex flex-col gap-4">
                {reviews.map((r, i) => (
                  <div
                    key={r.name}
                    className="p-5 rounded-2xl border border-border bg-white shadow-xs"
                    data-ocid={`reviews.item.${i + 1}`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                        {r.avatar}
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-foreground">
                          {r.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {r.location}
                        </p>
                      </div>
                      <div className="ml-auto flex items-center gap-0.5">
                        {STAR_KEYS.slice(0, r.rating).map((key) => (
                          <Star
                            key={key}
                            className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {r.text}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="header-bg py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">
              Looking for something specific?
            </h2>
            <p className="text-white/60 mb-6">
              Chat with us on WhatsApp — we'll help you find the best deal!
            </p>
            <a
              href="https://wa.me/918483030101"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold px-8 py-3.5 rounded-full transition-colors text-sm"
              data-ocid="cta.button"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Chat on WhatsApp Now
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
