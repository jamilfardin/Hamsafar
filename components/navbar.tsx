"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Menu, X, Home, Search, Calendar, Plus, User, Bell, Sparkles, Zap } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { href: "/", label: "خانه", icon: Home },
    { href: "/search", label: "جستجو", icon: Search },
    { href: "/dashboard/bookings", label: "رزروهای من", icon: Calendar },
    { href: "/publish", label: "انتشار سفر", icon: Plus },
  ]

  return (
    <>
      <div className="fixed top-0 left-0 right-0 h-32 gradient-mesh opacity-20 pointer-events-none z-40"></div>

      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.8,
          ease: [0.25, 0.46, 0.45, 0.94],
          type: "spring",
          bounce: 0.3,
        }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled ? "navbar-glass shadow-2xl shadow-primary/10 backdrop-blur-3xl" : "bg-background/40 backdrop-blur-xl"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20 lg:h-24">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-3 rtl:space-x-reverse"
            >
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/30 via-accent/30 to-primary/30 rounded-2xl blur-xl animate-pulse-glow"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl animate-shimmer"></div>
                <motion.div
                  className="relative glass-strong rounded-2xl p-2 lg:p-3 animate-float"
                  whileHover={{
                    boxShadow: "0 20px 40px rgba(22, 78, 99, 0.3), 0 0 60px rgba(245, 158, 11, 0.2)",
                    scale: 1.02,
                  }}
                >
                  <Image
                    src="/hamsafar-logo-modern.png"
                    alt="همسفر"
                    width={140}
                    height={45}
                    className="h-8 lg:h-12 w-auto filter drop-shadow-lg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent rounded-2xl"></div>
                </motion.div>
              </div>
            </motion.div>

            <div className="hidden lg:flex items-center space-x-1 xl:space-x-2 rtl:space-x-reverse">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: -30, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    delay: index * 0.1 + 0.4,
                    type: "spring",
                    bounce: 0.4,
                  }}
                >
                  <Link href={item.href}>
                    <motion.div
                      whileHover={{
                        scale: 1.08,
                        y: -3,
                        boxShadow: "0 10px 30px rgba(22, 78, 99, 0.2)",
                      }}
                      whileTap={{ scale: 0.95 }}
                      className="group relative px-3 xl:px-5 py-3 mx-1 rounded-2xl transition-all duration-500 overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-accent/0 to-primary/0 group-hover:from-primary/15 group-hover:via-accent/10 group-hover:to-primary/15 rounded-2xl transition-all duration-500"></div>
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl transition-opacity duration-500"></div>
                      <motion.div
                        className="relative flex items-center space-x-2 xl:space-x-3 rtl:space-x-reverse"
                        whileHover={{ x: 2 }}
                      >
                        <motion.div whileHover={{ rotate: 360, scale: 1.2 }} transition={{ duration: 0.6 }}>
                          <item.icon className="w-4 xl:w-5 h-4 xl:h-5 text-muted-foreground group-hover:text-primary transition-all duration-300 drop-shadow-sm" />
                        </motion.div>
                        <span className="text-foreground group-hover:text-primary transition-all duration-300 font-semibold text-sm tracking-wide">
                          {item.label}
                        </span>
                      </motion.div>
                      <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-primary to-accent group-hover:w-full group-hover:left-0 transition-all duration-500 rounded-full"></div>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="hidden lg:flex items-center space-x-2 xl:space-x-4 rtl:space-x-reverse">
              <motion.div
                initial={{ opacity: 0, x: 30, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ delay: 0.8, type: "spring", bounce: 0.4 }}
              >
                <motion.div whileHover={{ scale: 1.05, rotate: 5 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="relative glass hover:glass-strong transition-all duration-500 group overflow-hidden text-xs xl:text-sm"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/0 to-accent/0 group-hover:from-primary/10 group-hover:to-accent/10 transition-all duration-500"></div>
                    <motion.div whileHover={{ rotate: 15, scale: 1.1 }} transition={{ duration: 0.3 }}>
                      <Bell className="w-3 xl:w-4 h-3 xl:h-4 ml-1 xl:ml-2 group-hover:text-primary transition-colors duration-300" />
                    </motion.div>
                    <span className="relative">اعلانات</span>
                    <motion.div
                      className="absolute -top-1 -right-1 w-2 xl:w-3 h-2 xl:h-3 bg-gradient-to-r from-accent to-primary rounded-full"
                      animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
                      transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                    />
                  </Button>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ delay: 0.9, type: "spring", bounce: 0.4 }}
              >
                <Link href="/login">
                  <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="glass hover:glass-strong transition-all duration-500 hover:glow-primary group relative overflow-hidden text-xs xl:text-sm"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/0 to-accent/0 group-hover:from-primary/10 group-hover:to-accent/10 transition-all duration-500"></div>
                      <User className="w-3 xl:w-4 h-3 xl:h-4 ml-1 xl:ml-2 relative z-10" />
                      <span className="relative z-10">ورود</span>
                    </Button>
                  </motion.div>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ delay: 1.0, type: "spring", bounce: 0.4 }}
              >
                <Link href="/signup">
                  <motion.div
                    whileHover={{
                      scale: 1.08,
                      y: -3,
                      boxShadow: "0 15px 40px rgba(22, 78, 99, 0.4), 0 0 60px rgba(245, 158, 11, 0.3)",
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      size="sm"
                      className="relative gradient-primary hover:shadow-2xl transition-all duration-500 group overflow-hidden border-0 text-xs xl:text-sm"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-transparent to-white/20 -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                      <motion.div whileHover={{ rotate: 180, scale: 1.1 }} transition={{ duration: 0.5 }}>
                        <Sparkles className="w-3 xl:w-4 h-3 xl:h-4 ml-1 xl:ml-2 relative z-10" />
                      </motion.div>
                      <span className="relative z-10 font-semibold">ثبت نام</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent rounded-md"></div>
                    </Button>
                  </motion.div>
                </Link>
              </motion.div>
            </div>

            <div className="lg:hidden">
              <motion.div whileTap={{ scale: 0.9 }} whileHover={{ scale: 1.05 }}>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(!isOpen)}
                  className="glass hover:glass-strong transition-all duration-500 hover:glow-primary relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/0 to-accent/0 hover:from-primary/10 hover:to-accent/10 transition-all duration-500"></div>
                  <AnimatePresence mode="wait">
                    {isOpen ? (
                      <motion.div
                        key="close"
                        initial={{ rotate: -180, opacity: 0, scale: 0.5 }}
                        animate={{ rotate: 0, opacity: 1, scale: 1 }}
                        exit={{ rotate: 180, opacity: 0, scale: 0.5 }}
                        transition={{ duration: 0.3, type: "spring" }}
                      >
                        <X className="h-5 w-5 relative z-10" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="menu"
                        initial={{ rotate: 180, opacity: 0, scale: 0.5 }}
                        animate={{ rotate: 0, opacity: 1, scale: 1 }}
                        exit={{ rotate: -180, opacity: 0, scale: 0.5 }}
                        transition={{ duration: 0.3, type: "spring" }}
                      >
                        <Menu className="h-5 w-5 relative z-10" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Button>
              </motion.div>
            </div>
          </div>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0, y: -30, scale: 0.95 }}
                animate={{ opacity: 1, height: "auto", y: 0, scale: 1 }}
                exit={{ opacity: 0, height: 0, y: -30, scale: 0.95 }}
                transition={{ duration: 0.4, ease: "easeInOut", type: "spring" }}
                className="lg:hidden overflow-hidden"
              >
                <motion.div
                  className="glass-strong rounded-3xl m-4 p-6 sm:p-8 shadow-2xl relative overflow-hidden"
                  initial={{ backdropFilter: "blur(0px)" }}
                  animate={{ backdropFilter: "blur(20px)" }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>
                  <div className="relative z-10">
                    <div className="flex flex-col space-y-4 sm:space-y-6">
                      {navItems.map((item, index) => (
                        <motion.div
                          key={item.href}
                          initial={{ opacity: 0, x: -30, scale: 0.8 }}
                          animate={{ opacity: 1, x: 0, scale: 1 }}
                          transition={{
                            delay: index * 0.1 + 0.2,
                            type: "spring",
                            bounce: 0.4,
                          }}
                        >
                          <Link href={item.href} onClick={() => setIsOpen(false)}>
                            <motion.div
                              whileHover={{
                                scale: 1.03,
                                x: 8,
                                boxShadow: "0 8px 25px rgba(22, 78, 99, 0.15)",
                              }}
                              whileTap={{ scale: 0.97 }}
                              className="flex items-center space-x-3 sm:space-x-4 rtl:space-x-reverse p-3 sm:p-4 rounded-2xl hover:bg-gradient-to-r hover:from-primary/10 hover:to-accent/10 transition-all duration-500 group relative overflow-hidden"
                            >
                              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                              <motion.div whileHover={{ rotate: 360, scale: 1.2 }} transition={{ duration: 0.6 }}>
                                <item.icon className="w-5 sm:w-6 h-5 sm:h-6 text-muted-foreground group-hover:text-primary transition-colors duration-300 relative z-10" />
                              </motion.div>
                              <span className="text-foreground group-hover:text-primary transition-colors duration-300 font-semibold text-base sm:text-lg relative z-10">
                                {item.label}
                              </span>
                            </motion.div>
                          </Link>
                        </motion.div>
                      ))}

                      <motion.div
                        className="border-t border-border/30 pt-4 sm:pt-6 mt-4 sm:mt-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                      >
                        <div className="flex flex-col space-y-3 sm:space-y-4">
                          <Link href="/login" onClick={() => setIsOpen(false)}>
                            <motion.div whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}>
                              <Button
                                variant="ghost"
                                className="justify-start w-full glass hover:glass-strong hover:glow-primary transition-all duration-500 h-10 sm:h-12 text-sm sm:text-base"
                              >
                                <User className="w-4 sm:w-5 h-4 sm:h-5 ml-2 sm:ml-3" />
                                ورود
                              </Button>
                            </motion.div>
                          </Link>
                          <Link href="/signup" onClick={() => setIsOpen(false)}>
                            <motion.div
                              whileHover={{
                                scale: 1.02,
                                y: -2,
                                boxShadow: "0 10px 30px rgba(22, 78, 99, 0.3)",
                              }}
                              whileTap={{ scale: 0.98 }}
                            >
                              <Button className="justify-start w-full gradient-primary hover:shadow-xl transition-all duration-500 h-10 sm:h-12 text-sm sm:text-base font-semibold relative overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-transparent to-white/20 -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                                <Zap className="w-4 sm:w-5 h-4 sm:h-5 ml-2 sm:ml-3 relative z-10" />
                                <span className="relative z-10">ثبت نام</span>
                              </Button>
                            </motion.div>
                          </Link>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>
    </>
  )
}
