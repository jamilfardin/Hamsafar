"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, MapPin, Star, Shield, Camera, Save, Edit } from "lucide-react"
import DashboardLayout from "@/components/dashboard-layout"

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)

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
            <h1 className="text-3xl font-bold text-foreground">پروفایل من</h1>
            <p className="text-muted-foreground mt-2">مدیریت اطلاعات شخصی و تنظیمات حساب</p>
          </div>
          <Button onClick={() => setIsEditing(!isEditing)} variant={isEditing ? "default" : "outline"}>
            {isEditing ? (
              <>
                <Save className="h-4 w-4 ml-2" />
                ذخیره تغییرات
              </>
            ) : (
              <>
                <Edit className="h-4 w-4 ml-2" />
                ویرایش پروفایل
              </>
            )}
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="relative">
                    <Avatar className="h-24 w-24">
                      <AvatarImage src="/afghan-man-profile.png" />
                      <AvatarFallback className="text-lg">م.ا</AvatarFallback>
                    </Avatar>
                    {isEditing && (
                      <Button size="sm" className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full">
                        <Camera className="h-4 w-4" />
                      </Button>
                    )}
                  </div>

                  <h3 className="text-xl font-semibold mt-4">محمد احمدی</h3>
                  <p className="text-muted-foreground">مسافر تأیید شده</p>

                  <div className="flex items-center space-x-2 rtl:space-x-reverse mt-2">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">4.8</span>
                    <span className="text-muted-foreground">(24 نظر)</span>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-4">
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      <Shield className="h-3 w-3 ml-1" />
                      تأیید شده
                    </Badge>
                    <Badge variant="secondary">عضو از 1402</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Personal Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <Card>
              <CardHeader>
                <CardTitle>اطلاعات شخصی</CardTitle>
                <CardDescription>اطلاعات شخصی و تماس خود را مدیریت کنید</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">نام</Label>
                    <Input
                      id="firstName"
                      defaultValue="محمد"
                      disabled={!isEditing}
                      className={!isEditing ? "bg-muted" : ""}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">نام خانوادگی</Label>
                    <Input
                      id="lastName"
                      defaultValue="احمدی"
                      disabled={!isEditing}
                      className={!isEditing ? "bg-muted" : ""}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">آدرس ایمیل</Label>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      defaultValue="mohammad@example.com"
                      disabled={!isEditing}
                      className={`flex-1 ${!isEditing ? "bg-muted" : ""}`}
                      dir="ltr"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">شماره تلفن</Label>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <Input
                      id="phone"
                      type="tel"
                      defaultValue="0701234567"
                      disabled={!isEditing}
                      className={`flex-1 ${!isEditing ? "bg-muted" : ""}`}
                      dir="ltr"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="city">شهر</Label>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <Select disabled={!isEditing}>
                      <SelectTrigger className={`flex-1 ${!isEditing ? "bg-muted" : ""}`}>
                        <SelectValue placeholder="کابل" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="kabul">کابل</SelectItem>
                        <SelectItem value="herat">هرات</SelectItem>
                        <SelectItem value="mazar">مزار شریف</SelectItem>
                        <SelectItem value="kandahar">قندهار</SelectItem>
                        <SelectItem value="jalalabad">جلال آباد</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">درباره من</Label>
                  <Textarea
                    id="bio"
                    placeholder="کمی درباره خود بنویسید..."
                    defaultValue="مسافر منظم و علاقه‌مند به سفرهای بین شهری. همیشه سعی می‌کنم به موقع باشم و احترام متقابل را رعایت کنم."
                    disabled={!isEditing}
                    className={!isEditing ? "bg-muted" : ""}
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Statistics */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card>
            <CardHeader>
              <CardTitle>آمار سفرها</CardTitle>
              <CardDescription>خلاصه‌ای از فعالیت‌ های شما در همسفر</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">24</div>
                  <div className="text-sm text-muted-foreground">سفرهای تکمیل شده</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">4.8</div>
                  <div className="text-sm text-muted-foreground">امتیاز میانگین</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">18</div>
                  <div className="text-sm text-muted-foreground">ماه عضویت</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">12,450</div>
                  <div className="text-sm text-muted-foreground">افغانی صرفه‌جویی</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </DashboardLayout>
  )
}
