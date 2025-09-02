"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Car,
  MapPin,
  CalendarIcon,
  Star,
  Users,
  Filter,
  Search,
  ArrowUpDown,
  Phone,
  MessageCircle,
  Wifi,
  Snowflake,
  Music,
} from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import Link from "next/link"

export default function SearchPage() {
  const [searchFilters, setSearchFilters] = useState({
    from: "",
    to: "",
    date: undefined as Date | undefined,
    passengers: 1,
    priceRange: [0, 2000],
    departureTime: "any",
    amenities: [] as string[],
    sortBy: "price",
  })

  const [showFilters, setShowFilters] = useState(false)

  const cities = ["کابل", "هرات", "مزار شریف", "قندهار", "جلال آباد", "کندز", "بلخ", "بامیان"]

  const mockRides = [
    {
      id: 1,
      from: "کابل",
      to: "هرات",
      date: "1403/08/20",
      departureTime: "08:30",
      arrivalTime: "16:00",
      duration: "7.5 ساعت",
      price: 1200,
      availableSeats: 3,
      totalSeats: 4,
      driver: {
        name: "احمد رضایی",
        rating: 4.9,
        trips: 156,
        avatar: "/afghan-driver.png",
      },
      vehicle: {
        type: "تویوتا کمری",
        color: "مشکی",
        year: "2020",
      },
      amenities: ["ac", "wifi", "music"],
      pickupPoints: ["میدان هوایی کابل", "شهر نو", "کارته چهار"],
      instantBook: true,
    },
    {
      id: 2,
      from: "کابل",
      to: "هرات",
      date: "1403/08/20",
      departureTime: "14:00",
      arrivalTime: "22:30",
      duration: "8.5 ساعت",
      price: 1000,
      availableSeats: 2,
      totalSeats: 4,
      driver: {
        name: "محمد حسینی",
        rating: 4.7,
        trips: 89,
        avatar: "/afghan-driver.png",
      },
      vehicle: {
        type: "هوندا سیویک",
        color: "آبی",
        year: "2019",
      },
      amenities: ["ac", "charging"],
      pickupPoints: ["میدان شهر", "پل سرخ"],
      instantBook: false,
    },
    {
      id: 3,
      from: "کابل",
      to: "هرات",
      date: "1403/08/20",
      departureTime: "06:00",
      arrivalTime: "13:30",
      duration: "7.5 ساعت",
      price: 1400,
      availableSeats: 1,
      totalSeats: 3,
      driver: {
        name: "علی احمدی",
        rating: 5.0,
        trips: 234,
        avatar: "/afghan-driver.png",
      },
      vehicle: {
        type: "تویوتا پرادو",
        color: "سفید",
        year: "2021",
      },
      amenities: ["ac", "wifi", "music", "charging", "water"],
      pickupPoints: ["میدان هوایی کابل", "کوته سنگی", "خیرخانه"],
      instantBook: true,
    },
  ]

  const amenityIcons = {
    ac: <Snowflake className="h-4 w-4" />,
    wifi: <Wifi className="h-4 w-4" />,
    music: <Music className="h-4 w-4" />,
    charging: "🔌",
    water: "💧",
    snacks: "🍪",
  }

  const amenityLabels = {
    ac: "تهویه مطبوع",
    wifi: "اینترنت",
    music: "موسیقی",
    charging: "شارژر",
    water: "آب",
    snacks: "تنقلات",
  }

  const RideCard = ({ ride }: { ride: any }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="hover:shadow-lg transition-shadow cursor-pointer">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            {/* Route & Time */}
            <div className="flex-1">
              <div className="flex items-center space-x-4 rtl:space-x-reverse mb-2">
                <div className="text-center">
                  <div className="text-lg font-bold">{ride.departureTime}</div>
                  <div className="text-sm text-muted-foreground">{ride.from}</div>
                </div>
                <div className="flex-1 flex items-center justify-center">
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <div className="flex-1 h-0.5 bg-border"></div>
                    <Car className="h-4 w-4 text-primary" />
                    <div className="flex-1 h-0.5 bg-border"></div>
                    <MapPin className="h-4 w-4 text-primary" />
                  </div>
                  <div className="text-xs text-muted-foreground mx-2">{ride.duration}</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold">{ride.arrivalTime}</div>
                  <div className="text-sm text-muted-foreground">{ride.to}</div>
                </div>
              </div>
            </div>

            {/* Price */}
            <div className="text-left">
              <div className="text-2xl font-bold text-primary">{ride.price.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">افغانی</div>
            </div>
          </div>

          {/* Driver & Vehicle Info */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <Avatar className="h-10 w-10">
                <AvatarImage src={ride.driver.avatar || "/placeholder.svg"} />
                <AvatarFallback>{ride.driver.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <div className="font-medium">{ride.driver.name}</div>
                <div className="flex items-center space-x-2 rtl:space-x-reverse text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1 rtl:space-x-reverse">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span>{ride.driver.rating}</span>
                  </div>
                  <span>•</span>
                  <span>{ride.driver.trips} سفر</span>
                </div>
              </div>
            </div>

            <div className="text-right text-sm text-muted-foreground">
              <div>{ride.vehicle.type}</div>
              <div>
                {ride.vehicle.color} • {ride.vehicle.year}
              </div>
            </div>
          </div>

          {/* Seats & Amenities */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4 rtl:space-x-reverse">
              <div className="flex items-center space-x-1 rtl:space-x-reverse text-sm">
                <Users className="h-4 w-4" />
                <span>
                  {ride.availableSeats} از {ride.totalSeats} صندلی خالی
                </span>
              </div>

              {ride.amenities.length > 0 && (
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  {ride.amenities.slice(0, 3).map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center space-x-1 rtl:space-x-reverse text-xs text-muted-foreground"
                    >
                      {typeof amenityIcons[amenity as keyof typeof amenityIcons] === "string" ? (
                        <span>{amenityIcons[amenity as keyof typeof amenityIcons]}</span>
                      ) : (
                        amenityIcons[amenity as keyof typeof amenityIcons]
                      )}
                      <span>{amenityLabels[amenity as keyof typeof amenityLabels]}</span>
                    </div>
                  ))}
                  {ride.amenities.length > 3 && (
                    <span className="text-xs text-muted-foreground">+{ride.amenities.length - 3}</span>
                  )}
                </div>
              )}
            </div>

            {ride.instantBook && (
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                رزرو فوری
              </Badge>
            )}
          </div>

          {/* Pickup Points */}
          <div className="mb-4">
            <div className="text-sm text-muted-foreground mb-1">نقاط سوار شدن:</div>
            <div className="flex flex-wrap gap-1">
              {ride.pickupPoints.map((point: string, index: number) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {point}
                </Badge>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <Link href={`/search/${ride.id}`} className="flex-1">
              <Button className="w-full bg-primary hover:bg-primary/90">مشاهده جزئیات و رزرو</Button>
            </Link>
            <Button variant="outline" size="sm">
              <Phone className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm">
              <MessageCircle className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 rtl:space-x-reverse">
                <Search className="h-5 w-5" />
                <span>جستجوی سفر</span>
              </CardTitle>
              <CardDescription>بهترین سفر را برای خود پیدا کنید</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div className="space-y-2">
                  <Label>از شهر</Label>
                  <Select
                    value={searchFilters.from}
                    onValueChange={(value) => setSearchFilters((prev) => ({ ...prev, from: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="مبدأ" />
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
                  <Label>به شهر</Label>
                  <Select
                    value={searchFilters.to}
                    onValueChange={(value) => setSearchFilters((prev) => ({ ...prev, to: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="مقصد" />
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
                  <Label>تاریخ سفر</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !searchFilters.date && "text-muted-foreground",
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {searchFilters.date ? format(searchFilters.date, "PPP") : "انتخاب تاریخ"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={searchFilters.date}
                        onSelect={(date) => setSearchFilters((prev) => ({ ...prev, date }))}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label>تعداد مسافر</Label>
                  <Select
                    value={searchFilters.passengers.toString()}
                    onValueChange={(value) =>
                      setSearchFilters((prev) => ({ ...prev, passengers: Number.parseInt(value) }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 6].map((num) => (
                        <SelectItem key={num} value={num.toString()}>
                          {num} نفر
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center space-x-4 rtl:space-x-reverse">
                <Button className="bg-primary hover:bg-primary/90">
                  <Search className="h-4 w-4 ml-2" />
                  جستجو
                </Button>
                <Button variant="outline" onClick={() => setShowFilters(!showFilters)}>
                  <Filter className="h-4 w-4 ml-2" />
                  فیلترها
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          {showFilters && (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle>فیلترها</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Price Range */}
                  <div className="space-y-3">
                    <Label>محدوده قیمت (افغانی)</Label>
                    <Slider
                      value={searchFilters.priceRange}
                      onValueChange={(value) => setSearchFilters((prev) => ({ ...prev, priceRange: value }))}
                      max={3000}
                      min={0}
                      step={100}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>{searchFilters.priceRange[0].toLocaleString()}</span>
                      <span>{searchFilters.priceRange[1].toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Departure Time */}
                  <div className="space-y-3">
                    <Label>زمان حرکت</Label>
                    <Select
                      value={searchFilters.departureTime}
                      onValueChange={(value) => setSearchFilters((prev) => ({ ...prev, departureTime: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">هر زمان</SelectItem>
                        <SelectItem value="morning">صبح (06:00 - 12:00)</SelectItem>
                        <SelectItem value="afternoon">بعدازظهر (12:00 - 18:00)</SelectItem>
                        <SelectItem value="evening">عصر (18:00 - 24:00)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Amenities */}
                  <div className="space-y-3">
                    <Label>امکانات</Label>
                    <div className="space-y-2">
                      {Object.entries(amenityLabels).map(([key, label]) => (
                        <div key={key} className="flex items-center space-x-2 rtl:space-x-reverse">
                          <Checkbox
                            id={key}
                            checked={searchFilters.amenities.includes(key)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSearchFilters((prev) => ({
                                  ...prev,
                                  amenities: [...prev.amenities, key],
                                }))
                              } else {
                                setSearchFilters((prev) => ({
                                  ...prev,
                                  amenities: prev.amenities.filter((a) => a !== key),
                                }))
                              }
                            }}
                          />
                          <Label htmlFor={key} className="text-sm">
                            {label}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Results */}
          <div className={showFilters ? "lg:col-span-3" : "lg:col-span-4"}>
            {/* Results Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex items-center justify-between mb-6"
            >
              <div>
                <h2 className="text-xl font-semibold">{mockRides.length} سفر یافت شد</h2>
                <p className="text-muted-foreground text-sm">کابل به هرات • 1403/08/20</p>
              </div>
              <Select
                value={searchFilters.sortBy}
                onValueChange={(value) => setSearchFilters((prev) => ({ ...prev, sortBy: value }))}
              >
                <SelectTrigger className="w-48">
                  <ArrowUpDown className="h-4 w-4 ml-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="price">ارزان‌ترین</SelectItem>
                  <SelectItem value="time">زودترین</SelectItem>
                  <SelectItem value="rating">بهترین امتیاز</SelectItem>
                  <SelectItem value="duration">کوتاه‌ترین مسیر</SelectItem>
                </SelectContent>
              </Select>
            </motion.div>

            {/* Ride Cards */}
            <div className="space-y-4">
              {mockRides.map((ride, index) => (
                <motion.div
                  key={ride.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * (index + 1) }}
                >
                  <RideCard ride={ride} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
