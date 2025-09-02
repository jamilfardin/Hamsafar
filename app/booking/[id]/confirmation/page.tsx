"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, Car, MapPin, Phone, MessageCircle, Calendar, Download, Share2 } from "lucide-react"
import Link from "next/link"

export default function BookingConfirmationPage({ params }: { params: { id: string } }) {
  // Mock booking data
  const booking = {
    id: "HMS-2024-001",
    status: "confirmed",
    ride: {
      from: "کابل",
      to: "هرات",
      date: "1403/08/20",
      departureTime: "08:30",
      arrivalTime: "16:00",
      duration: "7.5 ساعت",
    },
    passenger: {
      name: "محمد احمدی",
      phone: "0701234567",
      seats: 2,
      pickupPoint: "میدان هوایی کابل",
      dropoffPoint: "مرکز شهر هرات",
    },
    driver: {
      name: "احمد رضایی",
      phone: "0701111111",
      rating: 4.9,
    },
    vehicle: {
      type: "تویوتا کمری",
      color: "مشکی",
      plateNumber: "123-ABC-45",
    },
    payment: {
      method: "cash",
      amount: 2400,
      status: "pending",
    },
    createdAt: "1403/08/18 - 14:30",
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur">
          <CardContent className="p-8">
            {/* Success Header */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="text-center mb-8"
            >
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-10 w-10 text-green-600" />
              </div>
              <h1 className="text-2xl font-bold text-foreground mb-2">رزرو شما تأیید شد!</h1>
              <p className="text-muted-foreground">سفر شما با موفقیت رزرو شد. جزئیات رزرو برای راننده ارسال شده است.</p>
              <Badge variant="secondary" className="bg-green-100 text-green-800 mt-3">
                شماره رزرو: {booking.id}
              </Badge>
            </motion.div>

            {/* Trip Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-6"
            >
              {/* Route Overview */}
              <div className="bg-muted rounded-lg p-4">
                <div className="flex items-center justify-center space-x-4 rtl:space-x-reverse">
                  <div className="text-center">
                    <div className="text-lg font-bold">{booking.ride.departureTime}</div>
                    <div className="text-sm font-semibold">{booking.ride.from}</div>
                  </div>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <div className="w-16 h-0.5 bg-border"></div>
                    <Car className="h-5 w-5 text-primary" />
                    <div className="w-16 h-0.5 bg-border"></div>
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold">{booking.ride.arrivalTime}</div>
                    <div className="text-sm font-semibold">{booking.ride.to}</div>
                  </div>
                </div>
                <div className="text-center mt-2 text-sm text-muted-foreground">
                  {booking.ride.date} • {booking.ride.duration}
                </div>
              </div>

              {/* Booking Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="font-semibold">اطلاعات مسافر</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">نام:</span>
                      <span>{booking.passenger.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">تلفن:</span>
                      <span dir="ltr">{booking.passenger.phone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">تعداد مسافر:</span>
                      <span>{booking.passenger.seats} نفر</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-semibold">اطلاعات راننده</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">نام:</span>
                      <span>{booking.driver.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">تلفن:</span>
                      <span dir="ltr">{booking.driver.phone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">امتیاز:</span>
                      <span>⭐ {booking.driver.rating}</span>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Pickup & Dropoff */}
              <div className="space-y-3">
                <h3 className="font-semibold">نقاط سوار و پیاده شدن</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <div>
                      <div className="font-medium">سوار شدن</div>
                      <div className="text-muted-foreground">{booking.passenger.pickupPoint}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <div>
                      <div className="font-medium">پیاده شدن</div>
                      <div className="text-muted-foreground">{booking.passenger.dropoffPoint}</div>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Vehicle & Payment */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h3 className="font-semibold">اطلاعات خودرو</h3>
                  <div className="text-sm space-y-1">
                    <div>{booking.vehicle.type}</div>
                    <div className="text-muted-foreground">
                      {booking.vehicle.color} • {booking.vehicle.plateNumber}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-semibold">پرداخت</h3>
                  <div className="text-sm space-y-1">
                    <div className="flex justify-between">
                      <span>مبلغ:</span>
                      <span className="font-semibold text-primary">
                        {booking.payment.amount.toLocaleString()} افغانی
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>روش:</span>
                      <span>پرداخت نقدی</span>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Important Notes */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-blue-800 mb-2">نکات مهم:</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• لطفاً 15 دقیقه قبل از زمان حرکت در محل حضور یابید</li>
                  <li>• شماره تلفن راننده: {booking.driver.phone}</li>
                  <li>• در صورت تأخیر یا تغییر برنامه، حتماً با راننده تماس بگیرید</li>
                  <li>• هزینه سفر را در زمان سوار شدن پرداخت کنید</li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button variant="outline" className="w-full bg-transparent">
                  <Phone className="h-4 w-4 ml-2" />
                  تماس با راننده
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  <MessageCircle className="h-4 w-4 ml-2" />
                  ارسال پیام
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button variant="outline" className="w-full bg-transparent">
                  <Download className="h-4 w-4 ml-2" />
                  دانلود بلیط
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  <Share2 className="h-4 w-4 ml-2" />
                  اشتراک‌گذاری
                </Button>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/dashboard/bookings" className="flex-1">
                  <Button className="w-full bg-primary hover:bg-primary/90">
                    <Calendar className="h-4 w-4 ml-2" />
                    مشاهده رزروهای من
                  </Button>
                </Link>
                <Link href="/search" className="flex-1">
                  <Button variant="outline" className="w-full bg-transparent">
                    جستجوی سفر جدید
                  </Button>
                </Link>
              </div>
            </motion.div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-6">
          <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
