"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Upload, X, File } from "lucide-react"

interface FileUploadProps {
  value?: File[]
  onChange?: (files: File[]) => void
  accept?: string
  multiple?: boolean
  maxSize?: number
  maxFiles?: number
  disabled?: boolean
  className?: string
}

const FileUpload = React.forwardRef<HTMLDivElement, FileUploadProps>(
  (
    { value = [], onChange, accept, multiple = true, maxSize, maxFiles, disabled, className },
    ref,
  ) => {
    const inputRef = React.useRef<HTMLInputElement>(null)
    const [dragOver, setDragOver] = React.useState(false)
    const [error, setError] = React.useState<string | null>(null)

    const validateAndAdd = (files: FileList | null) => {
      setError(null)
      if (!files) return

      const fileArray = Array.from(files)
      if (maxFiles && value.length + fileArray.length > maxFiles) {
        setError(`Maximum ${maxFiles} files allowed`)
        return
      }
      if (maxSize) {
        const oversized = fileArray.find((f) => f.size > maxSize)
        if (oversized) {
          setError(`File too large (max ${Math.round(maxSize / 1024 / 1024)}MB)`)
          return
        }
      }
      onChange?.([...value, ...fileArray])
    }

    const remove = (index: number) => {
      onChange?.(value.filter((_, i) => i !== index))
    }

    return (
      <div ref={ref} className={cn("space-y-2", className)}>
        <div
          onDragOver={(e) => {
            e.preventDefault()
            setDragOver(true)
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDragOver(false)
            validateAndAdd(e.dataTransfer.files)
          }}
          onClick={() => inputRef.current?.click()}
          className={cn(
            "flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 transition-colors hover:bg-muted/50",
            dragOver ? "border-primary bg-primary/5" : "border-border",
            disabled && "cursor-not-allowed opacity-50",
          )}
        >
          <Upload size={24} className="mb-2 text-muted-foreground" />
          <p className="text-sm font-medium">Drop files here or click to browse</p>
          <p className="mt-1 text-xs text-muted-foreground">
            {accept ? `Accepted: ${accept}` : "All file types"}
            {maxSize && ` · Max ${Math.round(maxSize / 1024 / 1024)}MB`}
          </p>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={(e) => validateAndAdd(e.target.files)}
          className="hidden"
        />
        {error && <p className="text-xs text-danger-500">{error}</p>}
        {value.length > 0 && (
          <ul className="space-y-1">
            {value.map((file, i) => (
              <li
                key={i}
                className="flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm"
              >
                <File size={14} className="text-muted-foreground" />
                <span className="flex-1 truncate">{file.name}</span>
                <span className="text-xs text-muted-foreground">
                  {Math.round(file.size / 1024)}KB
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    remove(i)
                  }}
                  className="text-muted-foreground hover:text-foreground"
                  aria-label={`Remove ${file.name}`}
                >
                  <X size={14} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    )
  },
)
FileUpload.displayName = "FileUpload"

export { FileUpload }
