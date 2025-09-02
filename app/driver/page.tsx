"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Car, Users, TrendingUp, MapPin, Star, Phone, MessageCircle, Plus, Eye } from "lucide-react"
import DriverLayout from "@/components/driver-layout"

export default function DriverDashboardPage() {
  const stats = [
    {
      title: "سفرهای امروز",
      value: "3",
      change: "+1 از دیروز",
      icon: Car,
      color: "text-blue-600",
    },
    {
      title: "درآمد این ماه",
      value: "45,600 افغانی",
      change: "+12%",
      icon: TrendingUp,
      color: "text-green-600",
    },
    {
      title: "امتیاز کلی",
      value: "4.9",
      change: "+0.1",
      icon: Star,
      color: "text-yellow-600",
    },
    {
      title: "مسافران این ماه",
      value: "127",
      change: "+23",
      icon: Users,
      color: "text-purple-600",
    },
  ]

  const upcomingRides = [
    {
      id: 1,
      from: "کابل",
      to: "هرات",
      date: "امروز",
      time: "14:30",
      passengers: [
        { name: "محمد احمدی", phone: "0701234567", seats: 2 },
        { name: "فاطمه رضایی", phone: "0709876543", seats: 1 },
      ],
      totalSeats: 3,
      earnings: 3600,
      status: "confirmed",
      pickupPoint: "میدان هوایی کابل",
    },
    {
      id: 2,
      from: "هرات",
      to: "کابل",
      date: "فردا",
      time: "08:00",
      passengers: [{ name: "علی حسینی", phone: "0702222222", seats: 2 }],
      totalSeats: 2,
      earnings: 2400,
      status: "pending",
      pickupPoint: "مرکز شهر هرات",
    },
  ]

  const recentActivity = [
    {
      type: "booking",
      message: "رزرو جدید از محمد احمدی",
      time: "30 دقیقه پیش",
      icon: Users,
    },
    {
      type: "payment",
      message: "پرداخت 3,600 افغانی دریافت شد",
      time: "2 ساعت پیش",
      icon: TrendingUp,
    },
    {
      type: "review",
      message: "امتیاز 5 ستاره از فاطمه رضایی",
      time: "4 ساعت پیش",
      icon: Star,
    },
    {
      type: "ride",
      message: "سفر کابل-مزار تکمیل شد",
      time: "6 ساعت پیش",
      icon: Car,
    },
  ]

  return (
    <DriverLayout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold text-foreground">سلام احمد!</h1>
            <p className="text-muted-foreground mt-2">آمار و فعالیت‌های امروز شما</p>
          </div>
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="h-4 w-4 ml-2" />
              سفر جدید
            </Button>
            <Avatar className="h-12 w-12">
              <AvatarImage src="/afghan-driver.png" />
              <AvatarFallback>ا.ر</AvatarFallback>
            </Avatar>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-xs text-green-600 mt-1">{stat.change}</p>
                    </div>
                    <div className={`p-3 rounded-full bg-muted ${stat.color}`}>
                      <stat.icon className="h-6 w-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Upcoming Rides */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>سفرهای آینده</CardTitle>
                  <CardDescription>سفرهای تأیید شده و در انتظار</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 ml-2" />
                  مشاهده همه
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingRides.map((ride) => (
                  <div
                    key={ride.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center space-x-4 rtl:space-x-reverse">
                      <div className="p-2 bg-primary/10 rounded-full">
                        <Car className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 rtl:space-x-reverse">
                          <span className="font-medium">{ride.from}</span>
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{ride.to}</span>
                        </div>
                        <div className="flex items-center space-x-4 rtl:space-x-reverse text-sm text-muted-foreground mt-1">
                          <span>{ride.date}</span>
                          <span>{ride.time}</span>
                          <span>{ride.totalSeats} مسافر</span>
                          <span>{ride.pickupPoint}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 rtl:space-x-reverse">
                      <div className="text-right">
                        <p className="font-medium text-primary">{ride.earnings.toLocaleString()} افغانی</p>
                        <div className="flex items-center space-x-1 rtl:space-x-reverse">
                          <Users className="h-3 w-3" />
                          <span className="text-sm text-muted-foreground">{ride.passengers.length} رزرو</span>
                        </div>
                      </div>
                      <Badge
                        variant={ride.status === "confirmed" ? "default" : "secondary"}
                        className={ride.status === "confirmed" ? "bg-green-100 text-green-800" : ""}
                      >
                        {ride.status === "confirmed" ? "تأیید شده" : "در انتظار"}
                      </Badge>
                      <div className="flex space-x-1 rtl:space-x-reverse">
                        <Button size="sm" variant="outline">
                          <Phone className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <MessageCircle className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
            <Card>
              <CardHeader>
                <CardTitle>فعالیت‌های اخیر</CardTitle>
                <CardDescription>آخرین اتفاقات حساب شما</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-center space-x-3 rtl:space-x-reverse">
                      <div className="p-2 bg-muted rounded-full">
                        <activity.icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.message}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick Actions */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
            <Card>
              <CardHeader>
                <CardTitle>عملیات سریع</CardTitle>
                <CardDescription>دسترسی سریع به عملکردهای مهم</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-3">
                  <Button
                    className="h-16 flex items-center justify-start space-x-3 rtl:space-x-reverse bg-transparent"
                    variant="outline"
                  >
                    <Plus className="h-5 w-5" />
                    <div className="text-right">
                      <div className="font-medium">انتشار سفر جدید</div>
                      <div className="text-xs text-muted-foreground">اضافه کردن مسیر جدید</div>
                    </div>
                  </Button>
                  <Button
                    className="h-16 flex items-center justify-start space-x-3 rtl:space-x-reverse bg-transparent"
                    variant="outline"
                  >
                    <Users className="h-5 w-5" />
                    <div className="text-right">
                      <div className="font-medium">مدیریت مسافران</div>
                      <div className="text-xs text-muted-foreground">مشاهده و تماس با مسافران</div>
                    </div>
                  </Button>
                  <Button
                    className="h-16 flex items-center justify-start space-x-3 rtl:space-x-reverse bg-transparent"
                    variant="outline"
                  >
                    <TrendingUp className="h-5 w-5" />
                    <div className="text-right">
                      <div className="font-medium">گزارش درآمد</div>
                      <div className="text-xs text-muted-foreground">مشاهده آمار مالی</div>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </DriverLayout>
  )
}
