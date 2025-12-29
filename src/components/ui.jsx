import { motion } from "framer-motion";

export function Card({ children, className = "" }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className={
        "rounded-2xl border border-white/10 bg-white/[0.06] p-6 shadow-xl shadow-black/30 backdrop-blur " +
        className
      }
    >
      {children}
    </motion.div>
  );
}

export function Input({ className = "", ...props }) {
  return (
    <input
      className={
        "input-premium w-full rounded-xl border border-white/10 bg-[#0A0F22] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:ring-0 " +
        className
      }
      {...props}
    />
  );
}


export function Label({ children }) {
  return <div className="mb-2 text-xs font-semibold text-white/70">{children}</div>;
}

export function Button({ children, className = "", ...props }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={
        "inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-400 via-cyan-300 to-fuchsia-400 bg-[length:200%_200%] px-4 py-3 text-sm font-extrabold text-black shadow-lg shadow-indigo-500/20 hover:opacity-95 animate-shimmer disabled:opacity-50 " +
        className
      }
      {...props}
    >
      {children}
    </motion.button>
  );
}

export function GhostButton({ children, className = "", ...props }) {
  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.99 }}
      className={
        "inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white hover:bg-white/10 " +
        className
      }
      {...props}
    >
      {children}
    </motion.button>
  );
}
