"use client"
import { useId, createContext, useContext, useState } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

type PillContext = {
  state: string
  setState: React.Dispatch<React.SetStateAction<string>>
  styleMotion: Parameters<typeof motion.div>[0]["style"]
  layoutId: string
}

const PillContext = createContext<PillContext | null>(null)

function usePillContext() {
  const context = useContext(PillContext)

  if (context === null) {
    throw new Error("MenuItem must be called in a child of Provider")
  }

  return context
}

function MenuRoot({
  className,
  children,
  styleMotion,
  ...props
}: React.ComponentProps<"div"> & { styleMotion: PillContext["styleMotion"] }) {
  const [state, setState] = useState<string>("")
  const layoutId = useId()
  return (
    <div
      {...props}
      className={cn("relative", className)}
      onMouseLeave={() => setState("")}
    >
      <PillContext.Provider value={{ state, setState, styleMotion, layoutId }}>
        {state === "" ? (
          <motion.div
            layoutId={layoutId}
            style={{
              position: "absolute",
              inset: -10,
              ...styleMotion,
            }}
            transition={{ duration: 0.3 }}
          />
        ) : null}
        {children}
      </PillContext.Provider>
    </div>
  )
}

function MenuItem({
  className,
  children,
  styleMotion,
  ...props
}: React.ComponentProps<"div"> & {
  styleMotion?: PillContext["styleMotion"]
}) {
  const {
    state,
    setState,
    styleMotion: styleMotionRoot,
    layoutId,
  } = usePillContext()
  const id = useId()
  return (
    <div
      className={cn("relative", className)}
      onMouseOver={() => setState(id)}
      {...props}
    >
      {id === state ? (
        <motion.div
          layoutId={layoutId}
          style={{
            position: "absolute",
            inset: 0,
            zIndex: -10,
            ...styleMotionRoot,
            ...styleMotion,
          }}
          transition={{ duration: 0.3 }}
        />
      ) : null}
      {children}
    </div>
  )
}

export { MenuRoot, MenuItem }
