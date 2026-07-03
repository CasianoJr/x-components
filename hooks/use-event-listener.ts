import { useEffect, useRef } from "react"

export function useEventListener<K extends keyof WindowEventMap>(
  eventName: K,
  handler: (event: WindowEventMap[K]) => void,
  element?: Window | HTMLElement | null,
  options?: AddEventListenerOptions,
): void

export function useEventListener<
  K extends keyof HTMLElementEventMap,
  T extends HTMLElement = HTMLDivElement,
>(
  eventName: K,
  handler: (event: HTMLElementEventMap[K]) => void,
  element: T | null,
  options?: AddEventListenerOptions,
): void

export function useEventListener(
  eventName: string,
  handler: EventListenerOrEventListenerObject,
  element: EventTarget | null = window,
  options?: AddEventListenerOptions,
) {
  const savedHandler = useRef(handler)

  useEffect(() => {
    savedHandler.current = handler
  }, [handler])

  useEffect(() => {
    const target = element ?? window
    if (!target?.addEventListener) return

    const listener = (event: Event) => (savedHandler.current as EventListener)(event)
    target.addEventListener(eventName, listener, options)

    return () => target.removeEventListener(eventName, listener, options)
  }, [eventName, element, options])
}
