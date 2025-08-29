"use client"

import * as React from "react"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { FaPlus, FaMinus } from "react-icons/fa6";

import { cn } from "@/lib/utils"

const Accordion = AccordionPrimitive.Root

const AccordionItem = React.forwardRef(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item ref={ref} className={cn("border rounded-[10px] mb-[20px] data-[state=open]:border-primary", className)} {...props} />
))
AccordionItem.displayName = "AccordionItem"

const AccordionTrigger = React.forwardRef(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "flex flex-1 items-center justify-between py-[20px] px-[24px] text-[18px] font-bold font-plusJakartaSans text-left transition-all data-[state=open]:text-primary [&[data-state=open]>svg[id=faplus]]:hidden [&[data-state=open]>svg[id=faminus]]:inline-block",
        className
      )}
      {...props}>
      {children}
      <FaPlus
        id="faplus"
        className="h-4 w-4 shrink-0 transition-transform duration-200"/>
      <FaMinus
        id="faminus"
        className="h-4 w-4 shrink-0 transition-transform duration-200 hidden"/>
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
))
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName

const AccordionContent = React.forwardRef(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className="overflow-hidden px-[24px] font-plusJakartaSans data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
    {...props}>
    <div className={cn("pb-4 pt-0", className)}>{children}</div>
  </AccordionPrimitive.Content>
))
AccordionContent.displayName = AccordionPrimitive.Content.displayName

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
