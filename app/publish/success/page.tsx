"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Car, Share2, Eye, MessageCircle } from "lucide-react"
import Link from "next/link"

export default function PublishSuccessPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="text-center shadow-xl border-0 bg-white/80 backdrop-blur">
          <CardContent className="pt-8 pb-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="mb-6"
            >
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-10 w-10 text-green-600" />
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
              <h1 className="text-2xl font-bold text-foreground mb-2">سفر شما منتشر شد!</h1>
              <p className="text-muted-foreground mb-6">
                سفر شما با موفقیت منتشر شد و اکنون برای سایر مسافران قابل مشاهده است.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="space-y-3 mb-6"
            >
              <div className="flex items-center justify-center space-x-2 rtl:space-x-reverse text-sm text-muted-foreground">
                <Eye className="h-4 w-4" />
                <span>سفر شما در نتایج جستجو نمایش داده می‌شود</span>
              </div>
              <div className="flex items-center justify-center space-x-2 rtl:space-x-reverse text-sm text-muted-foreground">
                <MessageCircle className="h-4 w-4" />
                <span>مسافران می‌توانند با شما تماس بگیرند</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="space-y-3"
            >
              <Link href="/dashboard">
                <Button className="w-full bg-primary hover:bg-primary/90">
                  <Car className="h-4 w-4 ml-2" />
                  مدیریت سفرها
                </Button>
              </Link>

              <Link href="/publish">
                <Button variant="outline" className="w-full bg-transparent">
                  انتشار سفر جدید
                </Button>
              </Link>

              <Button variant="ghost" className="w-full">
                <Share2 className="h-4 w-4 ml-2" />
                اشتراک‌گذاری سفر
              </Button>
            </motion.div>
          </CardContent>
        </Card>

        <div className="text-center mt-6">
          <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
