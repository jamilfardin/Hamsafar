"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Car, MapPin, Clock, Star, Calendar, Phone, MessageCircle, Filter, Search, MoreHorizontal } from "lucide-react"
import DashboardLayout from "@/components/dashboard-layout"

export default function BookingsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const upcomingRides = [
    {
      id: 1,
      from: "کابل",
      to: "جلال آباد",
      date: "1403/08/20",
      time: "09:15",
      price: "800 افغانی",
      driver: {
        name: "علی احمدی",
        rating: 4.9,
        phone: "0701234567",
        avatar: "/afghan-driver.png",
      },
      vehicle: "تویوتا کرولا - سفید",
      seats: 3,
      status: "confirmed",
    },
    {
      id: 2,
      from: "هرات",
      to: "کابل",
      date: "1403/08/25",
      time: "14:30",
      price: "1,200 افغانی",
      driver: {
        name: "حسن رضایی",
        rating: 4.7,
        phone: "0709876543",
        avatar: "/afghan-driver.png",
      },
      vehicle: "هوندا سیویک - آبی",
      seats: 2,
      status: "pending",
    },
  ]

  const completedRides = [
    {
      id: 3,
      from: "کابل",
      to: "هرات",
      date: "1403/08/15",
      time: "08:30",
      price: "1,200 افغانی",
      driver: {
        name: "احمد رضایی",
        rating: 5.0,
        phone: "0701111111",
        avatar: "/afghan-driver.png",
      },
      vehicle: "تویوتا کمری - مشکی",
      seats: 4,
      status: "completed",
      userRating: 5,
    },
    {
      id: 4,
      from: "مزار شریف",
      to: "کابل",
      date: "1403/08/12",
      time: "14:00",
      price: "950 افغانی",
      driver: {
        name: "محمد حسینی",
        rating: 4.5,
        phone: "0702222222",
        avatar: "/afghan-driver.png",
      },
      vehicle: "نیسان التیما - سفید",
      seats: 3,
      status: "completed",
      userRating: 4,
    },
  ]

  const RideCard = ({ ride, showActions = false }: { ride: any; showActions?: boolean }) => (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            {/* Route */}
            <div className="flex items-center space-x-2 rtl:space-x-reverse mb-3">
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <span className="font-semibold text-lg">{ride.from}</span>
                <div className="flex items-center space-x-1 rtl:space-x-reverse">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <div className="w-8 h-0.5 bg-border"></div>
                  <MapPin className="h-4 w-4 text-primary" />
                </div>
                <span className="font-semibold text-lg">{ride.to}</span>
              </div>
            </div>

            {/* Date & Time */}
            <div className="flex items-center space-x-4 rtl:space-x-reverse text-sm text-muted-foreground mb-3">
              <div className="flex items-center space-x-1 rtl:space-x-reverse">
                <Calendar className="h-4 w-4" />
                <span>{ride.date}</span>
              </div>
              <div className="flex items-center space-x-1 rtl:space-x-reverse">
                <Clock className="h-4 w-4" />
                <span>{ride.time}</span>
              </div>
            </div>

            {/* Driver Info */}
            <div className="flex items-center space-x-3 rtl:space-x-reverse mb-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={ride.driver.avatar || "/placeholder.svg"} />
                <AvatarFallback>{ride.driver.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{ride.driver.name}</p>
                <div className="flex items-center space-x-1 rtl:space-x-reverse">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm text-muted-foreground">{ride.driver.rating}</span>
                </div>
              </div>
            </div>

            {/* Vehicle & Seats */}
            <div className="flex items-center space-x-4 rtl:space-x-reverse text-sm text-muted-foreground">
              <div className="flex items-center space-x-1 rtl:space-x-reverse">
                <Car className="h-4 w-4" />
                <span>{ride.vehicle}</span>
              </div>
              <span>{ride.seats} صندلی</span>
            </div>
          </div>

          <div className="text-left space-y-2">
            <div className="text-xl font-bold text-primary">{ride.price}</div>
            <Badge
              variant={ride.status === "completed" ? "default" : ride.status === "confirmed" ? "secondary" : "outline"}
              className={
                ride.status === "completed"
                  ? "bg-green-100 text-green-800"
                  : ride.status === "confirmed"
                    ? "bg-blue-100 text-blue-800"
                    : ""
              }
            >
              {ride.status === "completed" ? "تکمیل شده" : ride.status === "confirmed" ? "تأیید شده" : "در انتظار"}
            </Badge>

            {ride.userRating && (
              <div className="flex items-center space-x-1 rtl:space-x-reverse">
                <span className="text-sm">امتیاز شما:</span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3 w-3 ${i < ride.userRating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {showActions && (
          <div className="flex items-center justify-between mt-4 pt-4 border-t">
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
            <Button size="sm" variant="ghost">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold text-foreground">رزروهای من</h1>
            <p className="text-muted-foreground mt-2">مدیریت سفرهای گذشته و آینده</p>
          </div>
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="جستجو در رزروها..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-10 w-64"
              />
            </div>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 ml-2" />
              فیلتر
            </Button>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Tabs defaultValue="upcoming" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 lg:w-400">
              <TabsTrigger value="upcoming">سفرهای آینده ({upcomingRides.length})</TabsTrigger>
              <TabsTrigger value="completed">سفرهای گذشته ({completedRides.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming" className="space-y-4">
              {upcomingRides.map((ride) => (
                <motion.div
                  key={ride.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <RideCard ride={ride} showActions={true} />
                </motion.div>
              ))}
            </TabsContent>

            <TabsContent value="completed" className="space-y-4">
              {completedRides.map((ride) => (
                <motion.div
                  key={ride.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <RideCard ride={ride} />
                </motion.div>
              ))}
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </DashboardLayout>
  )
}
