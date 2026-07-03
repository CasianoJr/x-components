import * as React from "react"
import { cn } from "@/lib/utils"
import { X, Check, ChevronsUpDown } from "lucide-react"
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from "@/components/ui/command"

interface MultiSelectOption {
  label: string
  value: string
}

interface MultiSelectProps {
  options: MultiSelectOption[]
  value: string[]
  onChange: (value: string[]) => void
  placeholder?: string
  className?: string
}

const MultiSelect = React.forwardRef<HTMLDivElement, MultiSelectProps>(
  ({ options, value, onChange, placeholder = "Select items...", className }, _ref) => {
    const [open, setOpen] = React.useState(false)

    const toggle = (val: string) => {
      onChange(
        value.includes(val) ? value.filter((v) => v !== val) : [...value, val],
      )
    }

    const remove = (val: string) => {
      onChange(value.filter((v) => v !== val))
    }

    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className={cn("h-auto min-h-10 w-full justify-between", className)}
          >
            <div className="flex flex-wrap gap-1">
              {value.length > 0 ? (
                value.map((v) => {
                  const opt = options.find((o) => o.value === v)
                  return (
                    <Badge
                      key={v}
                      variant="secondary"
                      className="gap-1 pr-0.5"
                    >
                      {opt?.label ?? v}
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          remove(v)
                        }}
                        className="ml-0.5 rounded-full p-0.5 hover:bg-muted-foreground/20"
                      >
                        <X size={12} />
                      </button>
                    </Badge>
                  )
                })
              ) : (
                <span className="text-muted-foreground">{placeholder}</span>
              )}
            </div>
            <ChevronsUpDown size={16} className="shrink-0 text-muted-foreground" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full p-0" align="start">
          <Command>
            <CommandInput placeholder="Search..." />
            <CommandList>
              <CommandEmpty>No items found.</CommandEmpty>
              <CommandGroup>
                {options.map((opt) => {
                  const selected = value.includes(opt.value)
                  return (
                    <CommandItem
                      key={opt.value}
                      value={opt.value}
                      onSelect={() => toggle(opt.value)}
                    >
                      <div
                        className={cn(
                          "mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                          selected ? "bg-primary text-primary-foreground" : "opacity-50",
                        )}
                      >
                        {selected && <Check size={12} />}
                      </div>
                      {opt.label}
                    </CommandItem>
                  )
                })}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    )
  },
)
MultiSelect.displayName = "MultiSelect"

export { MultiSelect, type MultiSelectOption }
