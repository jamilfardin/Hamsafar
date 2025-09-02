"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Shield, CheckCircle, Users } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "احمد رضایی",
    city: "کابل",
    rating: 5,
    comment: "سفر بسیار راحت و امنی داشتم. راننده بسیار مهربان و حرفه‌ای بود.",
    avatar: "/afghan-man-profile-photo.png",
  },
  {
    id: 2,
    name: "فاطمه احمدی",
    city: "هرات",
    rating: 5,
    comment: "خدمات عالی و قیمت مناسب. حتماً دوباره استفاده خواهم کرد.",
    avatar: "/afghan-woman-profile-photo.png",
  },
  {
    id: 3,
    name: "محمد حسن",
    city: "مزار شریف",
    rating: 5,
    comment: "اپلیکیشن بسیار آسان و کاربردی است. پیدا کردن سفر مناسب خیلی راحت بود.",
    avatar: "/afghan-young-man-profile-photo.png",
  },
]

const trustFeatures = [
  {
    icon: Shield,
    title: "رانندگان تأیید شده",
    description: "همه رانندگان ما هویت و مدارک خود را تأیید کرده‌اند",
  },
  {
    icon: CheckCircle,
    title: "سفرهای امن",
    description: "بیش از ۱۰۰۰ سفر موفق و بدون حادثه",
  },
  {
    icon: Users,
    title: "جامعه بزرگ",
    description: "بیش از ۵۰۰۰ کاربر فعال در سراسر افغانستان",
  },
]

export default function Testimonials() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">چرا همسفر؟</h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">امنیت و راحتی شما اولویت اول ماست</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trustFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">نظرات کاربران</h2>
          <p className="text-lg text-muted-foreground">تجربه کاربران ما از استفاده همسفر</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <img
                      src={testimonial.avatar || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full ml-4"
                    />
                    <div className="text-right">
                      <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.city}</p>
                    </div>
                  </div>

                  <div className="flex justify-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  <p className="text-muted-foreground text-center leading-relaxed">"{testimonial.comment}"</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
