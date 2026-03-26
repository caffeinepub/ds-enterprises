import type { Product } from "@/data/products";
import { Battery, Star } from "lucide-react";
import { motion } from "motion/react";

interface ProductCardProps {
  product: Product;
  index?: number;
}

const conditionColors: Record<string, string> = {
  Excellent: "bg-emerald-100 text-emerald-700",
  Good: "bg-blue-100 text-blue-700",
  Budget: "bg-orange-100 text-orange-700",
};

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

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const saving = product.originalPrice
    ? product.originalPrice - product.price
    : 0;

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100,
      )
    : 0;

  const ratingStars = [1, 2, 3, 4, 5];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden flex flex-col group"
      data-ocid={`product.item.${index + 1}`}
    >
      {/* Image */}
      <div className="relative aspect-square bg-secondary overflow-hidden">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-100 to-slate-200">
            <div className="w-16 h-16 rounded-2xl bg-slate-300 flex items-center justify-center">
              <svg
                className="w-8 h-8 text-slate-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
                role="img"
                aria-label="Phone placeholder"
              >
                <title>Phone</title>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
              </svg>
            </div>
            <span className="text-xs text-slate-500 font-medium">
              Contact for availability
            </span>
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {discount > 0 && (
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              -{discount}%
            </span>
          )}
          {product.badge && (
            <span className="bg-primary text-primary-foreground text-xs font-semibold px-2 py-0.5 rounded-full">
              {product.badge}
            </span>
          )}
        </div>

        {product.condition && (
          <div className="absolute top-2 right-2">
            <span
              className={`text-xs font-semibold px-2 py-0.5 rounded-full ${conditionColors[product.condition]}`}
            >
              {product.condition}
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1 p-4">
        <p className="text-xs text-muted-foreground font-medium mb-1">
          {product.brand}
        </p>
        <h3 className="font-semibold text-sm text-foreground leading-tight mb-2 line-clamp-2">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          {ratingStars.map((star) => (
            <Star
              key={star}
              className={`w-3.5 h-3.5 ${
                star <= Math.floor(product.rating)
                  ? "fill-amber-400 text-amber-400"
                  : "text-gray-300"
              }`}
            />
          ))}
          <span className="text-xs text-muted-foreground ml-1">
            ({product.reviews})
          </span>
        </div>

        {/* Battery health */}
        {product.batteryHealth && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
            <Battery className="w-3.5 h-3.5 text-emerald-500" />
            <span>Battery: {product.batteryHealth}%</span>
          </div>
        )}

        {/* Price comparison from other platforms */}
        {product.originalPrice && product.comparisonPlatform && (
          <div className="bg-red-50 border border-red-100 rounded-lg px-3 py-2 mb-3">
            <p className="text-xs text-red-500 font-medium mb-0.5">
              {product.comparisonPlatform} price
            </p>
            <p className="text-sm text-red-600 line-through font-semibold">
              ₹{product.originalPrice.toLocaleString("en-IN")}
            </p>
          </div>
        )}

        {/* DS Price */}
        <div className="flex items-baseline gap-2 mt-auto mb-1">
          <span className="font-bold text-lg text-foreground">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          {product.originalPrice && !product.comparisonPlatform && (
            <span className="text-xs text-muted-foreground line-through">
              ₹{product.originalPrice.toLocaleString("en-IN")}
            </span>
          )}
        </div>

        {saving > 0 && product.comparisonPlatform && (
          <p className="text-xs text-emerald-600 font-semibold mb-3">
            You save ₹{saving.toLocaleString("en-IN")} at DS Enterprises!
          </p>
        )}

        {/* CTA */}
        <a
          href="https://wa.me/918483030101"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors"
          data-ocid={`product.button.${index + 1}`}
        >
          <WhatsAppIcon className="w-4 h-4" />
          WhatsApp Chat
        </a>
      </div>
    </motion.div>
  );
}
