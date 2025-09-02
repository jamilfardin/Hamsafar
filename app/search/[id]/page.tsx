"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Car, MapPin, Star, Phone, MessageCircle, Shield, ArrowLeft, Wifi, Snowflake, Music, Info } from "lucide-react"
import Link from "next/link"

export default function RideDetailsPage({ params }: { params: { id: string } }) {
  const [selectedSeats, setSelectedSeats] = useState(1)

  // Mock ride data - in real app, fetch based on params.id
  const ride = {
    id: 1,
    from: "کابل",
    to: "هرات",
    date: "1403/08/20",
    departureTime: "08:30",
    arrivalTime: "16:00",
    duration: "7.5 ساعت",
    distance: "650 کیلومتر",
    price: 1200,
    availableSeats: 3,
    totalSeats: 4,
    driver: {
      name: "احمد رضایی",
      rating: 4.9,
      trips: 156,
      joinDate: "1401",
      avatar: "/afghan-driver.png",
      phone: "0701234567",
      verified: true,
      bio: "راننده با تجربه و ایمن. همیشه سعی می‌کنم سفری راحت و خوشایند برای مسافران فراهم کنم.",
    },
    vehicle: {
      type: "تویوتا کمری",
      color: "مشکی",
      year: "2020",
      plateNumber: "123-ABC-45",
      features: ["تهویه مطبوع", "صندلی راحت", "فضای کافی برای بار"],
    },
    amenities: ["ac", "wifi", "music", "charging", "water"],
    pickupPoints: [
      { name: "میدان هوایی کابل", time: "08:30", address: "نزدیک ترمینال بین‌المللی" },
      { name: "شهر نو", time: "08:45", address: "چهارراه شهر نو" },
      { name: "کارته چهار", time: "09:00", address: "مقابل پارک شهر" },
    ],
    dropoffPoints: [
      { name: "میدان هوایی هرات", time: "15:30", address: "ترمینال داخلی" },
      { name: "مرکز شهر هرات", time: "16:00", address: "چهارراه اصلی" },
    ],
    route: [
      { city: "کابل", time: "08:30", type: "departure" },
      { city: "غزنی", time: "11:00", type: "stop", duration: "15 دقیقه" },
      { city: "قندهار", time: "13:30", type: "stop", duration: "30 دقیقه" },
      { city: "هرات", time: "16:00", type: "arrival" },
    ],
    policies: [
      "لغو رایگان تا 2 ساعت قبل از حرکت",
      "حداکثر 20 کیلوگرم بار مجاز",
      "استعمال دخانیات ممنوع",
      "رعایت احترام متقابل الزامی",
    ],
    instantBook: true,
  }

  const amenityIcons = {
    ac: { icon: <Snowflake className="h-4 w-4" />, label: "تهویه مطبوع" },
    wifi: { icon: <Wifi className="h-4 w-4" />, label: "اینترنت رایگان" },
    music: { icon: <Music className="h-4 w-4" />, label: "موسیقی" },
    charging: { icon: "🔌", label: "شارژر موبایل" },
    water: { icon: "💧", label: "آب رایگان" },
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="mb-6">
          <Link href="/search">
            <Button variant="ghost" className="hover:bg-accent/10">
              <ArrowLeft className="h-4 w-4 ml-2" />
              بازگشت به نتایج
            </Button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Route Overview */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-4 rtl:space-x-reverse">
                      <div className="text-center">
                        <div className="text-2xl font-bold">{ride.departureTime}</div>
                        <div className="text-lg font-semibold">{ride.from}</div>
                        <div className="text-sm text-muted-foreground">{ride.date}</div>
                      </div>
                      <div className="flex-1 flex items-center justify-center px-4">
                        <div className="flex items-center space-x-2 rtl:space-x-reverse w-full">
                          <div className="w-3 h-3 bg-primary rounded-full"></div>
                          <div className="flex-1 h-0.5 bg-border"></div>
                          <div className="text-center">
                            <Car className="h-6 w-6 text-primary mx-auto" />
                            <div className="text-xs text-muted-foreground mt-1">{ride.duration}</div>
                          </div>
                          <div className="flex-1 h-0.5 bg-border"></div>
                          <MapPin className="h-5 w-5 text-primary" />
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold">{ride.arrivalTime}</div>
                        <div className="text-lg font-semibold">{ride.to}</div>
                        <div className="text-sm text-muted-foreground">{ride.distance}</div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-sm text-muted-foreground">قیمت هر نفر</div>
                      <div className="text-xl font-bold text-primary">{ride.price.toLocaleString()} افغانی</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">صندلی خالی</div>
                      <div className="text-xl font-bold">
                        {ride.availableSeats} از {ride.totalSeats}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">مسافت</div>
                      <div className="text-xl font-bold">{ride.distance}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">مدت سفر</div>
                      <div className="text-xl font-bold">{ride.duration}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Driver Info */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <Card>
                <CardHeader>
                  <CardTitle>اطلاعات راننده</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-start space-x-4 rtl:space-x-reverse">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={ride.driver.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{ride.driver.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 rtl:space-x-reverse mb-2">
                        <h3 className="text-lg font-semibold">{ride.driver.name}</h3>
                        {ride.driver.verified && (
                          <Badge variant="secondary" className="bg-green-100 text-green-800">
                            <Shield className="h-3 w-3 ml-1" />
                            تأیید شده
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center space-x-4 rtl:space-x-reverse text-sm text-muted-foreground mb-3">
                        <div className="flex items-center space-x-1 rtl:space-x-reverse">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span>{ride.driver.rating} امتیاز</span>
                        </div>
                        <span>•</span>
                        <span>{ride.driver.trips} سفر</span>
                        <span>•</span>
                        <span>عضو از {ride.driver.joinDate}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">{ride.driver.bio}</p>
                      <div className="flex space-x-2 rtl:space-x-reverse">
                        <Button size="sm" variant="outline">
                          <Phone className="h-4 w-4 ml-1" />
                          تماس
                        </Button>
                        <Button size="sm" variant="outline">
                          <MessageCircle className="h-4 w-4 ml-1" />
                          پیام
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Vehicle & Amenities */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <Card>
                <CardHeader>
                  <CardTitle>خودرو و امکانات</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-4 rtl:space-x-reverse">
                    <Car className="h-8 w-8 text-primary" />
                    <div>
                      <div className="font-semibold">{ride.vehicle.type}</div>
                      <div className="text-sm text-muted-foreground">
                        {ride.vehicle.color} • {ride.vehicle.year} • {ride.vehicle.plateNumber}
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-medium mb-3">امکانات موجود</h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {ride.amenities.map((amenity) => {
                        const amenityData = amenityIcons[amenity as keyof typeof amenityIcons]
                        return (
                          <div key={amenity} className="flex items-center space-x-2 rtl:space-x-reverse">
                            {typeof amenityData.icon === "string" ? (
                              <span className="text-lg">{amenityData.icon}</span>
                            ) : (
                              amenityData.icon
                            )}
                            <span className="text-sm">{amenityData.label}</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-medium mb-2">ویژگی‌های خودرو</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {ride.vehicle.features.map((feature, index) => (
                        <li key={index}>• {feature}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Pickup & Dropoff Points */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <Card>
                <CardHeader>
                  <CardTitle>نقاط سوار و پیاده شدن</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-medium mb-3 text-green-600">نقاط سوار شدن</h4>
                    <div className="space-y-3">
                      {ride.pickupPoints.map((point, index) => (
                        <div key={index} className="flex items-center space-x-3 rtl:space-x-reverse">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <div className="flex-1">
                            <div className="font-medium">{point.name}</div>
                            <div className="text-sm text-muted-foreground">{point.address}</div>
                          </div>
                          <div className="text-sm font-medium">{point.time}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-medium mb-3 text-red-600">نقاط پیاده شدن</h4>
                    <div className="space-y-3">
                      {ride.dropoffPoints.map((point, index) => (
                        <div key={index} className="flex items-center space-x-3 rtl:space-x-reverse">
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          <div className="flex-1">
                            <div className="font-medium">{point.name}</div>
                            <div className="text-sm text-muted-foreground">{point.address}</div>
                          </div>
                          <div className="text-sm font-medium">{point.time}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Policies */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 rtl:space-x-reverse">
                    <Info className="h-5 w-5" />
                    <span>قوانین و مقررات</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    {ride.policies.map((policy, index) => (
                      <li key={index} className="flex items-start space-x-2 rtl:space-x-reverse">
                        <span className="text-primary mt-1">•</span>
                        <span>{policy}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="sticky top-8"
            >
              <Card>
                <CardHeader>
                  <CardTitle>رزرو سفر</CardTitle>
                  <CardDescription>انتخاب تعداد مسافر و تأیید رزرو</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">تعداد مسافر</label>
                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedSeats(Math.max(1, selectedSeats - 1))}
                        disabled={selectedSeats <= 1}
                      >
                        -
                      </Button>
                      <span className="w-12 text-center font-medium">{selectedSeats}</span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedSeats(Math.min(ride.availableSeats, selectedSeats + 1))}
                        disabled={selectedSeats >= ride.availableSeats}
                      >
                        +
                      </Button>
                    </div>
                    <div className="text-xs text-muted-foreground">حداکثر {ride.availableSeats} صندلی موجود</div>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>قیمت هر نفر:</span>
                      <span>{ride.price.toLocaleString()} افغانی</span>
                    </div>
                    <div className="flex justify-between">
                      <span>تعداد مسافر:</span>
                      <span>{selectedSeats} نفر</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-semibold text-lg">
                      <span>مجموع:</span>
                      <span className="text-primary">{(ride.price * selectedSeats).toLocaleString()} افغانی</span>
                    </div>
                  </div>

                  <Link href={`/booking/${ride.id}?seats=${selectedSeats}`}>
                    <Button className="w-full bg-primary hover:bg-primary/90 text-white">
                      {ride.instantBook ? "رزرو فوری" : "درخواست رزرو"}
                    </Button>
                  </Link>

                  {ride.instantBook && (
                    <div className="text-xs text-center text-muted-foreground">رزرو فوری - بلافاصله تأیید می‌شود</div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
