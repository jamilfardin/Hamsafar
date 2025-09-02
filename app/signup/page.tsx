"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Eye, EyeOff, Car, ArrowRight, User, Shield, Zap, Crown } from "lucide-react"
import Link from "next/link"

export default function SignUpPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [userType, setUserType] = useState<"passenger" | "driver">("passenger")

  return (
    <div className="min-h-screen auth-gradient relative overflow-hidden flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -180, -360],
          }}
          transition={{
            duration: 22,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute -bottom-40 -right-40 w-96 h-96 bg-gradient-to-tl from-primary/15 to-accent/15 rounded-full blur-3xl"
          animate={{
            scale: [1.3, 1, 1.3],
            rotate: [-360, -180, 0],
          }}
          transition={{
            duration: 28,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute top-1/3 right-1/4 w-72 h-72 bg-gradient-to-l from-accent/10 to-primary/10 rounded-full blur-2xl"
          animate={{
            y: [20, -20, 20],
            x: [10, -10, 10],
          }}
          transition={{
            duration: 18,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
        className="w-full max-w-lg relative z-10"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring", bounce: 0.6 }}
          className="text-center mb-8"
        >
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-accent/30 via-primary/30 to-accent/30 rounded-3xl blur-2xl animate-pulse-glow"></div>
            <motion.div
              className="relative glass-strong rounded-3xl p-6 animate-float"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 25px 50px rgba(245, 158, 11, 0.3), 0 0 80px rgba(22, 78, 99, 0.2)",
              }}
            >
              <div className="flex items-center justify-center space-x-3 rtl:space-x-reverse mb-4">
                <motion.div whileHover={{ rotate: -360, scale: 1.2 }} transition={{ duration: 0.8 }}>
                  <Car className="h-12 w-12 text-accent drop-shadow-lg" />
                </motion.div>
                <span className="text-4xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                  همسفر
                </span>
              </div>
              <motion.p
                className="text-muted-foreground font-medium"
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
              >
                عضویت در همسفر
              </motion.p>
              <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent rounded-3xl"></div>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50, rotateX: 10 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
        >
          <Card className="glass-strong border-0 shadow-2xl shadow-accent/10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5"></div>
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent via-primary to-accent animate-gradient"></div>

            <CardHeader className="text-center pb-6 relative z-10">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
                <CardTitle className="text-3xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent mb-2">
                  ایجاد حساب جدید
                </CardTitle>
                <CardDescription className="text-base">برای شروع سفر با همسفر ثبت نام کنید</CardDescription>
              </motion.div>
            </CardHeader>

            <CardContent className="space-y-6 relative z-10">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}
                className="relative"
              >
                <div className="flex glass rounded-2xl p-1 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-primary/5 animate-shimmer"></div>
                  <motion.button
                    onClick={() => setUserType("passenger")}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex-1 flex items-center justify-center space-x-2 rtl:space-x-reverse py-3 px-4 rounded-xl transition-all duration-500 relative z-10 ${
                      userType === "passenger"
                        ? "bg-gradient-to-r from-accent to-primary text-white shadow-lg shadow-accent/25"
                        : "text-muted-foreground hover:text-accent"
                    }`}
                  >
                    <motion.div whileHover={{ rotate: 15 }} transition={{ duration: 0.3 }}>
                      <User className="h-5 w-5" />
                    </motion.div>
                    <span className="font-semibold">مسافر</span>
                  </motion.button>
                  <motion.button
                    onClick={() => setUserType("driver")}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex-1 flex items-center justify-center space-x-2 rtl:space-x-reverse py-3 px-4 rounded-xl transition-all duration-500 relative z-10 ${
                      userType === "driver"
                        ? "bg-gradient-to-r from-accent to-primary text-white shadow-lg shadow-accent/25"
                        : "text-muted-foreground hover:text-accent"
                    }`}
                  >
                    <motion.div whileHover={{ rotate: 15 }} transition={{ duration: 0.3 }}>
                      <Crown className="h-5 w-5" />
                    </motion.div>
                    <span className="font-semibold">راننده</span>
                  </motion.button>
                </div>
              </motion.div>

              <motion.form
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="space-y-5"
              >
                <div className="grid grid-cols-2 gap-4">
                  <motion.div className="space-y-2" whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
                    <Label htmlFor="firstName" className="text-sm font-semibold text-card-foreground">
                      نام
                    </Label>
                    <div className="relative group">
                      <Input
                        id="firstName"
                        placeholder="نام خود را وارد کنید"
                        className="glass border-border/50 focus:border-accent/50 focus:ring-2 focus:ring-accent/20 h-12 text-base transition-all duration-300"
                      />
                      <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-accent/0 to-primary/0 group-focus-within:from-accent/10 group-focus-within:to-primary/10 transition-all duration-500 pointer-events-none"></div>
                    </div>
                  </motion.div>
                  <motion.div className="space-y-2" whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
                    <Label htmlFor="lastName" className="text-sm font-semibold text-card-foreground">
                      نام خانوادگی
                    </Label>
                    <div className="relative group">
                      <Input
                        id="lastName"
                        placeholder="نام خانوادگی"
                        className="glass border-border/50 focus:border-accent/50 focus:ring-2 focus:ring-accent/20 h-12 text-base transition-all duration-300"
                      />
                      <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-accent/0 to-primary/0 group-focus-within:from-accent/10 group-focus-within:to-primary/10 transition-all duration-500 pointer-events-none"></div>
                    </div>
                  </motion.div>
                </div>

                <motion.div className="space-y-2" whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
                  <Label htmlFor="phone" className="text-sm font-semibold text-card-foreground">
                    شماره تلفن
                  </Label>
                  <div className="relative group">
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="0701234567"
                      className="glass border-border/50 focus:border-accent/50 focus:ring-2 focus:ring-accent/20 text-right h-12 text-base transition-all duration-300"
                      dir="ltr"
                    />
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-accent/0 to-primary/0 group-focus-within:from-accent/10 group-focus-within:to-primary/10 transition-all duration-500 pointer-events-none"></div>
                  </div>
                </motion.div>

                <motion.div className="space-y-2" whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
                  <Label htmlFor="email" className="text-sm font-semibold text-card-foreground">
                    آدرس ایمیل
                  </Label>
                  <div className="relative group">
                    <Input
                      id="email"
                      type="email"
                      placeholder="example@email.com"
                      className="glass border-border/50 focus:border-accent/50 focus:ring-2 focus:ring-accent/20 text-right h-12 text-base transition-all duration-300"
                      dir="ltr"
                    />
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-accent/0 to-primary/0 group-focus-within:from-accent/10 group-focus-within:to-primary/10 transition-all duration-500 pointer-events-none"></div>
                  </div>
                </motion.div>

                <motion.div className="space-y-2" whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
                  <Label htmlFor="city" className="text-sm font-semibold text-card-foreground">
                    شهر
                  </Label>
                  <Select>
                    <SelectTrigger className="glass border-border/50 focus:border-accent/50 focus:ring-2 focus:ring-accent/20 h-12 text-base">
                      <SelectValue placeholder="شهر خود را انتخاب کنید" />
                    </SelectTrigger>
                    <SelectContent className="glass-strong border-border/50">
                      <SelectItem value="kabul">کابل</SelectItem>
                      <SelectItem value="herat">هرات</SelectItem>
                      <SelectItem value="mazar">مزار شریف</SelectItem>
                      <SelectItem value="kandahar">قندهار</SelectItem>
                      <SelectItem value="jalalabad">جلال آباد</SelectItem>
                      <SelectItem value="kunduz">کندز</SelectItem>
                    </SelectContent>
                  </Select>
                </motion.div>

                {userType === "driver" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, scale: 0.9 }}
                    animate={{ opacity: 1, height: "auto", scale: 1 }}
                    exit={{ opacity: 0, height: 0, scale: 0.9 }}
                    transition={{ duration: 0.5, type: "spring" }}
                    className="space-y-4 border-t border-border/30 pt-6 relative"
                  >
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 glass px-4 py-1 rounded-full">
                      <span className="text-xs font-semibold text-accent">اطلاعات راننده</span>
                    </div>

                    <motion.div className="space-y-2" whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
                      <Label htmlFor="licenseNumber" className="text-sm font-semibold text-card-foreground">
                        شماره گواهینامه
                      </Label>
                      <div className="relative group">
                        <Input
                          id="licenseNumber"
                          placeholder="شماره گواهینامه رانندگی"
                          className="glass border-border/50 focus:border-accent/50 focus:ring-2 focus:ring-accent/20 h-12 text-base transition-all duration-300"
                        />
                        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-accent/0 to-primary/0 group-focus-within:from-accent/10 group-focus-within:to-primary/10 transition-all duration-500 pointer-events-none"></div>
                      </div>
                    </motion.div>

                    <motion.div className="space-y-2" whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
                      <Label htmlFor="vehicleType" className="text-sm font-semibold text-card-foreground">
                        نوع وسیله نقلیه
                      </Label>
                      <Select>
                        <SelectTrigger className="glass border-border/50 focus:border-accent/50 focus:ring-2 focus:ring-accent/20 h-12 text-base">
                          <SelectValue placeholder="نوع خودرو را انتخاب کنید" />
                        </SelectTrigger>
                        <SelectContent className="glass-strong border-border/50">
                          <SelectItem value="sedan">سدان</SelectItem>
                          <SelectItem value="suv">شاسی بلند</SelectItem>
                          <SelectItem value="van">ون</SelectItem>
                          <SelectItem value="bus">اتوبوس</SelectItem>
                        </SelectContent>
                      </Select>
                    </motion.div>
                  </motion.div>
                )}

                <motion.div className="space-y-2" whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
                  <Label htmlFor="password" className="text-sm font-semibold text-card-foreground">
                    رمز عبور
                  </Label>
                  <div className="relative group">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="رمز عبور قوی انتخاب کنید"
                      className="glass border-border/50 focus:border-accent/50 focus:ring-2 focus:ring-accent/20 pr-12 h-12 text-base transition-all duration-300"
                    />
                    <motion.button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-accent transition-colors duration-300 p-1"
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </motion.button>
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-accent/0 to-primary/0 group-focus-within:from-accent/10 group-focus-within:to-primary/10 transition-all duration-500 pointer-events-none"></div>
                  </div>
                </motion.div>

                <motion.div className="space-y-2" whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
                  <Label htmlFor="confirmPassword" className="text-sm font-semibold text-card-foreground">
                    تأیید رمز عبور
                  </Label>
                  <div className="relative group">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="رمز عبور را مجدداً وارد کنید"
                      className="glass border-border/50 focus:border-accent/50 focus:ring-2 focus:ring-accent/20 pr-12 h-12 text-base transition-all duration-300"
                    />
                    <motion.button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-accent transition-colors duration-300 p-1"
                    >
                      {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </motion.button>
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-accent/0 to-primary/0 group-focus-within:from-accent/10 group-focus-within:to-primary/10 transition-all duration-500 pointer-events-none"></div>
                  </div>
                </motion.div>

                <motion.div
                  className="flex items-start space-x-3 rtl:space-x-reverse glass p-4 rounded-xl"
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                >
                  <Checkbox id="terms" className="mt-1" />
                  <Label htmlFor="terms" className="text-sm leading-relaxed">
                    با{" "}
                    <motion.span whileHover={{ scale: 1.05 }} className="inline-block">
                      <Link
                        href="/terms"
                        className="text-accent hover:text-primary transition-colors duration-300 font-semibold"
                      >
                        شرایط و قوانین
                      </Link>
                    </motion.span>{" "}
                    و{" "}
                    <motion.span whileHover={{ scale: 1.05 }} className="inline-block">
                      <Link
                        href="/privacy"
                        className="text-accent hover:text-primary transition-colors duration-300 font-semibold"
                      >
                        حریم خصوصی
                      </Link>
                    </motion.span>{" "}
                    موافقم
                  </Label>
                </motion.div>

                <motion.div whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }} className="relative">
                  <Button className="w-full gradient-primary hover:shadow-2xl hover:shadow-accent/30 text-white font-semibold py-4 h-14 text-lg relative overflow-hidden group border-0 transition-all duration-500">
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-transparent to-white/20 -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    <motion.div
                      className="flex items-center justify-center space-x-3 rtl:space-x-reverse relative z-10"
                      whileHover={{ x: 5 }}
                    >
                      <span>ثبت نام</span>
                      <motion.div whileHover={{ rotate: -45, scale: 1.2 }} transition={{ duration: 0.3 }}>
                        <ArrowRight className="h-5 w-5" />
                      </motion.div>
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent"></div>
                  </Button>
                </motion.div>
              </motion.form>

              <div className="relative">
                <Separator className="bg-gradient-to-r from-transparent via-border to-transparent" />
                <motion.span
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 glass px-4 py-1 text-xs text-muted-foreground font-medium rounded-full"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                >
                  یا
                </motion.span>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="space-y-3"
              >
                <motion.div whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    variant="outline"
                    className="w-full glass hover:glass-strong hover:glow-accent transition-all duration-500 h-12 text-base font-medium group relative overflow-hidden bg-transparent"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-accent/0 to-primary/0 group-hover:from-accent/5 group-hover:to-primary/5 transition-all duration-500"></div>
                    <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
                      <Shield className="w-5 h-5 ml-2 relative z-10" />
                    </motion.div>
                    <span className="relative z-10">ثبت نام با گوگل</span>
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    variant="outline"
                    className="w-full glass hover:glass-strong hover:glow-primary transition-all duration-500 h-12 text-base font-medium group relative overflow-hidden bg-transparent"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/0 to-accent/0 group-hover:from-primary/5 group-hover:to-accent/5 transition-all duration-500"></div>
                    <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
                      <Zap className="w-5 h-5 ml-2 relative z-10" />
                    </motion.div>
                    <span className="relative z-10">ثبت نام با فیسبوک</span>
                  </Button>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4 }}
                className="text-center text-base"
              >
                <span className="text-muted-foreground">قبلاً ثبت نام کرده‌اید؟ </span>
                <motion.div className="inline-block" whileHover={{ scale: 1.05 }}>
                  <Link
                    href="/login"
                    className="text-accent hover:text-primary transition-colors duration-300 font-semibold"
                  >
                    وارد شوید
                  </Link>
                </motion.div>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6 }}
          className="text-center mt-8"
        >
          <motion.div whileHover={{ scale: 1.05, y: -2 }}>
            <Link
              href="/"
              className="text-muted-foreground hover:text-accent transition-colors duration-300 font-medium"
            >
              بازگشت به صفحه اصلی
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}
