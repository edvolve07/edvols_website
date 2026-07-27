"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface ProductScreenshotProps {
  title: string
  image?: string
  alt: string
  caption?: string
  highlight?: string
  className?: string
}

export function ProductScreenshot({
  title,
  image,
  alt,
  caption,
  highlight,
  className,
}: ProductScreenshotProps) {
  const [imageError, setImageError] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const showPlaceholder = !image || imageError

  return (
    <motion.div
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
      className={cn(
        "relative rounded-2xl overflow-hidden card-shadow-lg border border-border/50 bg-white",
        className
      )}
    >
      {/* Browser Frame */}
      <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-b border-border/50">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
          <div className="w-3 h-3 rounded-full bg-green-400/80" />
        </div>
        <div className="flex-1 flex justify-center">
          <div className="flex items-center gap-2 px-4 py-1 bg-white rounded-lg border border-border/50 text-xs text-muted max-w-[200px]">
            <svg className="w-3 h-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
            </svg>
            <span className="truncate">edvols.in</span>
          </div>
        </div>
        <div className="w-16" />
      </div>

      {/* Image / Placeholder Area */}
      <div className="relative aspect-video bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
        {showPlaceholder ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-primary/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="text-sm font-medium text-text/60 mb-1">{title}</p>
            <p className="text-xs text-muted max-w-[240px]">
              Replace with {alt}
            </p>
            {highlight && (
              <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 bg-primary/5 rounded-full">
                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                <span className="text-xs font-medium text-primary">{highlight}</span>
              </div>
            )}
          </div>
        ) : (
          <motion.img
            src={image}
            alt={alt}
            loading="lazy"
            onError={() => setImageError(true)}
            animate={{ scale: isHovered ? 1.03 : 1 }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            className="w-full h-full object-cover"
          />
        )}

        {/* Gradient Overlay at Bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white/20 to-transparent pointer-events-none" />
      </div>

      {/* Caption */}
      {caption && !showPlaceholder && (
        <div className="px-4 py-3 bg-white border-t border-border/30">
          <p className="text-xs text-muted text-center">{caption}</p>
        </div>
      )}
    </motion.div>
  )
}
