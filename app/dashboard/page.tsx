"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Car, MapPin, Star, TrendingUp, Calendar, Route, Users, CreditCard, Bell } from "lucide-react"
import DashboardLayout from "@/components/dashboard-layout"

export default function DashboardPage() {
  const stats = [
    {
      title: "سفرهای انجام شده",
      value: "24",
      change: "+12%",
      icon: Route,
      color: "text-blue-600",
    },
    {
      title: "امتیاز کلی",
      value: "4.8",
      change: "+0.2",
      icon: Star,
      color: "text-yellow-600",
    },
    {
      title: "پس‌انداز ماهانه",
      value: "2,450 افغانی",
      change: "+8%",
      icon: TrendingUp,
      color: "text-green-600",
    },
    {
      title: "سفرهای آینده",
      value: "3",
      change: "جدید",
      icon: Calendar,
      color: "text-purple-600",
    },
  ]

  const recentRides = [
    {
      id: 1,
      from: "کابل",
      to: "هرات",
      date: "1403/08/15",
      time: "08:30",
      status: "completed",
      price: "1,200 افغانی",
      driver: "احمد رضایی",
      rating: 5,
    },
    {
      id: 2,
      from: "مزار شریف",
      to: "کابل",
      date: "1403/08/12",
      time: "14:00",
      status: "completed",
      price: "950 افغانی",
      driver: "محمد حسینی",
      rating: 4,
    },
    {
      id: 3,
      from: "کابل",
      to: "جلال آباد",
      date: "1403/08/20",
      time: "09:15",
      status: "upcoming",
      price: "800 افغانی",
      driver: "علی احمدی",
      rating: null,
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold text-foreground">خوش آمدید، محمد!</h1>
            <p className="text-muted-foreground mt-2">آمار و فعالیت‌های اخیر شما</p>
          </div>
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            <Button variant="outline" size="sm">
              <Bell className="h-4 w-4 ml-2" />
              اعلان‌ها
            </Button>
            <Avatar className="h-12 w-12">
              <AvatarImage src="/afghan-man-profile.png" />
              <AvatarFallback>م.ا</AvatarFallback>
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

        {/* Recent Rides */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>سفرهای اخیر</CardTitle>
                  <CardDescription>آخرین سفرهای انجام شده و آینده</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  مشاهده همه
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentRides.map((ride) => (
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
                          <span>راننده: {ride.driver}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 rtl:space-x-reverse">
                      <div className="text-right">
                        <p className="font-medium">{ride.price}</p>
                        {ride.rating && (
                          <div className="flex items-center space-x-1 rtl:space-x-reverse">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm">{ride.rating}</span>
                          </div>
                        )}
                      </div>
                      <Badge
                        variant={ride.status === "completed" ? "default" : "secondary"}
                        className={ride.status === "completed" ? "bg-green-100 text-green-800" : ""}
                      >
                        {ride.status === "completed" ? "تکمیل شده" : "آینده"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
          <Card>
            <CardHeader>
              <CardTitle>عملیات سریع</CardTitle>
              <CardDescription>دسترسی سریع به عملکردهای مهم</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button className="h-20 flex-col space-y-2 bg-transparent" variant="outline">
                  <Route className="h-6 w-6" />
                  <span>جستجوی سفر جدید</span>
                </Button>
                <Button className="h-20 flex-col space-y-2 bg-transparent" variant="outline">
                  <Users className="h-6 w-6" />
                  <span>انتشار سفر</span>
                </Button>
                <Button className="h-20 flex-col space-y-2 bg-transparent" variant="outline">
                  <CreditCard className="h-6 w-6" />
                  <span>مدیریت پرداخت</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </DashboardLayout>
  )
}
