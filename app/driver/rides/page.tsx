"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { MapPin, Clock, Users, Phone, MessageCircle, Filter, Search, MoreHorizontal, Edit, Trash2 } from "lucide-react"
import DriverLayout from "@/components/driver-layout"

export default function DriverRidesPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const activeRides = [
    {
      id: 1,
      from: "کابل",
      to: "هرات",
      date: "1403/08/20",
      time: "14:30",
      price: 1200,
      availableSeats: 1,
      totalSeats: 4,
      bookedSeats: 3,
      earnings: 3600,
      status: "active",
      passengers: [
        { name: "محمد احمدی", phone: "0701234567", seats: 2 },
        { name: "فاطمه رضایی", phone: "0709876543", seats: 1 },
      ],
    },
    {
      id: 2,
      from: "هرات",
      to: "کابل",
      date: "1403/08/22",
      time: "08:00",
      price: 1200,
      availableSeats: 2,
      totalSeats: 4,
      bookedSeats: 2,
      earnings: 2400,
      status: "active",
      passengers: [{ name: "علی حسینی", phone: "0702222222", seats: 2 }],
    },
  ]

  const completedRides = [
    {
      id: 3,
      from: "کابل",
      to: "مزار شریف",
      date: "1403/08/15",
      time: "09:00",
      price: 1000,
      totalSeats: 4,
      bookedSeats: 4,
      earnings: 4000,
      status: "completed",
      rating: 4.8,
      passengers: [
        { name: "حسن کریمی", phone: "0703333333", seats: 2 },
        { name: "زهرا احمدی", phone: "0704444444", seats: 2 },
      ],
    },
    {
      id: 4,
      from: "مزار شریف",
      to: "کابل",
      date: "1403/08/16",
      time: "15:30",
      price: 1000,
      totalSeats: 3,
      bookedSeats: 3,
      earnings: 3000,
      status: "completed",
      rating: 5.0,
      passengers: [
        { name: "احمد رحیمی", phone: "0705555555", seats: 1 },
        { name: "مریم حسینی", phone: "0706666666", seats: 2 },
      ],
    },
  ]

  const RideCard = ({ ride, showActions = true }: { ride: any; showActions?: boolean }) => (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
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
                <Clock className="h-4 w-4" />
                <span>
                  {ride.date} - {ride.time}
                </span>
              </div>
            </div>

            {/* Passengers */}
            <div className="space-y-2 mb-3">
              {ride.passengers.map((passenger: any, index: number) => (
                <div key={index} className="flex items-center space-x-3 rtl:space-x-reverse">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="text-xs">{passenger.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                      <span className="text-sm font-medium">{passenger.name}</span>
                      <span className="text-xs text-muted-foreground">({passenger.seats} صندلی)</span>
                    </div>
                    <div className="text-xs text-muted-foreground">{passenger.phone}</div>
                  </div>
                  <div className="flex space-x-1 rtl:space-x-reverse">
                    <Button size="sm" variant="ghost">
                      <Phone className="h-3 w-3" />
                    </Button>
                    <Button size="sm" variant="ghost">
                      <MessageCircle className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Seats Info */}
            <div className="flex items-center space-x-4 rtl:space-x-reverse text-sm text-muted-foreground">
              <div className="flex items-center space-x-1 rtl:space-x-reverse">
                <Users className="h-4 w-4" />
                <span>
                  {ride.bookedSeats} از {ride.totalSeats} صندلی رزرو شده
                </span>
              </div>
              {ride.availableSeats > 0 && <span className="text-green-600">{ride.availableSeats} صندلی خالی</span>}
            </div>
          </div>

          <div className="text-left space-y-2">
            <div className="text-xl font-bold text-primary">{ride.earnings.toLocaleString()} افغانی</div>
            <Badge
              variant={ride.status === "completed" ? "default" : "secondary"}
              className={ride.status === "completed" ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"}
            >
              {ride.status === "completed" ? "تکمیل شده" : "فعال"}
            </Badge>

            {ride.rating && (
              <div className="flex items-center space-x-1 rtl:space-x-reverse">
                <span className="text-sm">امتیاز:</span>
                <span className="text-sm font-medium">⭐ {ride.rating}</span>
              </div>
            )}
          </div>
        </div>

        {showActions && ride.status === "active" && (
          <div className="flex items-center justify-between pt-4 border-t">
            <div className="flex space-x-2 rtl:space-x-reverse">
              <Button size="sm" variant="outline">
                <Edit className="h-4 w-4 ml-1" />
                ویرایش
              </Button>
              <Button size="sm" variant="outline">
                <Users className="h-4 w-4 ml-1" />
                مسافران
              </Button>
            </div>
            <div className="flex space-x-2 rtl:space-x-reverse">
              <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                <Trash2 className="h-4 w-4 ml-1" />
                لغو
              </Button>
              <Button size="sm" variant="ghost">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )

  return (
    <DriverLayout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold text-foreground">سفرهای من</h1>
            <p className="text-muted-foreground mt-2">مدیریت سفرهای فعال و تاریخچه</p>
          </div>
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="جستجو در سفرها..."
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

        {/* Stats Cards */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{activeRides.length}</div>
                  <div className="text-sm text-muted-foreground">سفرهای فعال</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{completedRides.length}</div>
                  <div className="text-sm text-muted-foreground">سفرهای تکمیل شده</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">
                    {activeRides.reduce((sum, ride) => sum + ride.bookedSeats, 0)}
                  </div>
                  <div className="text-sm text-muted-foreground">مسافران فعال</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">
                    {(
                      activeRides.reduce((sum, ride) => sum + ride.earnings, 0) +
                      completedRides.reduce((sum, ride) => sum + ride.earnings, 0)
                    ).toLocaleString()}
                  </div>
                  <div className="text-sm text-muted-foreground">کل درآمد (افغانی)</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Tabs defaultValue="active" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 lg:w-400">
              <TabsTrigger value="active">سفرهای فعال ({activeRides.length})</TabsTrigger>
              <TabsTrigger value="completed">تکمیل شده ({completedRides.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="active" className="space-y-4">
              {activeRides.map((ride) => (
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
                  <RideCard ride={ride} showActions={false} />
                </motion.div>
              ))}
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </DriverLayout>
  )
}
