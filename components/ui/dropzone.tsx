"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Upload } from "lucide-react"

interface DropzoneProps {
  onDrop?: (files: FileList) => void
  accept?: string
  disabled?: boolean
  className?: string
  children?: React.ReactNode
}

const Dropzone = React.forwardRef<HTMLDivElement, DropzoneProps>(
  ({ onDrop, accept, disabled, className, children }, ref) => {
    const [dragOver, setDragOver] = React.useState(false)
    const inputRef = React.useRef<HTMLInputElement>(null)

    return (
      <div
        ref={ref}
        onDragOver={(e) => {
          e.preventDefault()
          setDragOver(true)
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragOver(false)
          onDrop?.(e.dataTransfer.files)
        }}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 transition-colors",
          dragOver ? "border-primary bg-primary/5" : "border-border",
          disabled && "cursor-not-allowed opacity-50",
          className,
        )}
      >
        {children ?? (
          <>
            <Upload size={24} className="mb-2 text-muted-foreground" />
            <p className="text-sm font-medium">Drag & drop files here</p>
          </>
        )}
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          disabled={disabled}
          onChange={(e) => e.target.files && onDrop?.(e.target.files)}
          className="hidden"
        />
      </div>
    )
  },
)
Dropzone.displayName = "Dropzone"

export { Dropzone }
