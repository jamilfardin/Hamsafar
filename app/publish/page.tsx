"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Checkbox } from "@/components/ui/checkbox"
import { Car, MapPin, CalendarIcon, Users, ArrowRight, ArrowLeft, Check, Info, Plus, Minus } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

export default function PublishRidePage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [date, setDate] = useState<Date>()
  const [formData, setFormData] = useState({
    from: "",
    to: "",
    date: "",
    time: "",
    seats: 4,
    price: "",
    vehicleType: "",
    vehicleModel: "",
    vehicleColor: "",
    description: "",
    amenities: [] as string[],
    pickupPoints: [""],
    dropoffPoints: [""],
  })

  const steps = [
    { id: 1, title: "مسیر و زمان", description: "مبدأ، مقصد و زمان سفر" },
    { id: 2, title: "جزئیات سفر", description: "تعداد مسافر، قیمت و امکانات" },
    { id: 3, title: "اطلاعات خودرو", description: "مشخصات وسیله نقلیه" },
    { id: 4, title: "بررسی نهایی", description: "تأیید و انتشار سفر" },
  ]

  const amenities = [
    { id: "ac", label: "تهویه مطبوع", icon: "❄️" },
    { id: "wifi", label: "اینترنت رایگان", icon: "📶" },
    { id: "music", label: "موسیقی", icon: "🎵" },
    { id: "charging", label: "شارژر موبایل", icon: "🔌" },
    { id: "water", label: "آب رایگان", icon: "💧" },
    { id: "snacks", label: "تنقلات", icon: "🍪" },
  ]

  const cities = ["کابل", "هرات", "مزار شریف", "قندهار", "جلال آباد", "کندز", "بلخ", "بامیان"]

  const handleAmenityToggle = (amenityId: string) => {
    setFormData((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenityId)
        ? prev.amenities.filter((id) => id !== amenityId)
        : [...prev.amenities, amenityId],
    }))
  }

  const addPickupPoint = () => {
    setFormData((prev) => ({
      ...prev,
      pickupPoints: [...prev.pickupPoints, ""],
    }))
  }

  const removePickupPoint = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      pickupPoints: prev.pickupPoints.filter((_, i) => i !== index),
    }))
  }

  const updatePickupPoint = (index: number, value: string) => {
    setFormData((prev) => ({
      ...prev,
      pickupPoints: prev.pickupPoints.map((point, i) => (i === index ? value : point)),
    }))
  }

  const StepIndicator = () => (
    <div className="flex items-center justify-center mb-8">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors",
                currentStep >= step.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
              )}
            >
              {currentStep > step.id ? <Check className="h-5 w-5" /> : step.id}
            </div>
            <div className="text-center mt-2">
              <div className="text-sm font-medium">{step.title}</div>
              <div className="text-xs text-muted-foreground hidden sm:block">{step.description}</div>
            </div>
          </div>
          {index < steps.length - 1 && <div className="w-16 h-0.5 bg-border mx-4 mt-[-20px]" />}
        </div>
      ))}
    </div>
  )

  const Step1 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 rtl:space-x-reverse">
            <MapPin className="h-5 w-5" />
            <span>مسیر سفر</span>
          </CardTitle>
          <CardDescription>مبدأ و مقصد سفر خود را انتخاب کنید</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="from">از شهر</Label>
              <Select
                value={formData.from}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, from: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="شهر مبدأ را انتخاب کنید" />
                </SelectTrigger>
                <SelectContent>
                  {cities.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="to">به شهر</Label>
              <Select value={formData.to} onValueChange={(value) => setFormData((prev) => ({ ...prev, to: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="شهر مقصد را انتخاب کنید" />
                </SelectTrigger>
                <SelectContent>
                  {cities.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 rtl:space-x-reverse">
            <CalendarIcon className="h-5 w-5" />
            <span>تاریخ و زمان</span>
          </CardTitle>
          <CardDescription>زمان حرکت سفر را مشخص کنید</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>تاریخ سفر</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : "تاریخ را انتخاب کنید"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                </PopoverContent>
              </Popover>
            </div>
            <div className="space-y-2">
              <Label htmlFor="time">ساعت حرکت</Label>
              <Input
                id="time"
                type="time"
                value={formData.time}
                onChange={(e) => setFormData((prev) => ({ ...prev, time: e.target.value }))}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )

  const Step2 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 rtl:space-x-reverse">
            <Users className="h-5 w-5" />
            <span>ظرفیت و قیمت</span>
          </CardTitle>
          <CardDescription>تعداد مسافران و قیمت سفر را تعیین کنید</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>تعداد صندلی خالی</Label>
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setFormData((prev) => ({ ...prev, seats: Math.max(1, prev.seats - 1) }))}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center font-medium">{formData.seats}</span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setFormData((prev) => ({ ...prev, seats: Math.min(8, prev.seats + 1) }))}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">قیمت هر نفر (افغانی)</Label>
              <Input
                id="price"
                type="number"
                placeholder="مثال: 800"
                value={formData.price}
                onChange={(e) => setFormData((prev) => ({ ...prev, price: e.target.value }))}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>امکانات سفر</CardTitle>
          <CardDescription>امکانات موجود در سفر را انتخاب کنید</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {amenities.map((amenity) => (
              <div
                key={amenity.id}
                className={cn(
                  "flex items-center space-x-2 rtl:space-x-reverse p-3 border rounded-lg cursor-pointer transition-colors",
                  formData.amenities.includes(amenity.id)
                    ? "border-primary bg-primary/5"
                    : "border-border hover:bg-muted/50",
                )}
                onClick={() => handleAmenityToggle(amenity.id)}
              >
                <Checkbox
                  checked={formData.amenities.includes(amenity.id)}
                  onChange={() => handleAmenityToggle(amenity.id)}
                />
                <span className="text-lg">{amenity.icon}</span>
                <span className="text-sm">{amenity.label}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>توضیحات اضافی</CardTitle>
          <CardDescription>اطلاعات مفید برای مسافران</CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="مثال: سفر راحت و ایمن، توقف برای استراحت، امکان حمل بار کم..."
            value={formData.description}
            onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
            rows={3}
          />
        </CardContent>
      </Card>
    </motion.div>
  )

  const Step3 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 rtl:space-x-reverse">
            <Car className="h-5 w-5" />
            <span>مشخصات خودرو</span>
          </CardTitle>
          <CardDescription>اطلاعات وسیله نقلیه خود را وارد کنید</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="vehicleType">نوع خودرو</Label>
              <Select
                value={formData.vehicleType}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, vehicleType: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="نوع خودرو" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sedan">سدان</SelectItem>
                  <SelectItem value="suv">شاسی بلند</SelectItem>
                  <SelectItem value="van">ون</SelectItem>
                  <SelectItem value="bus">اتوبوس کوچک</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="vehicleModel">مدل خودرو</Label>
              <Input
                id="vehicleModel"
                placeholder="مثال: تویوتا کرولا"
                value={formData.vehicleModel}
                onChange={(e) => setFormData((prev) => ({ ...prev, vehicleModel: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="vehicleColor">رنگ خودرو</Label>
              <Select
                value={formData.vehicleColor}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, vehicleColor: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="رنگ" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="white">سفید</SelectItem>
                  <SelectItem value="black">مشکی</SelectItem>
                  <SelectItem value="silver">نقره‌ای</SelectItem>
                  <SelectItem value="blue">آبی</SelectItem>
                  <SelectItem value="red">قرمز</SelectItem>
                  <SelectItem value="green">سبز</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>نقاط سوار شدن</CardTitle>
          <CardDescription>مکان‌هایی که مسافران می‌توانند سوار شوند</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {formData.pickupPoints.map((point, index) => (
            <div key={index} className="flex items-center space-x-2 rtl:space-x-reverse">
              <Input
                placeholder={`نقطه سوار شدن ${index + 1}`}
                value={point}
                onChange={(e) => updatePickupPoint(index, e.target.value)}
                className="flex-1"
              />
              {formData.pickupPoints.length > 1 && (
                <Button type="button" variant="outline" size="sm" onClick={() => removePickupPoint(index)}>
                  <Minus className="h-4 w-4" />
                </Button>
              )}
            </div>
          ))}
          <Button type="button" variant="outline" size="sm" onClick={addPickupPoint} className="w-full bg-transparent">
            <Plus className="h-4 w-4 ml-2" />
            افزودن نقطه جدید
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  )

  const Step4 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <Card>
        <CardHeader>
          <CardTitle>بررسی نهایی</CardTitle>
          <CardDescription>اطلاعات سفر خود را بررسی و تأیید کنید</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Route Summary */}
          <div className="flex items-center justify-center space-x-4 rtl:space-x-reverse p-4 bg-muted rounded-lg">
            <div className="text-center">
              <div className="text-lg font-semibold">{formData.from}</div>
              <div className="text-sm text-muted-foreground">مبدأ</div>
            </div>
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <div className="w-16 h-0.5 bg-border"></div>
              <Car className="h-5 w-5 text-primary" />
              <div className="w-16 h-0.5 bg-border"></div>
              <MapPin className="h-5 w-5 text-primary" />
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold">{formData.to}</div>
              <div className="text-sm text-muted-foreground">مقصد</div>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">تاریخ:</span>
                <span className="font-medium">{date ? format(date, "PPP") : "انتخاب نشده"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">ساعت:</span>
                <span className="font-medium">{formData.time || "انتخاب نشده"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">تعداد صندلی:</span>
                <span className="font-medium">{formData.seats} نفر</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">قیمت:</span>
                <span className="font-medium text-primary">{formData.price} افغانی</span>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">نوع خودرو:</span>
                <span className="font-medium">{formData.vehicleType || "انتخاب نشده"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">مدل:</span>
                <span className="font-medium">{formData.vehicleModel || "وارد نشده"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">رنگ:</span>
                <span className="font-medium">{formData.vehicleColor || "انتخاب نشده"}</span>
              </div>
            </div>
          </div>

          {/* Amenities */}
          {formData.amenities.length > 0 && (
            <div>
              <h4 className="font-medium mb-2">امکانات:</h4>
              <div className="flex flex-wrap gap-2">
                {formData.amenities.map((amenityId) => {
                  const amenity = amenities.find((a) => a.id === amenityId)
                  return amenity ? (
                    <Badge key={amenityId} variant="secondary">
                      {amenity.icon} {amenity.label}
                    </Badge>
                  ) : null
                })}
              </div>
            </div>
          )}

          {/* Description */}
          {formData.description && (
            <div>
              <h4 className="font-medium mb-2">توضیحات:</h4>
              <p className="text-muted-foreground text-sm bg-muted p-3 rounded-lg">{formData.description}</p>
            </div>
          )}

          {/* Pickup Points */}
          {formData.pickupPoints.filter((p) => p.trim()).length > 0 && (
            <div>
              <h4 className="font-medium mb-2">نقاط سوار شدن:</h4>
              <ul className="space-y-1">
                {formData.pickupPoints
                  .filter((p) => p.trim())
                  .map((point, index) => (
                    <li
                      key={index}
                      className="text-sm text-muted-foreground flex items-center space-x-2 rtl:space-x-reverse"
                    >
                      <MapPin className="h-3 w-3" />
                      <span>{point}</span>
                    </li>
                  ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3 rtl:space-x-reverse">
          <Info className="h-5 w-5 text-blue-600 mt-0.5" />
          <div className="text-sm text-blue-800">
            <p className="font-medium mb-1">نکات مهم:</p>
            <ul className="space-y-1 text-xs">
              <li>• پس از انتشار، سفر شما برای سایر کاربران قابل مشاهده خواهد بود</li>
              <li>• در صورت لغو سفر، حداقل 2 ساعت قبل از زمان حرکت اطلاع دهید</li>
              <li>• رعایت قوانین راهنمایی و رانندگی الزامی است</li>
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  )

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1 />
      case 2:
        return <Step2 />
      case 3:
        return <Step3 />
      case 4:
        return <Step4 />
      default:
        return <Step1 />
    }
  }

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.from && formData.to && date && formData.time
      case 2:
        return formData.seats && formData.price
      case 3:
        return formData.vehicleType && formData.vehicleModel && formData.vehicleColor
      case 4:
        return true
      default:
        return false
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">انتشار سفر جدید</h1>
          <p className="text-muted-foreground">سفر خود را با سایر مسافران به اشتراک بگذارید</p>
        </motion.div>

        {/* Step Indicator */}
        <StepIndicator />

        {/* Form Content */}
        <div className="mb-8">{renderStep()}</div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1))}
            disabled={currentStep === 1}
          >
            <ArrowRight className="h-4 w-4 ml-2" />
            قبلی
          </Button>

          {currentStep < 4 ? (
            <Button
              onClick={() => setCurrentStep((prev) => prev + 1)}
              disabled={!canProceed()}
              className="bg-primary hover:bg-primary/90"
            >
              <span>بعدی</span>
              <ArrowLeft className="h-4 w-4 mr-2" />
            </Button>
          ) : (
            <Button
              onClick={() => {
                // Handle form submission
                console.log("Publishing ride:", formData)
                alert("سفر شما با موفقیت منتشر شد!")
              }}
              className="bg-green-600 hover:bg-green-700"
            >
              <span>انتشار سفر</span>
              <Check className="h-4 w-4 mr-2" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
