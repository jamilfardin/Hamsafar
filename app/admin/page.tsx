"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Users, Car, DollarSign, AlertTriangle, MapPin, Activity } from "lucide-react"
import AdminLayout from "@/components/admin-layout"

export default function AdminDashboardPage() {
  const platformStats = [
    {
      title: "کل کاربران",
      value: "12,847",
      change: "+8.2%",
      trend: "up",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "رانندگان فعال",
      value: "2,156",
      change: "+12.5%",
      trend: "up",
      icon: Car,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "درآمد کل",
      value: "1,245,600 افغانی",
      change: "+15.3%",
      trend: "up",
      icon: DollarSign,
      color: "text-emerald-600",
      bgColor: "bg-emerald-100",
    },
    {
      title: "سفرهای امروز",
      value: "342",
      change: "+5.7%",
      trend: "up",
      icon: MapPin,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
  ]

  const recentActivities = [
    {
      id: 1,
      type: "new_user",
      message: "کاربر جدید احمد محمدی ثبت نام کرد",
      time: "5 دقیقه پیش",
      icon: Users,
    },
    {
      id: 2,
      type: "ride_completed",
      message: "سفر کابل - هرات با موفقیت تکمیل شد",
      time: "12 دقیقه پیش",
      icon: Car,
    },
    {
      id: 3,
      type: "payment",
      message: "پرداخت 3,600 افغانی انجام شد",
      time: "18 دقیقه پیش",
      icon: DollarSign,
    },
    {
      id: 4,
      type: "alert",
      message: "گزارش مشکل از کاربر علی احمدی",
      time: "25 دقیقه پیش",
      icon: AlertTriangle,
    },
  ]

  const topRoutes = [
    { route: "کابل - هرات", trips: 156, revenue: "187,200 افغانی" },
    { route: "هرات - کابل", trips: 142, revenue: "170,400 افغانی" },
    { route: "کابل - مزار شریف", trips: 98, revenue: "117,600 افغانی" },
    { route: "مزار شریف - کابل", trips: 87, revenue: "104,400 افغانی" },
    { route: "کابل - قندهار", trips: 76, revenue: "91,200 افغانی" },
  ]

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold text-foreground">پنل مدیریت همسفر</h1>
            <p className="text-muted-foreground mt-2">مدیریت و نظارت بر پلتفرم همسفر</p>
          </div>
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            <Select defaultValue="today">
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">امروز</SelectItem>
                <SelectItem value="week">این هفته</SelectItem>
                <SelectItem value="month">این ماه</SelectItem>
                <SelectItem value="year">امسال</SelectItem>
              </SelectContent>
            </Select>
            <Button>
              <Activity className="h-4 w-4 ml-2" />
              گزارش زنده
            </Button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {platformStats.map((stat, index) => (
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
                      <p className="text-xs mt-1 text-green-600">{stat.change} از دوره قبل</p>
                    </div>
                    <div className={`p-3 rounded-full ${stat.bgColor}`}>
                      <stat.icon className={`h-6 w-6 ${stat.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activities */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">فعالیت‌های اخیر</h3>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div
                      key={activity.id}
                      className="flex items-center space-x-3 rtl:space-x-reverse p-3 hover:bg-muted/50 rounded-lg transition-colors"
                    >
                      <div className="p-2 rounded-full bg-muted">
                        <activity.icon className="h-4 w-4 text-primary" />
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

          {/* Top Routes */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">محبوب‌ترین مسیرها</h3>
                <div className="space-y-4">
                  {topRoutes.map((route, index) => (
                    <div key={route.route} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3 rtl:space-x-reverse">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-sm font-bold text-primary">{index + 1}</span>
                        </div>
                        <div>
                          <p className="font-medium">{route.route}</p>
                          <p className="text-sm text-muted-foreground">{route.trips} سفر</p>
                        </div>
                      </div>
                      <div className="text-left">
                        <p className="font-bold">{route.revenue}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Analytics Chart Placeholder */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">آمار عملکرد</h3>
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <Button variant="outline" size="sm">
                    سفرها
                  </Button>
                  <Button variant="outline" size="sm">
                    درآمد
                  </Button>
                  <Button variant="outline" size="sm">
                    کاربران
                  </Button>
                </div>
              </div>
              <div className="h-80 bg-muted/30 rounded-lg flex items-center justify-center">
                <p className="text-muted-foreground">نمودار آمار عملکرد پلتفرم</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </AdminLayout>
  )
}
