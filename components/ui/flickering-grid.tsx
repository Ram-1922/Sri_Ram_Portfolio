"use client"

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react"

import { cn } from "@/lib/utils"
import { INTRO_COMPLETE_EVENT } from "@/components/ui/IntroVideoMorph"

interface FlickeringGridProps extends React.HTMLAttributes<HTMLDivElement> {
  squareSize?: number
  gridGap?: number
  flickerChance?: number
  color?: string
  width?: number
  height?: number
  className?: string
  maxOpacity?: number
}

export const FlickeringGrid: React.FC<FlickeringGridProps> = ({
  squareSize = 4,
  gridGap = 6,
  flickerChance = 0.3,
  color = "rgb(0, 0, 0)",
  width,
  height,
  className,
  maxOpacity = 0.3,
  ...props
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)

  const solidColor = useMemo(() => {
    const trimmed = color.trim()
    const hexMatch = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(trimmed)
    if (hexMatch) {
      let hex = hexMatch[1]
      if (hex.length === 3) {
        hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2]
      }
      const r = parseInt(hex.slice(0, 2), 16)
      const g = parseInt(hex.slice(2, 4), 16)
      const b = parseInt(hex.slice(4, 6), 16)
      return `rgb(${r}, ${g}, ${b})`
    }
    const rgbMatch = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(trimmed)
    if (rgbMatch) {
      return `rgb(${rgbMatch[1]}, ${rgbMatch[2]}, ${rgbMatch[3]})`
    }
    if (typeof window === "undefined") {
      return "rgb(0, 0, 0)"
    }
    const canvas = document.createElement("canvas")
    canvas.width = canvas.height = 1
    const ctx = canvas.getContext("2d")
    if (!ctx) return "rgb(0, 0, 0)"
    ctx.fillStyle = trimmed
    ctx.fillRect(0, 0, 1, 1)
    const [r, g, b] = Array.from(ctx.getImageData(0, 0, 1, 1).data)
    return `rgb(${r}, ${g}, ${b})`
  }, [color])

  const setupCanvas = useCallback(
    (canvas: HTMLCanvasElement, targetWidth: number, targetHeight: number) => {
      canvas.width = targetWidth
      canvas.height = targetHeight
      canvas.style.width = `${targetWidth}px`
      canvas.style.height = `${targetHeight}px`
      const step = squareSize + gridGap
      const cols = Math.ceil(targetWidth / step)
      const rows = Math.ceil(targetHeight / step)

      const squares = new Float32Array(cols * rows)
      for (let i = 0; i < squares.length; i++) {
        squares[i] = Math.random() * maxOpacity
      }

      return { cols, rows, squares, step }
    },
    [squareSize, gridGap, maxOpacity]
  )

  const updateSquares = useCallback(
    (squares: Float32Array, deltaTime: number) => {
      const threshold = flickerChance * deltaTime
      for (let i = 0; i < squares.length; i++) {
        if (Math.random() < threshold) {
          squares[i] = Math.random() * maxOpacity
        }
      }
    },
    [flickerChance, maxOpacity]
  )

  const drawGrid = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      targetWidth: number,
      targetHeight: number,
      cols: number,
      rows: number,
      squares: Float32Array,
      step: number
    ) => {
      ctx.clearRect(0, 0, targetWidth, targetHeight)
      ctx.fillStyle = solidColor

      for (let i = 0; i < cols; i++) {
        const x = i * step
        const colOffset = i * rows
        for (let j = 0; j < rows; j++) {
          ctx.globalAlpha = squares[colOffset + j]
          ctx.fillRect(x, j * step, squareSize, squareSize)
        }
      }
      ctx.globalAlpha = 1
    },
    [solidColor, squareSize]
  )

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    const ctx = canvas?.getContext("2d") ?? null
    if (!canvas || !container || !ctx) return undefined

    let animationFrameId: number | null = null
    let resizeObserver: ResizeObserver | null = null
    let intersectionObserver: IntersectionObserver | null = null
    let gridParams: ReturnType<typeof setupCanvas> | null = null
    let lastTime = 0

    const updateCanvasSize = (newWidth?: number, newHeight?: number) => {
      const w = width || newWidth || container.clientWidth
      const h = height || newHeight || container.clientHeight
      if (w === 0 || h === 0) return
      gridParams = setupCanvas(canvas, w, h)
      drawGrid(
        ctx,
        canvas.width,
        canvas.height,
        gridParams.cols,
        gridParams.rows,
        gridParams.squares,
        gridParams.step
      )
    }

    let idleTimer: ReturnType<typeof setTimeout> | null = null
    let idleId: number | null = null
    const scheduleInit = () => {
      if (typeof window !== "undefined" && typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(() => updateCanvasSize(), { timeout: 350 })
      } else {
        idleTimer = globalThis.setTimeout(() => updateCanvasSize(), 200)
      }
    }
    scheduleInit()

    const animate = (time: number) => {
      if (!isInView || document.hidden || document.documentElement.dataset.introActive === "true") {
        animationFrameId = null
        return
      }
      if (!gridParams) {
        animationFrameId = requestAnimationFrame(animate)
        return
      }
      const elapsed = time - lastTime
      if (elapsed < 95) {
        animationFrameId = requestAnimationFrame(animate)
        return
      }

      const deltaTime = Math.min(elapsed / 1000, 0.25)
      lastTime = time

      updateSquares(gridParams.squares, deltaTime)
      drawGrid(
        ctx,
        canvas.width,
        canvas.height,
        gridParams.cols,
        gridParams.rows,
        gridParams.squares,
        gridParams.step
      )
      animationFrameId = requestAnimationFrame(animate)
    }

    const startIfReady = () => {
      if (
        animationFrameId === null &&
        isInView &&
        !document.hidden &&
        document.documentElement.dataset.introActive !== "true"
      ) {
        lastTime = performance.now()
        animationFrameId = requestAnimationFrame(animate)
      }
    }

    resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (!entry) return
      updateCanvasSize(entry.contentRect.width, entry.contentRect.height)
    })
    resizeObserver.observe(container)

    intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting)
      },
      { threshold: 0 }
    )
    intersectionObserver.observe(canvas)

    document.addEventListener("visibilitychange", startIfReady)
    window.addEventListener(INTRO_COMPLETE_EVENT, startIfReady)

    startIfReady()

    return () => {
      if (idleId !== null && typeof window !== "undefined" && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId)
      }
      if (idleTimer !== null) {
        globalThis.clearTimeout(idleTimer)
      }
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId)
      }
      if (resizeObserver) {
        resizeObserver.disconnect()
      }
      if (intersectionObserver) {
        intersectionObserver.disconnect()
      }
      document.removeEventListener("visibilitychange", startIfReady)
      window.removeEventListener(INTRO_COMPLETE_EVENT, startIfReady)
    }
  }, [setupCanvas, updateSquares, drawGrid, width, height, isInView])

  return (
    <div
      ref={containerRef}
      className={cn("h-full w-full", className)}
      {...props}
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none block w-full h-full"
      />
    </div>
  )
}
