"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Car, Home, Calendar, Users, TrendingUp, Settings, LogOut, Menu, Bell, Plus, MessageCircle } from "lucide-react"
import Link from "next/link"

const sidebarItems = [
  {
    title: "داشبورد راننده",
    href: "/driver",
    icon: Home,
  },
  {
    title: "سفرهای من",
    href: "/driver/rides",
    icon: Car,
  },
  {
    title: "مسافران",
    href: "/driver/passengers",
    icon: Users,
  },
  {
    title: "برنامه سفر",
    href: "/driver/schedule",
    icon: Calendar,
  },
  {
    title: "درآمد و پرداخت",
    href: "/driver/earnings",
    icon: TrendingUp,
  },
  {
    title: "تنظیمات",
    href: "/driver/settings",
    icon: Settings,
  },
]

export default function DriverLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const Sidebar = ({ mobile = false }) => (
    <div className={`${mobile ? "w-full" : "w-64"} bg-card border-r border-border h-full`}>
      <div className="p-6">
        <Link href="/" className="flex items-center space-x-2 rtl:space-x-reverse">
          <Car className="h-8 w-8 text-primary" />
          <div>
            <span className="text-2xl font-bold">همسفر</span>
            <div className="text-xs text-muted-foreground">پنل راننده</div>
          </div>
        </Link>
      </div>

      <nav className="px-4 space-y-2">
        {sidebarItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center space-x-3 rtl:space-x-reverse px-4 py-3 rounded-lg hover:bg-accent transition-colors"
            onClick={() => mobile && setSidebarOpen(false)}
          >
            <item.icon className="h-5 w-5" />
            <span>{item.title}</span>
          </Link>
        ))}
      </nav>

      <div className="absolute bottom-6 left-4 right-4">
        <div className="flex items-center space-x-3 rtl:space-x-reverse p-4 bg-muted rounded-lg">
          <Avatar className="h-10 w-10">
            <AvatarImage src="/afghan-driver.png" />
            <AvatarFallback>ا.ر</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">احمد رضایی</p>
            <p className="text-xs text-muted-foreground truncate">راننده تأیید شده</p>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
        <Sidebar />
      </div>

      {/* Mobile Sidebar */}
      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetContent side="right" className="p-0 w-64">
          <Sidebar mobile />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <div className="lg:pr-64">
        {/* Top Header */}
        <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
          <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
            <div className="flex items-center space-x-4 rtl:space-x-reverse">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="sm" className="lg:hidden">
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="p-0 w-64">
                  <Sidebar mobile />
                </SheetContent>
              </Sheet>

              <div className="hidden sm:flex items-center space-x-4 rtl:space-x-reverse">
                <Button size="sm" className="bg-primary hover:bg-primary/90">
                  <Plus className="h-4 w-4 ml-2" />
                  سفر جدید
                </Button>
                <Button variant="outline" size="sm">
                  <MessageCircle className="h-4 w-4 ml-2" />
                  پیام‌ها
                </Button>
              </div>
            </div>

            <div className="flex items-center space-x-4 rtl:space-x-reverse">
              <Button variant="ghost" size="sm">
                <Bell className="h-5 w-5" />
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/afghan-driver.png" />
                      <AvatarFallback>ا.ر</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">احمد رضایی</p>
                      <p className="text-xs leading-none text-muted-foreground">ahmad@example.com</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <Car className="mr-2 h-4 w-4" />
                    <span>پروفایل راننده</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>تنظیمات</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>خروج</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 sm:p-6 lg:p-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  )
}
