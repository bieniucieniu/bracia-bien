"use client"
import { useEffect, useState } from "react"
import { AnimatePresence, motion, type Variants } from "framer-motion"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

type Direction = "left" | "right"
type Slide = { idx: number; direction: Direction }

const AUTO_SLIDE_MS = 6000

const variants: Variants = {
  enter: (direction: Direction) => ({
    zIndex: 0,
    x: direction === "right" ? "100%" : "-100%",
    opacity: 0,
    position: "absolute",
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction: Direction) => ({
    zIndex: 0,
    x: direction === "right" ? "-100%" : "100%",
    opacity: 0,
    position: "absolute",
  }),
}

const swipeConfidenceThreshold = 10000

function move({ idx }: Slide, direction: Direction, length: number): Slide {
  const step = direction === "right" ? 1 : length - 1
  return { idx: (idx + step) % length, direction }
}

const arrowClass =
  "absolute z-10 top-[calc(50%_-_20px)] flex size-10 items-center justify-center rounded-full bg-accent opacity-0 md:opacity-50 hover:opacity-70 transition-all select-none"

export default function Slider({
  className,
  length,
  renderer,
}: {
  className?: string
  renderer: (idx: number) => React.ReactNode
  length: number
}) {
  const [lock, setLock] = useState(false)
  const [slide, setSlide] = useState<Slide>({ idx: 0, direction: "right" })

  function go(direction: Direction) {
    setLock(false)
    setSlide((s) => move(s, direction, length))
  }

  useEffect(() => {
    if (lock) return
    const timer = setTimeout(
      () => setSlide((s) => move(s, "right", length)),
      AUTO_SLIDE_MS,
    )
    return () => clearTimeout(timer)
  }, [slide, lock, length])

  return (
    <div className={cn("relative group", className)}>
      <AnimatePresence custom={slide.direction}>
        <motion.div
          key={slide.idx}
          custom={slide.direction}
          variants={variants}
          className="h-full w-full"
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
          }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={1}
          onDragEnd={(_, { offset, velocity }) => {
            const swipe = Math.abs(offset.x) * velocity.x

            if (swipe < -swipeConfidenceThreshold) {
              go("right")
            } else if (swipe > swipeConfidenceThreshold) {
              go("left")
            }
          }}
        >
          {renderer(slide.idx)}
        </motion.div>
      </AnimatePresence>
      <button
        className={cn(arrowClass, "left-[15px]")}
        onClick={() => go("left")}
      >
        <ArrowLeft />
      </button>
      <button
        className={cn(arrowClass, "right-[15px]")}
        onClick={() => go("right")}
      >
        <ArrowRight />
      </button>
      <button
        onClick={() => setLock((s) => !s)}
        className="absolute z-10 top-1 left-1 opacity-0 md:opacity-70 transition-opacity bg-accent px-1 rounded-md group-hover:opacity-70"
      >
        {lock ? "odblokuj panel" : "zablokuj panel"}
      </button>
    </div>
  )
}
