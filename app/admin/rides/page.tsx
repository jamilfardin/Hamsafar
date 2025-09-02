"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Search, MoreHorizontal, Filter, MapPin, Clock, Users } from "lucide-react"
import AdminLayout from "@/components/admin-layout"

export default function AdminRidesPage() {
  const rides = [
    {
      id: 1,
      route: "کابل - هرات",
      driver: "علی احمدی",
      passengers: 3,
      maxPassengers: 4,
      price: 3600,
      status: "active",
      departureTime: "1403/08/20 - 08:00",
      estimatedArrival: "1403/08/20 - 16:00",
    },
    {
      id: 2,
      route: "هرات - کابل",
      driver: "محمد حسینی",
      passengers: 2,
      maxPassengers: 4,
      price: 3600,
      status: "completed",
      departureTime: "1403/08/19 - 09:00",
      estimatedArrival: "1403/08/19 - 17:00",
    },
    {
      id: 3,
      route: "کابل - مزار شریف",
      driver: "احمد کریمی",
      passengers: 4,
      maxPassengers: 4,
      price: 4000,
      status: "cancelled",
      departureTime: "1403/08/18 - 07:30",
      estimatedArrival: "1403/08/18 - 15:30",
    },
    {
      id: 4,
      route: "مزار شریف - کابل",
      driver: "فرید احمدی",
      passengers: 1,
      maxPassengers: 4,
      price: 4000,
      status: "pending",
      departureTime: "1403/08/21 - 10:00",
      estimatedArrival: "1403/08/21 - 18:00",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-blue-100 text-blue-800">در حال انجام</Badge>
      case "completed":
        return <Badge className="bg-green-100 text-green-800">تکمیل شده</Badge>
      case "cancelled":
        return <Badge variant="destructive">لغو شده</Badge>
      case "pending":
        return <Badge variant="secondary">در انتظار</Badge>
      default:
        return <Badge variant="outline">نامشخص</Badge>
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold text-foreground">مدیریت سفرها</h1>
            <p className="text-muted-foreground mt-2">نظارت و مدیریت تمام سفرهای پلتفرم</p>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-4 rtl:space-x-reverse">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="جستجوی سفرها..." className="pr-10" />
                </div>
                <Button variant="outline">
                  <Filter className="h-4 w-4 ml-2" />
                  فیلتر
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Rides Table */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b">
                    <tr className="text-right">
                      <th className="p-4 font-medium text-muted-foreground">مسیر</th>
                      <th className="p-4 font-medium text-muted-foreground">راننده</th>
                      <th className="p-4 font-medium text-muted-foreground">مسافران</th>
                      <th className="p-4 font-medium text-muted-foreground">قیمت</th>
                      <th className="p-4 font-medium text-muted-foreground">وضعیت</th>
                      <th className="p-4 font-medium text-muted-foreground">زمان حرکت</th>
                      <th className="p-4 font-medium text-muted-foreground">عملیات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rides.map((ride) => (
                      <tr key={ride.id} className="border-b hover:bg-muted/50 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center space-x-2 rtl:space-x-reverse">
                            <MapPin className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">{ride.route}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="font-medium">{ride.driver}</span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center space-x-2 rtl:space-x-reverse">
                            <Users className="h-4 w-4 text-muted-foreground" />
                            <span>
                              {ride.passengers}/{ride.maxPassengers}
                            </span>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="font-medium">{ride.price.toLocaleString()} افغانی</span>
                        </td>
                        <td className="p-4">{getStatusBadge(ride.status)}</td>
                        <td className="p-4">
                          <div className="flex items-center space-x-2 rtl:space-x-reverse">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">{ride.departureTime}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>مشاهده جزئیات</DropdownMenuItem>
                              <DropdownMenuItem>تماس با راننده</DropdownMenuItem>
                              <DropdownMenuItem>لغو سفر</DropdownMenuItem>
                              <DropdownMenuItem className="text-red-600">حذف</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </AdminLayout>
  )
}
