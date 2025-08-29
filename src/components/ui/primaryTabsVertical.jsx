"use client"

import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"

import { cn } from "@/lib/utils"

const Tabs = TabsPrimitive.Root

const TabsList = React.forwardRef(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      "flex flex-col max-lg:flex-row max-lg:items-center gap-[8px] max-lg:justify-start max-lg:overflow-x-auto max-lg:gap-x-[10px] px-1 mb-[40px]",
      className
    )}
    {...props} />
))
TabsList.displayName = TabsPrimitive.List.displayName

const TabsTrigger = React.forwardRef(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      "relative whitespace-nowrap cursor-pointer bg-primary text-white text-[20px] font-plusJakartaSans font-normal capitalize text-left leading-tight pl-[46px] pr-[10px] py-[24px] rounded-r-[10px] transition-all hover:text-white data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:font-bold data-[state=active]:cursor-default max-lg:rounded-full max-lg:px-[24px] max-lg:py-[12px] max-lg:text-[18px] data-[state=active]:before:content-[url(/images/tab-before.svg)] before:absolute before:left-0 before:top-[2px] max-lg:before:hidden",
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
