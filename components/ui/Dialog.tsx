'use client'

// Minimal Dialog primitive using @radix-ui/react-dialog (already in deps).
// Mirrors the visual look of gp-webapp's Modal component — centered card with
// overlay, escape/click-outside dismiss, X close button.
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/styleguide/lib/utils'

export const Dialog = DialogPrimitive.Root
export const DialogTrigger = DialogPrimitive.Trigger
export const DialogClose = DialogPrimitive.Close

export function DialogContent({
  children,
  className,
  title,
}: {
  children: ReactNode
  className?: string
  title?: string
}) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 bg-black/40 z-50 animate-in fade-in-0" />
      <DialogPrimitive.Content
        className={cn(
          'fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 w-[92vw] max-w-md bg-white rounded-lg shadow-xl',
          'p-6 font-opensans focus:outline-none',
          'animate-in fade-in-0 duration-300',
          className,
        )}
      >
        {title && (
          <DialogPrimitive.Title className="sr-only">
            {title}
          </DialogPrimitive.Title>
        )}
        <DialogPrimitive.Description className="sr-only">
          {title || 'Dialog'}
        </DialogPrimitive.Description>
        {children}
        <DialogPrimitive.Close
          className="absolute top-4 right-4 rounded-md size-8 flex items-center justify-center hover:bg-gray-100 text-gray-500"
          aria-label="Close"
        >
          <X size={16} />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}
