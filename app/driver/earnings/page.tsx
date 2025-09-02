"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TrendingUp, TrendingDown, DollarSign, Calendar, Download } from "lucide-react"
import DriverLayout from "@/components/driver-layout"

export default function DriverEarningsPage() {
  const earningsStats = [
    {
      title: "درآمد امروز",
      value: "3,600 افغانی",
      change: "+15%",
      trend: "up",
      icon: DollarSign,
    },
    {
      title: "درآمد این هفته",
      value: "18,400 افغانی",
      change: "+8%",
      trend: "up",
      icon: TrendingUp,
    },
    {
      title: "درآمد این ماه",
      value: "45,600 افغانی",
      change: "+12%",
      trend: "up",
      icon: Calendar,
    },
    {
      title: "میانگین درآمد روزانه",
      value: "2,280 افغانی",
      change: "-3%",
      trend: "down",
      icon: TrendingDown,
    },
  ]

  const recentPayments = [
    {
      id: 1,
      date: "1403/08/20",
      route: "کابل - هرات",
      passengers: 3,
      amount: 3600,
      status: "paid",
      method: "cash",
    },
    {
      id: 2,
      date: "1403/08/19",
      route: "هرات - کابل",
      passengers: 2,
      amount: 2400,
      status: "paid",
      method: "cash",
    },
    {
      id: 3,
      date: "1403/08/18",
      route: "کابل - مزار شریف",
      passengers: 4,
      amount: 4000,
      status: "pending",
      method: "cash",
    },
    {
      id: 4,
      date: "1403/08/17",
      route: "مزار شریف - کابل",
      passengers: 3,
      amount: 3000,
      status: "paid",
      method: "cash",
    },
  ]

  const monthlyBreakdown = [
    { month: "فروردین", earnings: 42300, trips: 28 },
    { month: "اردیبهشت", earnings: 38900, trips: 25 },
    { month: "خرداد", earnings: 45600, trips: 32 },
    { month: "تیر", earnings: 41200, trips: 29 },
    { month: "مرداد", earnings: 47800, trips: 35 },
    { month: "شهریور", earnings: 39400, trips: 26 },
  ]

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
            <h1 className="text-3xl font-bold text-foreground">درآمد و پرداخت</h1>
            <p className="text-muted-foreground mt-2">مدیریت درآمد و تاریخچه پرداخت‌ها</p>
          </div>
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            <Select defaultValue="thisMonth">
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">امروز</SelectItem>
                <SelectItem value="thisWeek">این هفته</SelectItem>
                <SelectItem value="thisMonth">این ماه</SelectItem>
                <SelectItem value="lastMonth">ماه گذشته</SelectItem>
                <SelectItem value="thisYear">امسال</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="h-4 w-4 ml-2" />
              دانلود گزارش
            </Button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {earningsStats.map((stat, index) => (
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
                      <p className={`text-xs mt-1 ${stat.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                        {stat.change} از دوره قبل
                      </p>
                    </div>
                    <div className="p-3 rounded-full bg-muted">
                      <stat.icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Payments */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">پرداخت‌های اخیر</h3>
                <div className="space-y-4">
                  {recentPayments.map((payment) => (
                    <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <p className="font-medium">{payment.route}</p>
                          <span
                            className={`px-2 py-1 rounded-full text-xs ${
                              payment.status === "paid"
                                ? "bg-green-100 text-green-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {payment.status === "paid" ? "پرداخت شده" : "در انتظار"}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          {payment.date} • {payment.passengers} مسافر • نقدی
                        </p>
                      </div>
                      <div className="text-left mr-4">
                        <p className="font-bold text-lg">{payment.amount.toLocaleString()} افغانی</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Monthly Breakdown */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">تفکیک ماهانه</h3>
                <div className="space-y-4">
                  {monthlyBreakdown.map((month, index) => (
                    <div
                      key={month.month}
                      className="flex items-center justify-between p-3 hover:bg-muted/50 rounded-lg transition-colors"
                    >
                      <div className="flex items-center space-x-3 rtl:space-x-reverse">
                        <div className="w-3 h-3 rounded-full bg-primary"></div>
                        <span className="font-medium">{month.month}</span>
                      </div>
                      <div className="text-left">
                        <p className="font-bold">{month.earnings.toLocaleString()} افغانی</p>
                        <p className="text-sm text-muted-foreground">{month.trips} سفر</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Earnings Chart Placeholder */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4">نمودار درآمد</h3>
              <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center">
                <p className="text-muted-foreground">نمودار درآمد ماهانه</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </DriverLayout>
  )
}
