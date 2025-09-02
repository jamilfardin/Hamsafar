"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MapPin, Calendar, Search } from "lucide-react"

export default function HeroSection() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src="/afghan-mountain-road-landscape-with-beautiful-scen.png" alt="Afghan landscape" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold text-white mb-6 text-balance"
        >
          سفر آسان بین ولایات افغانستان
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-white/90 mb-12 text-pretty"
        >
          با همسفر، سفرهای امن و راحت را تجربه کنید
        </motion.p>

        {/* Search Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-white/95 backdrop-blur rounded-2xl p-6 md:p-8 shadow-2xl max-w-3xl mx-auto"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <MapPin className="absolute right-3 top-3 h-5 w-5 text-muted-foreground" />
              <Input placeholder="مبدأ" className="pr-10 h-12 text-right" />
            </div>
            <div className="relative">
              <MapPin className="absolute right-3 top-3 h-5 w-5 text-muted-foreground" />
              <Input placeholder="مقصد" className="pr-10 h-12 text-right" />
            </div>
            <div className="relative">
              <Calendar className="absolute right-3 top-3 h-5 w-5 text-muted-foreground" />
              <Input type="date" className="pr-10 h-12 text-right" />
            </div>
            <Button
              size="lg"
              className="h-12 bg-primary hover:bg-primary/90 hover:scale-105 transition-all duration-200"
            >
              <Search className="ml-2 h-5 w-5" />
              جستجو
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
