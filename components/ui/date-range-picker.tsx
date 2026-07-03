"use client"

import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"

interface DateRange {
  from?: Date
  to?: Date
}

interface DateRangePickerProps {
  value?: DateRange
  onChange?: (range: DateRange | undefined) => void
  placeholder?: string
  className?: string
}

const DateRangePicker = React.forwardRef<HTMLDivElement, DateRangePickerProps>(
  ({ value, onChange, placeholder = "Pick a date range", className }, _ref) => {
    return (
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={cn(
              "w-full justify-start text-left font-normal",
              !value?.from && "text-muted-foreground",
              className,
            )}
          >
            <CalendarIcon size={16} className="mr-2" />
            {value?.from ? (
              value.to ? (
                <>
                  {format(value.from, "LLL dd, y")} – {format(value.to, "LLL dd, y")}
                </>
              ) : (
                format(value.from, "LLL dd, y")
              )
            ) : (
              <span>{placeholder}</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="range"
            selected={{ from: value?.from, to: value?.to }}
            onSelect={(range: { from?: Date; to?: Date } | undefined) => onChange?.(range)}
            initialFocus
          />
        </PopoverContent>
      </Popover>
    )
  },
)
DateRangePicker.displayName = "DateRangePicker"

export { DateRangePicker, type DateRange }
