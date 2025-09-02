"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Clock, Users } from "lucide-react"

const routes = [
  {
    id: 1,
    from: "کابل",
    to: "هرات",
    duration: "8 ساعت",
    price: "1500 افغانی",
    seats: 3,
    image: "/kabul-to-herat-highway-afghanistan.png",
  },
  {
    id: 2,
    from: "کابل",
    to: "مزار شریف",
    duration: "6 ساعت",
    price: "1200 افغانی",
    seats: 2,
    image: "/kabul-to-mazar-e-sharif-road-afghanistan.png",
  },
  {
    id: 3,
    from: "هرات",
    to: "قندهار",
    duration: "5 ساعت",
    price: "1000 افغانی",
    seats: 4,
    image: "/herat-to-kandahar-highway-afghanistan.png",
  },
]

export default function FeaturedRoutes() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">مسیرهای محبوب</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            سفرهای پرطرفدار بین شهرهای بزرگ افغانستان را کشف کنید
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {routes.map((route, index) => (
            <motion.div
              key={route.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 border-border">
                <div className="relative">
                  <img
                    src={route.image || "/placeholder.svg"}
                    alt={`${route.from} به ${route.to}`}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                    {route.price}
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                      <MapPin className="h-5 w-5 text-primary" />
                      <span className="font-semibold text-foreground">
                        {route.from} → {route.to}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                    <div className="flex items-center space-x-1 rtl:space-x-reverse">
                      <Clock className="h-4 w-4" />
                      <span>{route.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1 rtl:space-x-reverse">
                      <Users className="h-4 w-4" />
                      <span>{route.seats} صندلی باقی</span>
                    </div>
                  </div>

                  <Button className="w-full bg-primary hover:bg-primary/90">مشاهده جزئیات</Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
