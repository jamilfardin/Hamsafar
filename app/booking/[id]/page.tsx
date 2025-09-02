"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CreditCard, ArrowLeft, Check, AlertCircle } from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"

export default function BookingPage({ params }: { params: { id: string } }) {
  const searchParams = useSearchParams()
  const seats = Number.parseInt(searchParams.get("seats") || "1")

  const [bookingData, setBookingData] = useState({
    passengerName: "",
    passengerPhone: "",
    passengerEmail: "",
    emergencyContact: "",
    emergencyPhone: "",
    pickupPoint: "",
    dropoffPoint: "",
    specialRequests: "",
    paymentMethod: "cash",
    agreeToTerms: false,
  })

  // Mock ride data
  const ride = {
    id: 1,
    from: "کابل",
    to: "هرات",
    date: "1403/08/20",
    departureTime: "08:30",
    arrivalTime: "16:00",
    duration: "7.5 ساعت",
    price: 1200,
    driver: {
      name: "احمد رضایی",
      rating: 4.9,
      phone: "0701234567",
    },
    vehicle: {
      type: "تویوتا کمری",
      color: "مشکی",
      plateNumber: "123-ABC-45",
    },
    pickupPoints: ["میدان هوایی کابل", "شهر نو", "کارته چهار"],
    dropoffPoints: ["میدان هوایی هرات", "مرکز شهر هرات"],
  }

  const totalPrice = ride.price * seats

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle booking submission
    console.log("Booking submitted:", { ...bookingData, rideId: params.id, seats })
    // Redirect to confirmation page
    window.location.href = `/booking/${params.id}/confirmation`
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="mb-6">
          <Link href={`/search/${params.id}`}>
            <Button variant="ghost" className="hover:bg-accent/10">
              <ArrowLeft className="h-4 w-4 ml-2" />
              بازگشت به جزئیات سفر
            </Button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>اطلاعات مسافر</CardTitle>
                  <CardDescription>لطفاً اطلاعات خود را با دقت وارد کنید</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="passengerName">نام و نام خانوادگی *</Label>
                        <Input
                          id="passengerName"
                          required
                          value={bookingData.passengerName}
                          onChange={(e) => setBookingData((prev) => ({ ...prev, passengerName: e.target.value }))}
                          placeholder="نام کامل خود را وارد کنید"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="passengerPhone">شماره تلفن *</Label>
                        <Input
                          id="passengerPhone"
                          type="tel"
                          required
                          value={bookingData.passengerPhone}
                          onChange={(e) => setBookingData((prev) => ({ ...prev, passengerPhone: e.target.value }))}
                          placeholder="0701234567"
                          dir="ltr"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="passengerEmail">آدرس ایمیل</Label>
                      <Input
                        id="passengerEmail"
                        type="email"
                        value={bookingData.passengerEmail}
                        onChange={(e) => setBookingData((prev) => ({ ...prev, passengerEmail: e.target.value }))}
                        placeholder="example@email.com"
                        dir="ltr"
                      />
                    </div>

                    <Separator />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="emergencyContact">نام تماس اضطراری</Label>
                        <Input
                          id="emergencyContact"
                          value={bookingData.emergencyContact}
                          onChange={(e) => setBookingData((prev) => ({ ...prev, emergencyContact: e.target.value }))}
                          placeholder="نام شخص قابل تماس"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="emergencyPhone">شماره تماس اضطراری</Label>
                        <Input
                          id="emergencyPhone"
                          type="tel"
                          value={bookingData.emergencyPhone}
                          onChange={(e) => setBookingData((prev) => ({ ...prev, emergencyPhone: e.target.value }))}
                          placeholder="0701234567"
                          dir="ltr"
                        />
                      </div>
                    </div>
                  </form>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>جزئیات سفر</CardTitle>
                  <CardDescription>نقاط سوار و پیاده شدن را انتخاب کنید</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="pickupPoint">نقطه سوار شدن *</Label>
                      <Select
                        required
                        value={bookingData.pickupPoint}
                        onValueChange={(value) => setBookingData((prev) => ({ ...prev, pickupPoint: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="انتخاب کنید" />
                        </SelectTrigger>
                        <SelectContent>
                          {ride.pickupPoints.map((point) => (
                            <SelectItem key={point} value={point}>
                              {point}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dropoffPoint">نقطه پیاده شدن *</Label>
                      <Select
                        required
                        value={bookingData.dropoffPoint}
                        onValueChange={(value) => setBookingData((prev) => ({ ...prev, dropoffPoint: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="انتخاب کنید" />
                        </SelectTrigger>
                        <SelectContent>
                          {ride.dropoffPoints.map((point) => (
                            <SelectItem key={point} value={point}>
                              {point}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="specialRequests">درخواست‌های ویژه</Label>
                    <Textarea
                      id="specialRequests"
                      value={bookingData.specialRequests}
                      onChange={(e) => setBookingData((prev) => ({ ...prev, specialRequests: e.target.value }))}
                      placeholder="مثال: نیاز به توقف اضافی، حمل بار خاص، و غیره..."
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>روش پرداخت</CardTitle>
                  <CardDescription>نحوه پرداخت هزینه سفر را انتخاب کنید</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                      <input
                        type="radio"
                        id="cash"
                        name="paymentMethod"
                        value="cash"
                        checked={bookingData.paymentMethod === "cash"}
                        onChange={(e) => setBookingData((prev) => ({ ...prev, paymentMethod: e.target.value }))}
                      />
                      <Label htmlFor="cash" className="flex items-center space-x-2 rtl:space-x-reverse cursor-pointer">
                        <span>💵</span>
                        <span>پرداخت نقدی (در خودرو)</span>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                      <input
                        type="radio"
                        id="card"
                        name="paymentMethod"
                        value="card"
                        checked={bookingData.paymentMethod === "card"}
                        onChange={(e) => setBookingData((prev) => ({ ...prev, paymentMethod: e.target.value }))}
                      />
                      <Label htmlFor="card" className="flex items-center space-x-2 rtl:space-x-reverse cursor-pointer">
                        <CreditCard className="h-4 w-4" />
                        <span>پرداخت آنلاین</span>
                        <Badge variant="secondary" className="text-xs">
                          به زودی
                        </Badge>
                      </Label>
                    </div>
                  </div>

                  {bookingData.paymentMethod === "cash" && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <div className="flex items-start space-x-2 rtl:space-x-reverse">
                        <AlertCircle className="h-4 w-4 text-blue-600 mt-0.5" />
                        <div className="text-sm text-blue-800">
                          <p className="font-medium">پرداخت نقدی:</p>
                          <p>هزینه سفر را در زمان سوار شدن به راننده پرداخت کنید.</p>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-2 rtl:space-x-reverse">
                    <Checkbox
                      id="terms"
                      checked={bookingData.agreeToTerms}
                      onCheckedChange={(checked) => setBookingData((prev) => ({ ...prev, agreeToTerms: !!checked }))}
                    />
                    <Label htmlFor="terms" className="text-sm">
                      با{" "}
                      <Link href="/terms" className="text-primary hover:underline">
                        شرایط و قوانین
                      </Link>{" "}
                      همسفر و{" "}
                      <Link href="/privacy" className="text-primary hover:underline">
                        حریم خصوصی
                      </Link>{" "}
                      موافقم و اطلاعات وارد شده را تأیید می‌کنم.
                    </Label>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="sticky top-8"
            >
              <Card>
                <CardHeader>
                  <CardTitle>خلاصه رزرو</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Trip Summary */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">مسیر:</span>
                      <span className="font-medium">
                        {ride.from} → {ride.to}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">تاریخ:</span>
                      <span className="font-medium">{ride.date}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">ساعت:</span>
                      <span className="font-medium">{ride.departureTime}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">راننده:</span>
                      <span className="font-medium">{ride.driver.name}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">خودرو:</span>
                      <span className="font-medium">{ride.vehicle.type}</span>
                    </div>
                  </div>

                  <Separator />

                  {/* Price Breakdown */}
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>قیمت هر نفر:</span>
                      <span>{ride.price.toLocaleString()} افغانی</span>
                    </div>
                    <div className="flex justify-between">
                      <span>تعداد مسافر:</span>
                      <span>{seats} نفر</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-semibold text-lg">
                      <span>مجموع:</span>
                      <span className="text-primary">{totalPrice.toLocaleString()} افغانی</span>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90"
                    disabled={
                      !bookingData.agreeToTerms ||
                      !bookingData.passengerName ||
                      !bookingData.passengerPhone ||
                      !bookingData.pickupPoint ||
                      !bookingData.dropoffPoint
                    }
                    onClick={handleSubmit}
                  >
                    <Check className="h-4 w-4 ml-2" />
                    تأیید رزرو
                  </Button>

                  <div className="text-xs text-center text-muted-foreground">
                    با تأیید رزرو، اطلاعات شما برای راننده ارسال می‌شود
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
