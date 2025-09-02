"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Search, MoreHorizontal, UserPlus, Filter } from "lucide-react"
import AdminLayout from "@/components/admin-layout"

export default function AdminUsersPage() {
  const users = [
    {
      id: 1,
      name: "احمد محمدی",
      email: "ahmad@example.com",
      phone: "+93 70 123 4567",
      type: "passenger",
      status: "active",
      joinDate: "1403/06/15",
      totalRides: 23,
      avatar: "/afghan-man-profile.png",
    },
    {
      id: 2,
      name: "علی احمدی",
      email: "ali@example.com",
      phone: "+93 70 234 5678",
      type: "driver",
      status: "active",
      joinDate: "1403/05/20",
      totalRides: 156,
      avatar: "/afghan-driver.png",
    },
    {
      id: 3,
      name: "فاطمه کریمی",
      email: "fatima@example.com",
      phone: "+93 70 345 6789",
      type: "passenger",
      status: "inactive",
      joinDate: "1403/07/10",
      totalRides: 8,
      avatar: null,
    },
    {
      id: 4,
      name: "محمد حسینی",
      email: "mohammad@example.com",
      phone: "+93 70 456 7890",
      type: "driver",
      status: "suspended",
      joinDate: "1403/04/25",
      totalRides: 89,
      avatar: null,
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800">فعال</Badge>
      case "inactive":
        return <Badge variant="secondary">غیرفعال</Badge>
      case "suspended":
        return <Badge variant="destructive">مسدود</Badge>
      default:
        return <Badge variant="outline">نامشخص</Badge>
    }
  }

  const getTypeBadge = (type: string) => {
    return type === "driver" ? (
      <Badge variant="outline" className="text-blue-600 border-blue-200">
        راننده
      </Badge>
    ) : (
      <Badge variant="outline" className="text-purple-600 border-purple-200">
        مسافر
      </Badge>
    )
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
            <h1 className="text-3xl font-bold text-foreground">مدیریت کاربران</h1>
            <p className="text-muted-foreground mt-2">مدیریت کاربران و رانندگان پلتفرم</p>
          </div>
          <Button>
            <UserPlus className="h-4 w-4 ml-2" />
            افزودن کاربر
          </Button>
        </motion.div>

        {/* Filters */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-4 rtl:space-x-reverse">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="جستجوی کاربران..." className="pr-10" />
                </div>
                <Button variant="outline">
                  <Filter className="h-4 w-4 ml-2" />
                  فیلتر
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Users Table */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b">
                    <tr className="text-right">
                      <th className="p-4 font-medium text-muted-foreground">کاربر</th>
                      <th className="p-4 font-medium text-muted-foreground">نوع</th>
                      <th className="p-4 font-medium text-muted-foreground">وضعیت</th>
                      <th className="p-4 font-medium text-muted-foreground">تعداد سفر</th>
                      <th className="p-4 font-medium text-muted-foreground">تاریخ عضویت</th>
                      <th className="p-4 font-medium text-muted-foreground">عملیات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-b hover:bg-muted/50 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center space-x-3 rtl:space-x-reverse">
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={user.avatar || undefined} />
                              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{user.name}</p>
                              <p className="text-sm text-muted-foreground">{user.email}</p>
                              <p className="text-sm text-muted-foreground">{user.phone}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">{getTypeBadge(user.type)}</td>
                        <td className="p-4">{getStatusBadge(user.status)}</td>
                        <td className="p-4">
                          <span className="font-medium">{user.totalRides}</span>
                        </td>
                        <td className="p-4">
                          <span className="text-sm">{user.joinDate}</span>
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
                              <DropdownMenuItem>ویرایش</DropdownMenuItem>
                              <DropdownMenuItem>مسدود کردن</DropdownMenuItem>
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
