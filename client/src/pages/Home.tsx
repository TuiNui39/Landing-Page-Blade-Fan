/**
 * Landing Page - ใบพัดลมอะไหล่ เกรด A
 * Design: Trust & Value (ความน่าเชื่อถือและคุ้มค่า)
 * 
 * Color Scheme:
 * - Primary: Royal Blue (#2563eb) - ความน่าเชื่อถือ
 * - Secondary: Golden Yellow (#eab308) - คุ้มค่า
 * - Accent: Success Green (#22c55e) - ความมั่นใจ
 * - CTA: Orange/Red gradient - Urgency
 */

import { useEffect, useRef, useState } from "react";
import { Star, Check, Truck, Shield, FileText, ChevronDown, Wind, Zap, Clock, ThumbsUp, Package, Phone, X, ShoppingCart, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// Marketplace Links - ลิงก์ร้านค้าทั้งหมด
const MARKETPLACE_LINKS = {
  shopee: [
    { name: "N&Y SmileRich (ร้านหลัก)", url: "https://shopee.co.th/product/32112521/29583660177", badge: "ร้านหลัก" },
    { name: "N&Y SmileRich (ร้าน 2)", url: "https://shopee.co.th/product/738542242/43252040945", badge: "ร้านสำรอง" },
  ],
  lazada: [
    { name: "N&Y SmileRich", url: "https://www.lazada.co.th/products/fanxx-12141618-a-i5713763330-s24363342600.html", badge: "" },
  ],
  tiktok: [
    { name: "N&Y SmileRich (ร้าน 1)", url: "https://shop.tiktok.com/view/product/1731253635589113097?region=TH&source=seller_center", badge: "ร้านหลัก" },
    { name: "N&Y SmileRich (ร้าน 2)", url: "https://shop.tiktok.com/view/product/1731253860199139267?region=TH&source=seller_center", badge: "ร้านสำรอง" },
  ],
};

// Product Data - ใช้รูปภาพใหม่
const SIZES = [
  { size: "12 นิ้ว", image: "/images/size-12.png", price: "฿68" },
  { size: "14 นิ้ว", image: "/images/size-14.png", price: "฿72" },
  { size: "16 นิ้ว", image: "/images/size-16.png", price: "฿78" },
  { size: "18 นิ้ว", image: "/images/size-18.png", price: "฿85" },
];

const COMPATIBLE_BRANDS = [
  "Hatari", "Sharp", "Mitsubishi Electric", "Wasaki", "GEO", "MD",
  "Mitsumaru", "Caribbean", "Victor", "Tiger", "Mira", "Naruto"
];

const REVIEWS = [
  { name: "คุณสมชาย", rating: 5, text: "ใบหนามาก ลมแรงกว่าเดิมเยอะ คุ้มค่ามากครับ", date: "2 วันก่อน", image: "/images/review-1.png" },
  { name: "คุณวิภา", rating: 5, text: "สั่งมาเปลี่ยนพัดลม Hatari ใส่ได้พอดีเลย ส่งไวมาก", date: "5 วันก่อน", image: "/images/review-2.png" },
  { name: "คุณประเสริฐ", rating: 5, text: "ซื้อมา 3 ใบ เปลี่ยนทั้งบ้าน ลมแรงเหมือนซื้อพัดลมใหม่", date: "1 สัปดาห์ก่อน", image: "/images/review-3.png" },
];

// Shop Selection Modal Component
function ShopModal({ isOpen, onClose, platform }: { isOpen: boolean; onClose: () => void; platform: 'shopee' | 'lazada' | 'tiktok' | null }) {
  if (!isOpen || !platform) return null;

  const platformConfig = {
    shopee: {
      name: "Shopee",
      color: "bg-gradient-to-r from-orange-500 to-red-500",
      hoverColor: "hover:from-orange-600 hover:to-red-600",
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 48 48" fill="currentColor">
          <path d="M24 4C12.954 4 4 12.954 4 24s8.954 20 20 20 20-8.954 20-20S35.046 4 24 4zm0 36c-8.822 0-16-7.178-16-16S15.178 8 24 8s16 7.178 16 16-7.178 16-16 16z"/>
          <path d="M24 12c-2.21 0-4 1.79-4 4v2h-4v4h4v10h4V22h4v-4h-4v-2c0-.55.45-1 1-1h3v-4h-3c-.34 0-.67.02-1 .05V12z"/>
        </svg>
      ),
    },
    lazada: {
      name: "Lazada",
      color: "bg-gradient-to-r from-blue-600 to-purple-600",
      hoverColor: "hover:from-blue-700 hover:to-purple-700",
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
        </svg>
      ),
    },
    tiktok: {
      name: "TikTok Shop",
      color: "bg-gradient-to-r from-gray-900 to-gray-700",
      hoverColor: "hover:from-black hover:to-gray-800",
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
        </svg>
      ),
    },
  };

  const config = platformConfig[platform];
  const links = MARKETPLACE_LINKS[platform];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className={`${config.color} text-white p-6`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {config.icon}
              <div>
                <h3 className="text-xl font-bold">เลือกร้านค้า {config.name}</h3>
                <p className="text-white/80 text-sm">กดเลือกร้านที่ต้องการสั่งซื้อ</p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        {/* Shop List */}
        <div className="p-4 space-y-3">
          {links.map((shop, index) => (
            <a
              key={index}
              href={shop.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-4 p-4 rounded-xl border-2 border-gray-100 hover:border-blue-500 hover:bg-blue-50 transition-all group`}
            >
              <div className={`w-12 h-12 ${config.color} rounded-full flex items-center justify-center text-white flex-shrink-0`}>
                <Store className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-900 group-hover:text-blue-600">{shop.name}</span>
                  {shop.badge && (
                    <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 rounded-full font-medium">
                      {shop.badge}
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-500">กดเพื่อไปที่ร้านค้า</p>
              </div>
              <ShoppingCart className="w-5 h-5 text-gray-400 group-hover:text-blue-600" />
            </a>
          ))}
        </div>
        
        {/* Footer */}
        <div className="bg-gray-50 px-4 py-3 text-center">
          <p className="text-xs text-gray-500">
            💡 ทุกร้านมีสินค้าเหมือนกัน เลือกร้านที่สะดวกได้เลย
          </p>
        </div>
      </div>
    </div>
  );
}

// Quick Buy Buttons Component
function QuickBuyButtons({ onSelectPlatform }: { onSelectPlatform: (platform: 'shopee' | 'lazada' | 'tiktok') => void }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 justify-center">
      <Button 
        onClick={() => onSelectPlatform('shopee')}
        className="btn-shopee text-lg px-8 py-4 flex items-center justify-center gap-2"
      >
        <svg className="w-5 h-5" viewBox="0 0 48 48" fill="currentColor">
          <path d="M24 4C12.954 4 4 12.954 4 24s8.954 20 20 20 20-8.954 20-20S35.046 4 24 4zm0 36c-8.822 0-16-7.178-16-16S15.178 8 24 8s16 7.178 16 16-7.178 16-16 16z"/>
        </svg>
        ซื้อที่ Shopee
        <span className="bg-white/20 text-xs px-2 py-0.5 rounded-full">2 ร้าน</span>
      </Button>
      <a href={MARKETPLACE_LINKS.lazada[0].url} target="_blank" rel="noopener noreferrer">
        <Button className="w-full sm:w-auto btn-lazada text-lg px-8 py-4 flex items-center justify-center gap-2">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
          ซื้อที่ Lazada
        </Button>
      </a>
      <Button 
        onClick={() => onSelectPlatform('tiktok')}
        className="btn-tiktok text-lg px-8 py-4 flex items-center justify-center gap-2"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
        </svg>
        ซื้อที่ TikTok
        <span className="bg-white/20 text-xs px-2 py-0.5 rounded-full">2 ร้าน</span>
      </Button>
    </div>
  );
}

export default function Home() {
  const observerRef = useRef<IntersectionObserver | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState<'shopee' | 'lazada' | 'tiktok' | null>(null);

  const openModal = (platform: 'shopee' | 'lazada' | 'tiktok') => {
    setSelectedPlatform(platform);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedPlatform(null);
  };

  useEffect(() => {
    // Scroll animation observer
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".scroll-animate").forEach((el) => {
      observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Shop Selection Modal */}
      <ShopModal isOpen={modalOpen} onClose={closeModal} platform={selectedPlatform} />

      {/* Sticky CTA Bar - Mobile */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 p-3 md:hidden">
        <div className="flex gap-2">
          <Button 
            onClick={() => openModal('shopee')}
            className="flex-1 btn-shopee text-sm py-2"
          >
            <Package className="w-4 h-4 mr-1" />
            Shopee
          </Button>
          <a href={MARKETPLACE_LINKS.lazada[0].url} target="_blank" rel="noopener noreferrer" className="flex-1">
            <Button className="w-full btn-lazada text-sm py-2">
              <Package className="w-4 h-4 mr-1" />
              Lazada
            </Button>
          </a>
          <Button 
            onClick={() => openModal('tiktok')}
            className="flex-1 btn-tiktok text-sm py-2"
          >
            <Package className="w-4 h-4 mr-1" />
            TikTok
          </Button>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white rounded-full translate-x-1/2 translate-y-1/2"></div>
        </div>
        
        <div className="container relative py-12 md:py-20">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Left: Content */}
            <div className="text-center md:text-left">
              {/* Trust Badge */}
              <div className="inline-flex items-center gap-2 bg-yellow-400 text-yellow-900 px-4 py-2 rounded-full text-sm font-semibold mb-6 animate-bounce-subtle">
                <Star className="w-4 h-4 fill-current" />
                <span>รีวิว 4.9 ดาว | ขายแล้วกว่า 5,000+ ชิ้น</span>
              </div>
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
                เปลี่ยนพัดลมเก่า<br />
                <span className="text-yellow-300">ให้ลมแรงเหมือนใหม่</span>
              </h1>
              
              <p className="text-lg md:text-xl text-blue-100 mb-6">
                ใบพัดลมเกรด A ใบหนา ทนทาน<br className="hidden md:block" />
                ลมแรงขึ้นทันที ไม่ต้องซื้อพัดลมใหม่
              </p>
              
              <div className="flex flex-wrap gap-3 justify-center md:justify-start mb-8">
                <span className="trust-badge bg-white/20 text-white border-white/30">
                  <Truck className="w-4 h-4" /> ส่งไวจากไทย
                </span>
                <span className="trust-badge bg-white/20 text-white border-white/30">
                  <Shield className="w-4 h-4" /> รับประกันสินค้า
                </span>
                <span className="trust-badge bg-white/20 text-white border-white/30">
                  <FileText className="w-4 h-4" /> ออกใบกำกับภาษีได้
                </span>
              </div>
              
              {/* Price */}
              <div className="bg-white/10 backdrop-blur rounded-xl p-4 mb-6 inline-block">
                <p className="text-sm text-blue-200 mb-1">ราคาเริ่มต้นเพียง</p>
                <p className="text-4xl md:text-5xl font-bold text-yellow-300">฿68</p>
              </div>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                <Button 
                  onClick={() => openModal('shopee')}
                  className="btn-cta animate-pulse-glow text-lg px-8 py-4 w-full sm:w-auto"
                >
                  สั่งซื้อเลย
                </Button>
                <Button 
                  variant="outline" 
                  className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-700 text-lg px-8 py-4"
                  onClick={() => scrollToSection("sizes")}
                >
                  ดูขนาดทั้งหมด
                  <ChevronDown className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </div>
            
            {/* Right: Product Image */}
            <div className="relative flex justify-center">
              <div className="relative animate-float">
                <img 
                  src="/images/hero-main.png" 
                  alt="ใบพัดลมเกรด A ใบหนา" 
                  className="w-full max-w-md drop-shadow-2xl rounded-lg"
                />
                {/* Floating badges */}
                <div className="absolute -top-4 -right-4 bg-red-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                  ขายดี!
                </div>
                <div className="absolute -bottom-4 -left-4 bg-green-500 text-white px-4 py-2 rounded-lg font-semibold text-sm shadow-lg flex items-center gap-2">
                  <Check className="w-4 h-4" /> แถมตัวล็อค
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Problem Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="scroll-animate text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              พัดลมที่บ้านมีปัญหาเหล่านี้ไหม?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              ปัญหาที่พบบ่อยในพัดลมที่ใช้มานาน
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: Wind, title: "ลมไม่แรงเหมือนเดิม", desc: "ใบพัดเก่าสึกหรอ ประสิทธิภาพลดลง" },
              { icon: Zap, title: "ใบพัดแตกหัก", desc: "พลาสติกเปราะ แตกง่าย อันตราย" },
              { icon: ThumbsUp, title: "เสียงดังน่ารำคาญ", desc: "ใบพัดไม่สมดุล ทำให้เกิดเสียงรบกวน" },
            ].map((problem, index) => (
              <Card key={index} className="scroll-animate card-hover border-red-100 bg-red-50/50" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <problem.icon className="w-8 h-8 text-red-500" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{problem.title}</h3>
                  <p className="text-gray-600 text-sm">{problem.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {/* Solution */}
          <div className="scroll-animate bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8 text-center border border-green-100">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              แค่เปลี่ยนใบพัด ไม่ต้องซื้อพัดลมใหม่!
            </h3>
            <p className="text-gray-600 max-w-xl mx-auto">
              ประหยัดเงินหลายพันบาท เพียงเปลี่ยนใบพัดใหม่ พัดลมก็กลับมาลมแรงเหมือนเดิม
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-gray-50">
        <div className="container">
          <div className="scroll-animate text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              ทำไมต้องเลือกใบพัดลมเกรด A ของเรา?
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
            {/* Image */}
            <div className="scroll-animate">
              <img 
                src="/images/benefit-thick.png" 
                alt="คุณสมบัติใบพัดลมเกรด A - ใบหนา" 
                className="w-full max-w-lg mx-auto rounded-xl shadow-lg"
              />
            </div>
            
            {/* Benefits List */}
            <div className="space-y-6">
              {[
                { icon: Shield, title: "ใบหนาเหนียว ทนทาน ไม่แตกง่าย", desc: "ผลิตจากพลาสติกเกรด A คุณภาพสูง ทนทานกว่าใบพัดทั่วไป" },
                { icon: Wind, title: "องศาใบเยื้อง กวาดลมได้แรงกว่า", desc: "ออกแบบองศาพิเศษ ช่วยให้ลมแรงขึ้นอย่างเห็นได้ชัด" },
                { icon: Clock, title: "ติดตั้งง่ายใน 1 นาที", desc: "ถอดใบเก่า ใส่ใบใหม่ ล็อคให้แน่น เสร็จ!" },
                { icon: ThumbsUp, title: "คุ้มค่ากว่าซื้อพัดลมใหม่", desc: "ราคาเริ่มต้นเพียง ฿68 ประหยัดเงินหลายพันบาท" },
              ].map((benefit, index) => (
                <div key={index} className="scroll-animate flex gap-4 items-start" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{benefit.title}</h3>
                    <p className="text-gray-600 text-sm">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Additional benefit images */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="scroll-animate">
              <img src="/images/benefit-strong.png" alt="ใบพัดแข็งแรง" className="w-full rounded-lg shadow-md" />
            </div>
            <div className="scroll-animate" style={{ animationDelay: "0.1s" }}>
              <img src="/images/benefit-wind.png" alt="ลมแรง" className="w-full rounded-lg shadow-md" />
            </div>
            <div className="scroll-animate" style={{ animationDelay: "0.2s" }}>
              <img src="/images/benefit-4.png" alt="คุณสมบัติเพิ่มเติม" className="w-full rounded-lg shadow-md" />
            </div>
            <div className="scroll-animate" style={{ animationDelay: "0.3s" }}>
              <img src="/images/review-4.png" alt="รีวิวจากลูกค้า" className="w-full rounded-lg shadow-md" />
            </div>
          </div>
        </div>
      </section>

      {/* Size Options Section */}
      <section id="sizes" className="section-padding bg-white">
        <div className="container">
          <div className="scroll-animate text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              เลือกขนาดให้พอดีกับพัดลมของคุณ
            </h2>
            <p className="text-gray-600">
              มีให้เลือก 4 ขนาด ครอบคลุมพัดลมทุกรุ่น
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
            {SIZES.map((item, index) => (
              <Card key={index} className="scroll-animate card-hover border-2 hover:border-blue-500 cursor-pointer group" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-4 text-center">
                  <div className="aspect-square bg-gray-50 rounded-lg mb-4 overflow-hidden group-hover:bg-blue-50 transition-colors">
                    <img 
                      src={item.image} 
                      alt={`ใบพัดลม ${item.size}`} 
                      className="w-full h-full object-contain p-2"
                    />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{item.size}</h3>
                  <p className="text-2xl font-bold text-red-600">{item.price}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {/* Tip */}
          <div className="scroll-animate bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-start gap-3 max-w-2xl mx-auto">
            <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-xl">💡</span>
            </div>
            <div>
              <p className="font-semibold text-yellow-800 mb-1">วิธีวัดขนาดใบพัด</p>
              <p className="text-yellow-700 text-sm">วัดจากปลายใบถึงปลายใบ (เส้นผ่านศูนย์กลาง) หรือดูจากสติกเกอร์บนตัวพัดลม</p>
            </div>
          </div>
          
          {/* CTA */}
          <div className="text-center mt-8">
            <Button 
              onClick={() => openModal('shopee')}
              className="btn-cta text-lg px-10 py-4"
            >
              เลือกซื้อตามขนาด
            </Button>
          </div>
        </div>
      </section>

      {/* Compatibility Section */}
      <section className="section-padding bg-gradient-to-br from-blue-50 to-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Images */}
            <div className="scroll-animate order-2 md:order-1 grid grid-cols-2 gap-4">
              <img 
                src="/images/compat-1.png" 
                alt="ใช้ได้กับพัดลมหลายยี่ห้อ" 
                className="w-full rounded-lg shadow-md"
              />
              <img 
                src="/images/compat-2.png" 
                alt="ใช้ได้กับพัดลมหลายยี่ห้อ" 
                className="w-full rounded-lg shadow-md"
              />
            </div>
            
            {/* Content */}
            <div className="order-1 md:order-2">
              <div className="scroll-animate">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  ใช้ได้กับพัดลมหลากหลายยี่ห้อ
                </h2>
                <p className="text-gray-600 mb-6">
                  ออกแบบมาให้เข้ากันได้กับพัดลมยี่ห้อชั้นนำ หมดกังวลเรื่องใส่ไม่ได้
                </p>
              </div>
              
              <div className="scroll-animate flex flex-wrap gap-2 mb-6">
                {COMPATIBLE_BRANDS.map((brand, index) => (
                  <span 
                    key={index} 
                    className="bg-white border border-gray-200 px-3 py-1.5 rounded-full text-sm font-medium text-gray-700 hover:border-blue-500 hover:text-blue-600 transition-colors"
                  >
                    {brand}
                  </span>
                ))}
                <span className="bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full text-sm font-medium">
                  และอีกมากมาย
                </span>
              </div>
              
              <div className="scroll-animate bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
                <Check className="w-6 h-6 text-green-600 flex-shrink-0" />
                <p className="text-green-800 font-medium">
                  หากไม่แน่ใจ แจ้งรุ่นพัดลมมาได้เลย เราช่วยเลือกให้!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="scroll-animate text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              เสียงจากลูกค้าจริง
            </h2>
            <div className="flex items-center justify-center gap-2 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
              ))}
              <span className="text-2xl font-bold text-gray-900 ml-2">4.9</span>
            </div>
            <p className="text-gray-600">จากรีวิวกว่า 500+ รายการ</p>
          </div>
          
          {/* Review Images */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="scroll-animate">
              <img src="/images/review-1.png" alt="รีวิวจากลูกค้า 1" className="w-full rounded-lg shadow-md" />
            </div>
            <div className="scroll-animate" style={{ animationDelay: "0.1s" }}>
              <img src="/images/review-2.png" alt="รีวิวจากลูกค้า 2" className="w-full rounded-lg shadow-md" />
            </div>
            <div className="scroll-animate" style={{ animationDelay: "0.2s" }}>
              <img src="/images/review-3.png" alt="รีวิวจากลูกค้า 3" className="w-full rounded-lg shadow-md" />
            </div>
            <div className="scroll-animate" style={{ animationDelay: "0.3s" }}>
              <img src="/images/review-4.png" alt="รีวิวจากลูกค้า 4" className="w-full rounded-lg shadow-md" />
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {REVIEWS.map((review, index) => (
              <Card key={index} className="scroll-animate card-hover" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4">"{review.text}"</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-gray-900">{review.name}</span>
                    <span className="text-gray-500">{review.date}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {/* Trust Factors */}
          <div className="scroll-animate grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Truck, text: "ส่งไวจากไทย", subtext: "1-3 วันถึง" },
              { icon: Shield, text: "รับประกันสินค้า", subtext: "เคลมได้ทันที" },
              { icon: FileText, text: "ออกใบกำกับภาษี", subtext: "สำหรับนิติบุคคล" },
              { icon: Phone, text: "ปรึกษาฟรี", subtext: "ตอบทุกคำถาม" },
            ].map((item, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-4 text-center">
                <item.icon className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="font-semibold text-gray-900 text-sm">{item.text}</p>
                <p className="text-gray-500 text-xs">{item.subtext}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section-padding bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 translate-y-1/2"></div>
        </div>
        
        <div className="container relative text-center">
          <div className="scroll-animate max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-4xl font-bold mb-4">
              พร้อมเปลี่ยนใบพัดแล้วหรือยัง?
            </h2>
            <p className="text-blue-100 text-lg mb-8">
              สั่งซื้อวันนี้ รับสินค้าภายใน 1-3 วัน<br />
              พร้อมแถมตัวล็อคใบพัดฟรี!
            </p>
            
            {/* Price Reminder */}
            <div className="bg-white/10 backdrop-blur rounded-xl p-6 mb-8 inline-block">
              <p className="text-blue-200 text-sm mb-1">ราคาเริ่มต้นเพียง</p>
              <p className="text-5xl font-bold text-yellow-300 mb-2">฿68</p>
              <p className="text-blue-200 text-sm">ประหยัดกว่าซื้อพัดลมใหม่หลายเท่า!</p>
            </div>
            
            {/* Platform Selection */}
            <div className="bg-white/10 backdrop-blur rounded-2xl p-6 mb-8">
              <p className="text-white font-semibold mb-4">เลือกแพลตฟอร์มที่สะดวก</p>
              <QuickBuyButtons onSelectPlatform={openModal} />
            </div>

            {/* All Shops Summary */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-white/10 rounded-xl p-4">
                <p className="text-2xl font-bold text-yellow-300">2</p>
                <p className="text-blue-200 text-sm">ร้าน Shopee</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4">
                <p className="text-2xl font-bold text-yellow-300">1</p>
                <p className="text-blue-200 text-sm">ร้าน Lazada</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4">
                <p className="text-2xl font-bold text-yellow-300">2</p>
                <p className="text-blue-200 text-sm">ร้าน TikTok</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="container text-center">
          <p className="font-semibold text-white mb-2">N&Y SmileRich Co.,Ltd</p>
          <p className="text-sm mb-4">จำหน่ายอะไหล่เครื่องใช้ไฟฟ้าคุณภาพ</p>
          <p className="text-xs">© 2024 N&Y SmileRich. All rights reserved.</p>
        </div>
      </footer>
      
      {/* Bottom padding for mobile sticky bar */}
      <div className="h-20 md:hidden"></div>
    </div>
  );
}
