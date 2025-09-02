"use client"

import { motion } from "framer-motion"
import { Car, Phone, Mail, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="bg-card border-t border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 rtl:space-x-reverse mb-4">
              <Car className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-foreground">همسفر</span>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              همسفر، پلتفرم اشتراک سفر برای ایجاد ارتباط بین مسافران و رانندگان در سراسر افغانستان. سفرهای امن، راحت و
              مقرون به صرفه را تجربه کنید.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">لینک‌های سریع</h3>
            <ul className="space-y-2">
              <li>
                <a href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  درباره ما
                </a>
              </li>
              <li>
                <a href="/how-it-works" className="text-muted-foreground hover:text-primary transition-colors">
                  نحوه کارکرد
                </a>
              </li>
              <li>
                <a href="/safety" className="text-muted-foreground hover:text-primary transition-colors">
                  ایمنی
                </a>
              </li>
              <li>
                <a href="/help" className="text-muted-foreground hover:text-primary transition-colors">
                  راهنما
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">تماس با ما</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3 rtl:space-x-reverse">
                <Phone className="h-5 w-5 text-primary" />
                <span className="text-muted-foreground">+93 70 123 4567</span>
              </li>
              <li className="flex items-center space-x-3 rtl:space-x-reverse">
                <Mail className="h-5 w-5 text-primary" />
                <span className="text-muted-foreground">info@hamsafar.af</span>
              </li>
              <li className="flex items-center space-x-3 rtl:space-x-reverse">
                <MapPin className="h-5 w-5 text-primary" />
                <span className="text-muted-foreground">کابل، افغانستان</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground">© ۱۴۰۴ همسفر. تمامی حقوق محفوظ است.</p>
          <p className="text-muted-foreground">Design & Develop by Abdul Jamil Fardin, Powered by AI</p>
        </div>
      </div>
    </motion.footer>
  )
}
