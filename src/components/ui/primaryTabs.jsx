"use client"

import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"

import { cn } from "@/lib/utils"

const Tabs = TabsPrimitive.Root

const TabsList = React.forwardRef(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      "inline-flex items-center justify-center max-md:justify-start max-md:overflow-x-auto max-md:gap-x-[10px] px-1 mb-[40px]",
      className
    )}
    {...props} />
))
TabsList.displayName = TabsPrimitive.List.displayName

const TabsTrigger = React.forwardRef(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      "inline-flex h-[45px] items-center justify-center whitespace-nowrap px-4 cursor-pointer py-[10px] hover:text-black text-[16px] text-[#44537569] font-plusJakartaSans font-medium capitalize border-b-[1px] border-[#4453755d] transition-all data-[state=active]:bg-background data-[state=active]:text-black data-[state=active]:border-b-[2px] data-[state=active]:border-primary data-[state=active]:font-bold data-[state=active]:cursor-default max-md:border-none max-md:text-[#0000006e] max-md:bg-[#F2EEEE] max-md:rounded-full max-md:data-[state=active]:bg-primary max-md:data-[state=active]:text-white",
      className
    )}
    {...props} />
))
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName

const TabsContent = React.forwardRef(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      className
    )}
    {...props} />
))
TabsContent.displayName = TabsPrimitive.Content.displayName

export { Tabs, TabsList, TabsTrigger, TabsContent }
