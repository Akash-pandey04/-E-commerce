import { motion } from "framer-motion";

const TEXT = "💰 Extra 10% OFF \u00a0|\u00a0 Use code MODERNO10 \u00a0|\u00a0 Min. cart \u20b9500 🛒 \u00a0\u00a0\u00a0\u00a0\u00a0\u00a0 🎉 First Order? Use code NEW15 for 15% OFF \u00a0\u00a0\u00a0\u00a0\u00a0\u00a0 🚚 FREE SHIPPING OVER \u20b9999 \u00a0\u00a0\u00a0\u00a0\u00a0\u00a0 ✨ NEW ARRIVALS EVERY FRIDAY \u00a0\u00a0\u00a0\u00a0\u00a0\u00a0";

export function AnnouncementBar() {
  return (
    <div className="bg-primary text-primary-foreground py-2 text-xs font-medium overflow-hidden whitespace-nowrap select-none">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
        className="inline-flex"
        style={{ width: "max-content" }}
      >
        <span className="pr-0">{TEXT}</span>
        <span className="pr-0">{TEXT}</span>
      </motion.div>
    </div>
  );
}
