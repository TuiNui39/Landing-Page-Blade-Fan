/**
 * Landing Page - ใบพัดลมอะไหล่ เกรด A
 * Design: Trust & Value (ความน่าเชื่อถือและคุ้มค่า)
 * 
 * Conversion Optimization:
 * - Primary CTA: Shopee ร้านหลัก (event_primary_shopee_click)
 * - Secondary CTA: Lazada, TikTok ร้านหลัก
 * - Optional CTA: ร้านสำรอง (Text links)
 * - LINE: ช่องทางช่วยตัดสินใจ (event_line_contact_click)
 */

import { useEffect, useRef } from "react";
import { Star, Check, Truck, Shield, FileText, ChevronDown, Wind, Zap, Clock, ThumbsUp, Phone, ExternalLink, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// ==========================================
// MARKETPLACE LINKS CONFIGURATION
// ==========================================
const LINKS = {
  // Primary - Shopee ร้านหลัก (Main Conversion)
  primaryShopee: "https://shopee.co.th/product/32112521/29583660177/",
  
  // Secondary - แพลตฟอร์มอื่น
  lazada: "https://www.lazada.co.th/products/fanxx-12141618-a-i5713763330-s24363342600.html",
  tiktokMain: "https://shop.tiktok.com/view/product/1731253635589113097?region=TH&source=seller_center",
  
  // Optional - ร้านสำรอง
  shopeeSecondary: "https://shopee.co.th/product/738542242/43252040945/",
  tiktokSecondary: "https://shop.tiktok.com/view/product/1731253860199139267?region=TH&source=seller_center",
  
  // LINE Official Account
  line: "https://line.me/R/ti/p/@332zhzed",
};

// ==========================================
// EVENT TRACKING FUNCTIONS
// ==========================================
const trackEvent = (eventName: string, params?: Record<string, string>) => {
  // Google Tag Manager dataLayer push
  if (typeof window !== 'undefined' && (window as any).dataLayer) {
    (window as any).dataLayer.push({
      event: eventName,
      ...params,
    });
  }
  
  // Google Analytics 4 gtag
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', eventName, params);
  }
  
  // Console log for debugging
  console.log(`[Conversion Event] ${eventName}`, params);
};

// Event handlers for each CTA type
const handlePrimaryShopeeClick = () => {
  trackEvent('event_primary_shopee_click', {
    platform: 'shopee',
    store_type: 'primary',
    conversion_type: 'primary',
  });
  window.open(LINKS.primaryShopee, '_blank');
};

const handleSecondaryLazadaClick = () => {
  trackEvent('event_secondary_lazada_click', {
    platform: 'lazada',
    store_type: 'primary',
    conversion_type: 'secondary',
  });
  window.open(LINKS.lazada, '_blank');
};

const handleSecondaryTiktokClick = () => {
  trackEvent('event_secondary_tiktok_click', {
    platform: 'tiktok',
    store_type: 'primary',
    conversion_type: 'secondary',
  });
  window.open(LINKS.tiktokMain, '_blank');
};

const handleOptionalShopee2Click = () => {
  trackEvent('event_optional_shopee2_click', {
    platform: 'shopee',
    store_type: 'secondary',
    conversion_type: 'optional',
  });
  window.open(LINKS.shopeeSecondary, '_blank');
};

const handleOptionalTiktok2Click = () => {
  trackEvent('event_optional_tiktok2_click', {
    platform: 'tiktok',
    store_type: 'secondary',
    conversion_type: 'optional',
  });
  window.open(LINKS.tiktokSecondary, '_blank');
};

// LINE Event Handler
const handleLineClick = () => {
  trackEvent('event_line_contact_click', {
    platform: 'line',
    conversion_type: 'assist',
  });
  window.open(LINKS.line, '_blank');
};

// ==========================================
// CTA COMPONENTS
// ==========================================

// Primary CTA - ปุ่มใหญ่ เด่นที่สุด สำหรับ Shopee ร้านหลัก
function PrimaryCTA({ className = "" }: { className?: string }) {
  return (
    <Button 
      onClick={handlePrimaryShopeeClick}
      className={`bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white text-lg md:text-xl font-bold px-8 md:px-12 py-5 md:py-6 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 animate-pulse-glow ${className}`}
    >
      <svg className="w-6 h-6 mr-2" viewBox="0 0 48 48" fill="currentColor">
        <path d="M24 4C12.954 4 4 12.954 4 24s8.954 20 20 20 20-8.954 20-20S35.046 4 24 4zm0 36c-8.822 0-16-7.178-16-16S15.178 8 24 8s16 7.178 16 16-7.178 16-16 16z"/>
      </svg>
      สั่งซื้อเลยที่ Shopee
    </Button>
  );
}

// Secondary CTAs - ปุ่มรอง สำหรับ Lazada และ TikTok (ลด Visual Weight)
function SecondaryCTAs({ showLabel = true }: { showLabel?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-2">
      {showLabel && (
        <p className="text-gray-400 text-xs">หรือซื้อผ่านแพลตฟอร์มอื่น</p>
      )}
      <div className="flex flex-wrap justify-center gap-2">
        <Button 
          onClick={handleSecondaryLazadaClick}
          variant="outline"
          className="border border-gray-300 text-gray-500 hover:bg-gray-50 px-4 py-2 rounded-lg text-sm font-normal h-9"
        >
          Lazada
        </Button>
        <Button 
          onClick={handleSecondaryTiktokClick}
          variant="outline"
          className="border border-gray-300 text-gray-500 hover:bg-gray-50 px-4 py-2 rounded-lg text-sm font-normal h-9"
        >
          TikTok Shop
        </Button>
      </div>
    </div>
  );
}

// LINE CTA - ช่องทางช่วยตัดสินใจ
function LineCTA({ variant = "default" }: { variant?: "default" | "hero" | "final" }) {
  if (variant === "hero") {
    return (
      <div className="flex flex-col items-center md:items-start gap-2 mt-4 bg-white/10 backdrop-blur rounded-lg p-4">
        <p className="text-white text-sm font-medium">ไม่แน่ใจรุ่นหรือขนาด? สอบถามทาง LINE ได้เลย</p>
        <button 
          onClick={handleLineClick}
          className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          แอด LINE ปรึกษาฟรี @332zhzed
        </button>
      </div>
    );
  }
  
  if (variant === "final") {
    return (
      <div className="bg-white/5 backdrop-blur rounded-lg p-4 mt-4 max-w-sm mx-auto">
        <p className="text-blue-200 text-sm mb-2">ยังไม่แน่ใจ? ปรึกษาก่อนซื้อได้</p>
        <button 
          onClick={handleLineClick}
          className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          แอด LINE ปรึกษาฟรี
        </button>
      </div>
    );
  }
  
  return (
    <button 
      onClick={handleLineClick}
      className="flex items-center gap-2 text-gray-500 hover:text-green-600 text-sm transition-colors"
    >
      <MessageCircle className="w-4 h-4" />
      <span className="underline underline-offset-2">แอด LINE ปรึกษาฟรี</span>
    </button>
  );
}

// Optional CTAs - Text links สำหรับร้านสำรอง
function OptionalCTAs() {
  return (
    <div className="text-center mt-4 pt-3 border-t border-gray-100">
      <p className="text-gray-400 text-xs mb-2">หรือเลือกซื้อจากร้านอื่น</p>
      <div className="flex flex-wrap justify-center gap-4 text-xs">
        <button 
          onClick={handleOptionalShopee2Click}
          className="text-gray-400 hover:text-orange-500 underline underline-offset-2 flex items-center gap-1 transition-colors"
        >
          Shopee ร้านที่ 2 <ExternalLink className="w-3 h-3" />
        </button>
        <button 
          onClick={handleOptionalTiktok2Click}
          className="text-gray-400 hover:text-gray-600 underline underline-offset-2 flex items-center gap-1 transition-colors"
        >
          TikTok Shop ร้านที่ 2 <ExternalLink className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}

// ==========================================
// PRODUCT DATA
// ==========================================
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
  { name: "คุณสมชาย", rating: 5, text: "ใบหนามาก ลมแรงกว่าเดิมเยอะ คุ้มค่ามากครับ", date: "2 วันก่อน" },
  { name: "คุณวิภา", rating: 5, text: "สั่งมาเปลี่ยนพัดลม Hatari ใส่ได้พอดีเลย ส่งไวมาก", date: "5 วันก่อน" },
  { name: "คุณประเสริฐ", rating: 5, text: "ซื้อมา 3 ใบ เปลี่ยนทั้งบ้าน ลมแรงเหมือนซื้อพัดลมใหม่", date: "1 สัปดาห์ก่อน" },
];

// ==========================================
// MAIN COMPONENT
// ==========================================
export default function Home() {
  const observerRef = useRef<IntersectionObserver | null>(null);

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
      {/* ==========================================
          STICKY CTA BAR - Mobile (Primary Only)
          ========================================== */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 p-3 md:hidden">
        <Button 
          onClick={handlePrimaryShopeeClick}
          className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold py-4 rounded-xl shadow-lg"
        >
          <svg className="w-5 h-5 mr-2" viewBox="0 0 48 48" fill="currentColor">
            <path d="M24 4C12.954 4 4 12.954 4 24s8.954 20 20 20 20-8.954 20-20S35.046 4 24 4zm0 36c-8.822 0-16-7.178-16-16S15.178 8 24 8s16 7.178 16 16-7.178 16-16 16z"/>
          </svg>
          สั่งซื้อเลยที่ Shopee
        </Button>
      </div>

      {/* ==========================================
          HERO SECTION - Primary CTA + LINE
          ========================================== */}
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
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 leading-tight">
                เปลี่ยนพัดลมเก่า<br />
                <span className="text-yellow-300">ให้ลมแรงเหมือนใหม่</span>
              </h1>
              
              {/* Sub-headline สำหรับ Keyword Support */}
              <p className="text-blue-200 text-base md:text-lg mb-4">
                ใบพัดลมอะไหล่ เกรด A ใบหนา สำหรับพัดลมขนาด 12–18 นิ้ว
              </p>
              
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
              
              {/* PRIMARY CTA - Hero Section */}
              <div className="flex flex-col items-center md:items-start gap-4">
                <PrimaryCTA />
                <Button 
                  variant="outline" 
                  className="bg-transparent border-2 border-white/50 text-white hover:bg-white/10 px-6 py-3"
                  onClick={() => scrollToSection("sizes")}
                >
                  ดูขนาดทั้งหมด
                  <ChevronDown className="w-5 h-5 ml-2" />
                </Button>
                
                {/* LINE CTA - ใต้ Primary CTA */}
                <LineCTA variant="hero" />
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

      {/* ==========================================
          PROBLEM SECTION - เพิ่มข้อความอธิบาย
          ========================================== */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="scroll-animate text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              พัดลมที่บ้านมีปัญหาเหล่านี้ไหม?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-2">
              ปัญหาที่พบบ่อยในพัดลมที่ใช้มานาน
            </p>
            {/* เพิ่มข้อความอธิบายสาเหตุ */}
            <p className="text-gray-500 text-sm max-w-2xl mx-auto">
              ปัญหาเหล่านี้ส่วนใหญ่มักเกิดจากใบพัดเสื่อมสภาพหรือใบพัดเสียรูป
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

      {/* ==========================================
          BENEFITS SECTION - Primary + Secondary CTAs
          ========================================== */}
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
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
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

          {/* CTA Section - Primary + Secondary (ลด Visual Weight ของ Secondary) */}
          <div className="scroll-animate bg-white rounded-2xl p-8 shadow-lg text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-6">พร้อมเปลี่ยนใบพัดแล้วหรือยัง?</h3>
            <div className="flex flex-col items-center gap-4">
              <PrimaryCTA />
              <SecondaryCTAs />
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SIZE OPTIONS SECTION - เพิ่มข้อความช่วยตัดสินใจ
          ========================================== */}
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
              <Card 
                key={index} 
                className="scroll-animate card-hover border-2 hover:border-blue-500 cursor-pointer group" 
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={handlePrimaryShopeeClick}
              >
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
          <div className="scroll-animate bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-start gap-3 max-w-2xl mx-auto mb-4">
            <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-xl">💡</span>
            </div>
            <div>
              <p className="font-semibold text-yellow-800 mb-1">วิธีวัดขนาดใบพัด</p>
              <p className="text-yellow-700 text-sm">วัดจากปลายใบถึงปลายใบ (เส้นผ่านศูนย์กลาง) หรือดูจากสติกเกอร์บนตัวพัดลม</p>
            </div>
          </div>
          
          {/* ข้อความช่วยตัดสินใจ + LINE */}
          <div className="scroll-animate text-center mb-6">
            <p className="text-gray-500 text-sm mb-2">
              ไม่แน่ใจขนาด? วัดจากใบพัดเดิม หรือทักแชทให้เราช่วยเลือกได้
            </p>
            <LineCTA />
          </div>
          
          {/* CTA - Primary Only */}
          <div className="text-center">
            <PrimaryCTA />
          </div>
        </div>
      </section>

      {/* ==========================================
          COMPATIBILITY SECTION
          ========================================== */}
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

      {/* ==========================================
          SOCIAL PROOF SECTION
          ========================================== */}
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

      {/* ==========================================
          FINAL CTA SECTION - Primary CTA + LINE
          ========================================== */}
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
            
            {/* PRIMARY CTA - Final Section */}
            <div className="flex flex-col items-center gap-4">
              <PrimaryCTA className="text-xl px-12 py-6" />
              
              {/* Secondary Options (ลด Visual Weight) */}
              <div className="flex flex-col items-center gap-2 mt-2">
                <p className="text-blue-300 text-xs">หรือซื้อผ่านแพลตฟอร์มอื่น</p>
                <div className="flex justify-center gap-2">
                  <button 
                    onClick={handleSecondaryLazadaClick}
                    className="text-blue-200 hover:text-white text-sm underline underline-offset-2 transition-colors"
                  >
                    Lazada
                  </button>
                  <span className="text-blue-400">|</span>
                  <button 
                    onClick={handleSecondaryTiktokClick}
                    className="text-blue-200 hover:text-white text-sm underline underline-offset-2 transition-colors"
                  >
                    TikTok Shop
                  </button>
                </div>
              </div>
              
              {/* LINE CTA - Final Section */}
              <LineCTA variant="final" />
              
              {/* Optional Links */}
              <div className="text-center mt-2">
                <p className="text-blue-400 text-xs mb-1">หรือเลือกซื้อจากร้านอื่น</p>
                <div className="flex justify-center gap-4 text-xs">
                  <button 
                    onClick={handleOptionalShopee2Click}
                    className="text-blue-300 hover:text-white underline underline-offset-2 transition-colors"
                  >
                    Shopee ร้านที่ 2
                  </button>
                  <button 
                    onClick={handleOptionalTiktok2Click}
                    className="text-blue-300 hover:text-white underline underline-offset-2 transition-colors"
                  >
                    TikTok Shop ร้านที่ 2
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          FOOTER
          ========================================== */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="container text-center">
          <p className="font-semibold text-white mb-2">N&Y SmileRich Co.,Ltd</p>
          <p className="text-sm mb-4">จำหน่ายอะไหล่เครื่องใช้ไฟฟ้าคุณภาพ</p>
          <div className="flex justify-center gap-4 mb-4">
            <button 
              onClick={handleLineClick}
              className="flex items-center gap-2 text-gray-400 hover:text-green-400 text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              LINE: @332zhzed
            </button>
          </div>
          <p className="text-xs">© 2024 N&Y SmileRich. All rights reserved.</p>
        </div>
      </footer>
      
      {/* Bottom padding for mobile sticky bar */}
      <div className="h-20 md:hidden"></div>
    </div>
  );
}
