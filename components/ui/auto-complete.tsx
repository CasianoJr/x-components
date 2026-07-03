"use client"

import * as React from "react"
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@/components/ui/command"
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"
import { Input } from "@/components/ui/input"

interface AutoCompleteOption {
  label: string
  value: string
}

interface AutoCompleteProps {
  options: AutoCompleteOption[]
  value?: string
  onChange: (value: string) => void
  onInputChange?: (input: string) => void
  placeholder?: string
  emptyText?: string
  className?: string
  disabled?: boolean
}

const AutoComplete = React.forwardRef<HTMLDivElement, AutoCompleteProps>(
  (
    {
      options,
      value,
      onChange,
      onInputChange,
      placeholder = "Type to search...",
      emptyText = "No results.",
      className,
      disabled,
    },
    ref,
  ) => {
    const [open, setOpen] = React.useState(false)
    const [input, setInput] = React.useState(value ?? "")

    const selected = options.find((o) => o.value === value)

    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Input
            ref={ref as React.Ref<HTMLInputElement>}
            placeholder={placeholder}
            value={selected ? selected.label : input}
            disabled={disabled}
            onChange={(e) => {
              setInput(e.target.value)
              onInputChange?.(e.target.value)
              setOpen(true)
            }}
            onFocus={() => setOpen(true)}
            className={className}
          />
        </PopoverTrigger>
        <PopoverContent className="w-full p-0" align="start">
          <Command>
            <CommandInput placeholder="Search..." className="hidden" />
            <CommandList>
              <CommandEmpty>{emptyText}</CommandEmpty>
              <CommandGroup>
                {options.map((opt) => (
                  <CommandItem
                    key={opt.value}
                    value={opt.value}
                    onSelect={() => {
                      onChange(opt.value)
                      setInput(opt.label)
                      setOpen(false)
                    }}
                  >
                    {opt.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    )
  },
)
AutoComplete.displayName = "AutoComplete"

export { AutoComplete, type AutoCompleteOption }
