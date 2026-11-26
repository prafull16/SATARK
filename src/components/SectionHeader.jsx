import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable section heading with monospace eyebrow badge, bold title, and calm subtitle.
 */
export default function SectionHeader({ eyebrow, title, subtitle, align = 'left' }) {
  const alignClasses = align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className={`mb-10 ${alignClasses}`}
    >
      {eyebrow && (
        <span className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-500/10 px-3.5 py-1 text-xs font-medium tracking-wider text-sky-400 uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-sky-400" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-main mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sub mt-3 text-base leading-relaxed sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
