import { useState, useEffect, useRef } from "react";
import { 
  Scissors, 
  MapPin, 
  Phone, 
  Clock, 
  Star, 
  Menu, 
  X, 
  ChevronDown, 
  MessageCircle, 
  Instagram, 
  Sparkles, 
  Smile, 
  Accessibility, 
  ArrowRight, 
  Trophy,
  CheckCircle,
  Copy,
  ChevronUp
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { 
  servicesData, 
  featuresData, 
  reviewsData, 
  faqsData, 
  workGallery 
} from "./data";

import heroImage3077 from "./assets/images/regenerated_image_1783253077266.jpg";
import heroImage3084 from "./assets/images/regenerated_image_1783253084825.jpg";
import heroImage3091 from "./assets/images/regenerated_image_1783253091758.jpg";

// Animated Counter component for Trust Bar with viewport observer
function AnimatedCounter({ target, suffix = "", duration = 1200 }: { target: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );
    if (elementRef.current) {
      observer.observe(elementRef.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;
    let start = 0;
    const end = target;
    if (start === end) return;

    // Handle float rating separately
    if (target === 4.8) {
      let current = 0;
      const step = 0.1;
      const interval = setInterval(() => {
        current += step;
        if (current >= 4.8) {
          clearInterval(interval);
          setCount(4.8);
        } else {
          setCount(parseFloat(current.toFixed(1)));
        }
      }, 30);
      return () => clearInterval(interval);
    }

    const totalMs = duration;
    const incrementTime = Math.max(Math.floor(totalMs / end), 15);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / (totalMs / incrementTime));
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [hasStarted, target, duration]);

  const displayValue = target === 4.8 ? count.toFixed(1) : count;

  return (
    <div ref={elementRef} className="font-oswald text-4xl sm:text-5xl lg:text-6xl text-gold-500 font-bold tracking-tight">
      {displayValue}
      {suffix}
    </div>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<"all" | "hair" | "beard" | "kids">("all");

  const openMap = () => {
    // Attempt to open native 2GIS app
    window.location.href = "2gis://geo/70000001041551890";
    
    // Fallback to browser version after small timeout
    setTimeout(() => {
      window.open("https://2gis.kz/aktobe/firm/70000001041551890", "_blank");
    }, 1500);
    showToast("Открываем карту 2GIS...");
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText("+77014782270");
    showToast("Номер телефона скопирован!");
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      setMobileMenuOpen(false);
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Filter services by category
  const filteredServices = servicesData.filter(service => {
    if (activeCategory === "all") return true;
    if (activeCategory === "hair") {
      return service.id === "men-cut" || service.id === "perm" || service.id === "styling" || service.id === "camouflage";
    }
    if (activeCategory === "beard") {
      return service.id === "beard" || service.id === "complex" || service.id === "camouflage";
    }
    if (activeCategory === "kids") {
      return service.id === "kids-cut";
    }
    return true;
  });

  // Get feature icon based on feature ID
  const getFeatureIcon = (id: string) => {
    switch (id) {
      case "barbers":
        return <Trophy className="w-6 h-6 text-gold-500" />;
      case "perm-spec":
        return <Sparkles className="w-6 h-6 text-gold-500" />;
      case "kids":
        return <Smile className="w-6 h-6 text-gold-500" />;
      case "access":
        return <Accessibility className="w-6 h-6 text-gold-500" />;
      default:
        return <Scissors className="w-6 h-6 text-gold-500" />;
    }
  };

  return (
    <div className="relative min-h-screen bg-deep-black text-warm-white font-sans antialiased overflow-x-hidden selection:bg-gold-500 selection:text-deep-black">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-dark-marble border border-gold-500 px-5 py-3 rounded-lg shadow-xl"
          >
            <CheckCircle className="w-5 h-5 text-gold-500 animate-pulse" />
            <span className="text-sm font-medium text-warm-white">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Luxury Background Accents */}
      <div className="absolute top-0 left-0 right-0 h-[100vh] bg-gradient-to-b from-dark-marble/20 via-deep-black to-deep-black pointer-events-none" />
      <div className="absolute top-1/4 left-[-10%] w-[50%] h-[50%] rounded-full bg-gold-900/5 blur-[150px] pointer-events-none" />
      <div className="absolute top-2/3 right-[-10%] w-[45%] h-[45%] rounded-full bg-gold-900/5 blur-[150px] pointer-events-none" />

      {/* NAVBAR */}
      <header className="sticky top-0 z-40 w-full bg-deep-black/85 backdrop-blur-md border-b border-white/5 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group focus:outline-none focus:ring-1 focus:ring-gold-500 rounded-md p-1">
            <div className="bg-gradient-to-br from-dark-marble to-deep-black p-2 rounded-lg border border-gold-500/20 group-hover:border-gold-500/50 transition-colors duration-300">
              <Scissors className="w-6 h-6 text-gold-500 transform group-hover:rotate-45 transition-transform duration-500" />
            </div>
            <div className="flex flex-col">
              <span className="font-oswald text-xl sm:text-2xl font-bold tracking-wider text-warm-white flex items-center gap-1.5 leading-none">
                СЕКТОР <span className="text-gold-500">12</span>
              </span>
              <span className="text-[9px] font-mono tracking-[0.25em] text-gray-brand uppercase mt-1 leading-none">
                barbershop aktobe
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection("services")} className="text-sm tracking-wider font-medium text-gray-brand hover:text-gold-500 transition-colors cursor-pointer py-1">
              Услуги
            </button>
            <button onClick={() => scrollToSection("gallery")} className="text-sm tracking-wider font-medium text-gray-brand hover:text-gold-500 transition-colors cursor-pointer py-1">
              Работы
            </button>
            <button onClick={() => scrollToSection("why-us")} className="text-sm tracking-wider font-medium text-gray-brand hover:text-gold-500 transition-colors cursor-pointer py-1">
              Преимущества
            </button>
            <button onClick={() => scrollToSection("reviews")} className="text-sm tracking-wider font-medium text-gray-brand hover:text-gold-500 transition-colors cursor-pointer py-1">
              Отзывы
            </button>
            <button onClick={() => scrollToSection("contacts")} className="text-sm tracking-wider font-medium text-gray-brand hover:text-gold-500 transition-colors cursor-pointer py-1">
              Контакты
            </button>
          </nav>

          {/* Header Action CTA */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={openMap}
              className="flex items-center gap-2 text-xs text-gray-brand hover:text-gold-500 transition-all border border-white/5 hover:border-gold-500/30 px-3.5 py-1.5 rounded-full bg-white/[0.02]"
              aria-label="Показать барбершоп на карте 2GIS"
            >
              <MapPin className="w-3.5 h-3.5 text-gold-500" />
              <span>12-й мкр, 19</span>
            </button>
            <a 
              href="https://wa.me/77014782270"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-deep-black font-oswald text-sm font-semibold tracking-wider uppercase px-5 py-2.5 rounded-full transition-all duration-300 shadow-md shadow-gold-500/10 hover:shadow-gold-500/20 hover:scale-[1.03] min-h-[44px]"
            >
              Записаться
            </a>
          </div>

          {/* Mobile Menu Hamburger */}
          <div className="flex md:hidden items-center gap-3">
            <a 
              href="https://wa.me/77014782270"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gold-500 text-deep-black font-oswald text-xs font-semibold tracking-wide uppercase px-3 py-1.5 rounded-full hover:bg-gold-400 active:scale-95 transition-all"
              aria-label="Записаться через WhatsApp"
            >
              Запись
            </a>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-warm-white hover:text-gold-500 transition-colors focus:outline-none min-w-[44px] min-h-[44px] flex items-center justify-center border border-white/5 rounded-lg"
              aria-label="Открыть главное меню"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-20 z-30 md:hidden bg-deep-black/95 border-b border-gold-500/10 backdrop-blur-lg py-8 px-6 shadow-2xl flex flex-col gap-6"
          >
            <div className="flex flex-col gap-4">
              <button 
                onClick={() => scrollToSection("services")} 
                className="text-left font-oswald text-lg uppercase tracking-widest text-warm-white py-2 border-b border-white/5 active:text-gold-500 transition-colors"
              >
                Услуги и цены
              </button>
              <button 
                onClick={() => scrollToSection("gallery")} 
                className="text-left font-oswald text-lg uppercase tracking-widest text-warm-white py-2 border-b border-white/5 active:text-gold-500 transition-colors"
              >
                Наши работы
              </button>
              <button 
                onClick={() => scrollToSection("why-us")} 
                className="text-left font-oswald text-lg uppercase tracking-widest text-warm-white py-2 border-b border-white/5 active:text-gold-500 transition-colors"
              >
                Преимущества
              </button>
              <button 
                onClick={() => scrollToSection("reviews")} 
                className="text-left font-oswald text-lg uppercase tracking-widest text-warm-white py-2 border-b border-white/5 active:text-gold-500 transition-colors"
              >
                Отзывы
              </button>
              <button 
                onClick={() => scrollToSection("contacts")} 
                className="text-left font-oswald text-lg uppercase tracking-widest text-warm-white py-2 border-b border-white/5 active:text-gold-500 transition-colors"
              >
                Контакты
              </button>
            </div>

            {/* Mobile Contact Block */}
            <div className="flex flex-col gap-4 pt-4">
              <button 
                onClick={openMap}
                className="flex items-center gap-3 text-sm text-gray-brand bg-white/[0.02] border border-white/5 p-3 rounded-xl hover:text-gold-500 active:bg-white/[0.05]"
              >
                <MapPin className="w-5 h-5 text-gold-500 flex-shrink-0" />
                <span className="text-left">12-й микрорайон, 19, Актобе</span>
              </button>
              
              <div className="grid grid-cols-2 gap-3">
                <a 
                  href="tel:+77014782270"
                  className="flex items-center justify-center gap-2 bg-dark-marble border border-white/5 py-3 rounded-xl font-medium text-sm text-warm-white active:bg-white/5"
                >
                  <Phone className="w-4 h-4 text-gold-500" />
                  Позвонить
                </a>
                <a 
                  href="https://instagram.com/barbershop_sector12"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-dark-marble border border-white/5 py-3 rounded-xl font-medium text-sm text-warm-white active:bg-white/5"
                >
                  <Instagram className="w-4 h-4 text-gold-500" />
                  Instagram
                </a>
              </div>

              <a 
                href="https://wa.me/77014782270"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-gold-600 to-gold-500 text-deep-black font-oswald text-base font-bold tracking-wide uppercase py-3.5 rounded-xl shadow-md"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                Записать в WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section className="relative min-h-[calc(100vh-80px)] flex items-center pt-8 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left: Content Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
            
            {/* Tagline Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 px-4 py-1.5 rounded-full mb-6"
            >
              <Sparkles className="w-4 h-4 text-gold-500" />
              <span className="text-xs uppercase tracking-widest font-semibold text-gold-500">
                Территория мужского стиля
              </span>
            </motion.div>

            {/* H1 Heading */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-oswald text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight uppercase leading-[0.9] text-warm-white"
            >
              СЕКТОР <span className="text-gold-500 block sm:inline">12</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-2xl font-oswald tracking-widest uppercase text-gold-500/90 mt-3 mb-6"
            >
              АКТОБЕ · БАРБЕРШОП
            </motion.h2>

            {/* Slogan & Intro Paragraph */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base sm:text-lg text-gray-brand leading-relaxed max-w-xl mb-8"
            >
              Профессиональный мужской уход в самом центре Актобе. Специализируемся на стильных мужских стрижках, моделировании бороды, а также являемся экспертами по <strong>трендовой мужской химзавивке</strong> и детским образам. Создаем брутальный и ухоженный стиль в премиальной атмосфере мужского клуба.
            </motion.p>

            {/* Action CTAs */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10"
            >
              <a 
                href="https://wa.me/77014782270"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-deep-black font-oswald text-base sm:text-lg font-bold tracking-wider uppercase px-8 py-4 rounded-xl transition-all duration-300 shadow-lg shadow-gold-500/15 hover:scale-[1.02] min-h-[50px]"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                Записаться в WhatsApp
              </a>
              <button 
                onClick={() => scrollToSection("gallery")}
                className="flex items-center justify-center gap-2 bg-transparent hover:bg-white/[0.03] border border-white/20 hover:border-gold-500/50 text-warm-white font-oswald text-base sm:text-lg font-medium tracking-wider uppercase px-8 py-4 rounded-xl transition-all duration-300 min-h-[50px]"
              >
                Наши работы
              </button>
            </motion.div>

            {/* Quick Trust strip */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full border-t border-white/5 pt-8"
            >
              <div>
                <span className="font-oswald text-lg text-gold-500 block font-bold leading-none">4.8 ⭐</span>
                <span className="text-[11px] uppercase tracking-wider text-gray-brand mt-1 block">Рейтинг 2GIS</span>
              </div>
              <div>
                <span className="font-oswald text-lg text-warm-white block font-bold leading-none">223+</span>
                <span className="text-[11px] uppercase tracking-wider text-gray-brand mt-1 block">Отзывов</span>
              </div>
              <div>
                <span className="font-oswald text-lg text-gold-500 block font-bold leading-none">от 3000 ₸</span>
                <span className="text-[11px] uppercase tracking-wider text-gray-brand mt-1 block">Доступная цена</span>
              </div>
              <div>
                <span className="font-oswald text-lg text-warm-white block font-bold leading-none">10:00-20:00</span>
                <span className="text-[11px] uppercase tracking-wider text-gray-brand mt-1 block">Без выходных</span>
              </div>
            </motion.div>

          </div>

          {/* Right: Floating Showcase Column */}
          <div className="lg:col-span-5 relative w-full flex flex-col justify-center items-center">
            
            {/* Desktop stack view */}
            <div className="hidden lg:block relative w-full aspect-[4/5] max-w-md mx-auto">
              
              {/* Card 1 (Back left) */}
              <motion.div 
                initial={{ opacity: 0, x: -50, rotate: -8 }}
                animate={{ opacity: 1, x: 0, rotate: -6 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                whileHover={{ rotate: -2, zIndex: 20, scale: 1.03 }}
                className="absolute left-[-20px] top-6 w-[70%] aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-dark-marble cursor-pointer"
              >
                <img 
                  src={heroImage3084} 
                  alt="Детские стрижки и завивки" 
                  className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-black/95 via-transparent to-transparent flex flex-col justify-end p-4 pointer-events-none">
                  <span className="text-xs text-gold-500 font-mono tracking-wider uppercase">Стильные кудри</span>
                  <p className="font-oswald text-sm text-warm-white uppercase tracking-wider mt-0.5">Детские стрижки</p>
                </div>
              </motion.div>

              {/* Card 2 (Back right) */}
              <motion.div 
                initial={{ opacity: 0, x: 50, rotate: 8 }}
                animate={{ opacity: 1, x: 0, rotate: 6 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                whileHover={{ rotate: 2, zIndex: 20, scale: 1.03 }}
                className="absolute right-[-20px] top-20 w-[70%] aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-dark-marble cursor-pointer"
              >
                <img 
                  src={heroImage3091} 
                  alt="Премиум химзавивка" 
                  className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-black/95 via-transparent to-transparent flex flex-col justify-end p-4 pointer-events-none">
                  <span className="text-xs text-gold-500 font-mono tracking-wider uppercase">Текстура</span>
                  <p className="font-oswald text-sm text-warm-white uppercase tracking-wider mt-0.5">Мужская химзавивка</p>
                </div>
              </motion.div>

              {/* Card 3 (Center main) */}
              <motion.div 
                initial={{ opacity: 0, y: 60, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                whileHover={{ scale: 1.05, zIndex: 25 }}
                className="absolute left-[10%] right-[10%] top-12 w-[80%] aspect-[3/4] rounded-2xl overflow-hidden border-2 border-gold-500 shadow-[0_20px_50px_rgba(0,0,0,0.8)] bg-dark-marble z-10 cursor-pointer"
              >
                <img 
                  src={heroImage3077} 
                  alt="Трендовые кудри в Актобе" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-black/95 via-deep-black/30 to-transparent flex flex-col justify-end p-5 pointer-events-none">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="bg-gold-500 text-deep-black font-mono text-[9px] font-bold px-2 py-0.5 rounded-full uppercase">
                      Топ услуга
                    </span>
                  </div>
                  <h3 className="font-oswald text-xl text-gold-500 uppercase tracking-widest font-semibold">
                    Территория Стиля
                  </h3>
                  <p className="text-xs text-gray-brand mt-0.5">
                    Стрижка и мужская завивка от сертифицированных топ-мастеров
                  </p>
                </div>
              </motion.div>

              {/* Decorative Circle Elements */}
              <div className="absolute -bottom-6 -right-6 w-24 h-24 border border-gold-500/20 rounded-full flex items-center justify-center pointer-events-none">
                <Scissors className="w-8 h-8 text-gold-500/20" />
              </div>

            </div>

            {/* Mobile swipeable horizontal scroll gallery for Hero Showcase */}
            <div className="lg:hidden w-full px-2 mt-4">
              <span className="text-xs text-gold-500 uppercase font-bold tracking-widest block text-center mb-3">
                ← Проведите пальцем, чтобы посмотреть →
              </span>
              <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-none">
                
                <div className="flex-shrink-0 w-[80%] snap-center rounded-2xl overflow-hidden border border-gold-500/50 bg-dark-marble shadow-lg">
                  <div className="aspect-[3/4] relative">
                    <img 
                      src={heroImage3077} 
                      alt="Текстурный завиток мужской" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-deep-black via-transparent to-transparent p-4 flex flex-col justify-end pointer-events-none">
                      <span className="text-gold-500 text-xs font-semibold uppercase tracking-wider">Наши работы</span>
                      <h4 className="font-oswald text-lg text-warm-white uppercase">Мужская химзавивка</h4>
                    </div>
                  </div>
                </div>

                <div className="flex-shrink-0 w-[80%] snap-center rounded-2xl overflow-hidden border border-white/10 bg-dark-marble shadow-lg">
                  <div className="aspect-[3/4] relative">
                    <img 
                      src={heroImage3091} 
                      alt="Оформление волос Актобе" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-deep-black via-transparent to-transparent p-4 flex flex-col justify-end pointer-events-none">
                      <span className="text-gold-500 text-xs font-semibold uppercase tracking-wider">Индивидуальный подход</span>
                      <h4 className="font-oswald text-lg text-warm-white uppercase">Идеальная форма кудрей</h4>
                    </div>
                  </div>
                </div>

                <div className="flex-shrink-0 w-[80%] snap-center rounded-2xl overflow-hidden border border-white/10 bg-dark-marble shadow-lg">
                  <div className="aspect-[3/4] relative">
                    <img 
                      src={heroImage3084} 
                      alt="Детские стрижки Актобе" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-deep-black via-transparent to-transparent p-4 flex flex-col justify-end pointer-events-none">
                      <span className="text-gold-500 text-xs font-semibold uppercase tracking-wider">Юные джентльмены</span>
                      <h4 className="font-oswald text-lg text-warm-white uppercase">Детская химзавивка и стрижка</h4>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 1: TRUST BAR / COUNTERS */}
      <section className="bg-dark-marble/50 border-y border-white/5 py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
            
            <div className="flex flex-col items-center">
              <AnimatedCounter target={388} suffix="+" />
              <p className="text-xs sm:text-sm uppercase tracking-widest text-gray-brand font-medium mt-2">
                Довольных оценок
              </p>
            </div>

            <div className="flex flex-col items-center">
              <AnimatedCounter target={4.8} />
              <div className="flex items-center gap-1 text-gold-500 mt-2">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-xs sm:text-sm uppercase tracking-widest text-gray-brand font-medium">
                  Рейтинг в 2GIS
                </span>
              </div>
            </div>

            <div className="flex flex-col items-center">
              <AnimatedCounter target={223} />
              <p className="text-xs sm:text-sm uppercase tracking-widest text-gray-brand font-medium mt-2">
                Реальных отзывов
              </p>
            </div>

            <div className="flex flex-col items-center">
              <AnimatedCounter target={3000} suffix=" ₸" />
              <p className="text-xs sm:text-sm uppercase tracking-widest text-gray-brand font-medium mt-2">
                Стрижка от
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: SERVICES & PRICES */}
      <section id="services" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-gold-500 font-oswald text-sm font-semibold tracking-widest uppercase block mb-3">
              Наше меню услуг
            </span>
            <h2 className="font-oswald text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-wide text-warm-white">
              УСЛУГИ И СТОИМОСТЬ
            </h2>
            <div className="w-24 h-1 bg-gold-500 mx-auto mt-4 mb-6" />
            <p className="text-gray-brand text-sm sm:text-base leading-relaxed">
              Мы используем только высококлассный мужской уход и лучшие стайлинги. Стрижка у нас — это полноценный ритуал, включающий мытье головы, уход за кожей и подбор персонального стайлинга.
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            <button 
              onClick={() => setActiveCategory("all")}
              className={`px-5 py-2.5 rounded-full font-oswald uppercase tracking-wider text-xs sm:text-sm transition-all cursor-pointer min-h-[44px] ${activeCategory === "all" ? "bg-gold-500 text-deep-black font-semibold shadow-lg" : "bg-dark-marble text-gray-brand border border-white/5 hover:border-gold-500/30"}`}
            >
              Все услуги
            </button>
            <button 
              onClick={() => setActiveCategory("hair")}
              className={`px-5 py-2.5 rounded-full font-oswald uppercase tracking-wider text-xs sm:text-sm transition-all cursor-pointer min-h-[44px] ${activeCategory === "hair" ? "bg-gold-500 text-deep-black font-semibold shadow-lg" : "bg-dark-marble text-gray-brand border border-white/5 hover:border-gold-500/30"}`}
            >
              Стрижки и химзавивка
            </button>
            <button 
              onClick={() => setActiveCategory("beard")}
              className={`px-5 py-2.5 rounded-full font-oswald uppercase tracking-wider text-xs sm:text-sm transition-all cursor-pointer min-h-[44px] ${activeCategory === "beard" ? "bg-gold-500 text-deep-black font-semibold shadow-lg" : "bg-dark-marble text-gray-brand border border-white/5 hover:border-gold-500/30"}`}
            >
              Борода и уход
            </button>
            <button 
              onClick={() => setActiveCategory("kids")}
              className={`px-5 py-2.5 rounded-full font-oswald uppercase tracking-wider text-xs sm:text-sm transition-all cursor-pointer min-h-[44px] ${activeCategory === "kids" ? "bg-gold-500 text-deep-black font-semibold shadow-lg" : "bg-dark-marble text-gray-brand border border-white/5 hover:border-gold-500/30"}`}
            >
              Детские стрижки
            </button>
          </div>

          {/* Services Grid (7 cards as requested) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredServices.map((service, index) => (
                <motion.div
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ y: -6, boxShadow: "0 10px 30px rgba(201,160,53,0.08)" }}
                  className={`relative bg-dark-marble/75 rounded-2xl border ${service.popular ? 'border-gold-500/40 shadow-[0_4px_25px_rgba(201,160,53,0.04)]' : 'border-white/5'} p-6 flex flex-col justify-between group overflow-hidden transition-all duration-300`}
                >
                  {/* Decorative background marble texturing */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/[0.01] rounded-full blur-2xl pointer-events-none" />

                  {/* Hot badge */}
                  {service.popular && (
                    <div className="absolute top-0 right-0">
                      <div className="bg-gold-500 text-deep-black font-oswald text-[9px] font-bold tracking-widest uppercase px-4 py-1 rounded-bl-xl shadow-md">
                        Рекомендуем
                      </div>
                    </div>
                  )}

                  <div>
                    {/* Header: Name and Price Badge */}
                    <div className="flex justify-between items-start gap-4 mb-4">
                      <h3 className="font-oswald text-xl sm:text-2xl uppercase tracking-wider text-warm-white group-hover:text-gold-500 transition-colors duration-300">
                        {service.name}
                      </h3>
                      <div className="bg-gold-500/15 border border-gold-500/30 px-3 py-1 rounded-lg flex-shrink-0 mt-1">
                        <span className="font-oswald text-sm sm:text-base text-gold-500 font-bold whitespace-nowrap">
                          {service.price}
                        </span>
                      </div>
                    </div>

                    {/* Duration badge */}
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-mono tracking-wider text-gray-brand uppercase bg-white/[0.03] px-2 py-1 rounded-md mb-4 border border-white/5">
                      <Clock className="w-3 h-3 text-gold-500" />
                      <span>Время: {service.duration}</span>
                    </div>

                    {/* Description text */}
                    <p className="text-xs sm:text-sm text-gray-brand/90 leading-relaxed mb-6">
                      {service.description}
                    </p>
                  </div>

                  {/* CTA Action link inside card */}
                  <div className="pt-4 border-t border-white/5 mt-auto flex items-center justify-between">
                    <span className="text-xs text-gold-500 font-mono tracking-widest uppercase group-hover:translate-x-1 transition-transform duration-300 flex items-center gap-1">
                      Выбрать <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    <a 
                      href={`https://wa.me/77014782270?text=Здравствуйте!%20Хочу%20записаться%20на%20услугу%20"${encodeURIComponent(service.name)}"`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-gray-brand hover:text-gold-500 transition-colors min-h-[44px] flex items-center"
                    >
                      Запись в WhatsApp
                    </a>
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* SECTION 3: WORK GALLERY (Masonry on desktop / swipeable scroll on mobile) */}
      <section id="gallery" className="py-24 bg-dark-marble/30 border-y border-white/5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-gold-500 font-oswald text-sm font-semibold tracking-widest uppercase block mb-3">
              Галерея мастеров
            </span>
            <h2 className="font-oswald text-4xl sm:text-5xl font-bold uppercase tracking-wide">
              НАШИ РАБОТЫ
            </h2>
            <div className="w-24 h-1 bg-gold-500 mx-auto mt-4 mb-6" />
            <p className="text-gray-brand text-sm sm:text-base">
              Оцените высокий уровень профессионализма наших барберов. Реальные фотографии клиентов Сектор 12 с мужскими завивками и модельными стрижками.
            </p>
          </div>

          {/* Grid Layout: Desktop */}
          <div className="hidden md:grid grid-cols-3 gap-6 lg:gap-8">
            {workGallery.map((work, index) => (
              <motion.div 
                key={work.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative rounded-2xl overflow-hidden border border-white/10 bg-deep-black shadow-xl aspect-[3/4]"
              >
                {/* Image */}
                <img 
                  src={work.url} 
                  alt={work.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />

                {/* Golden Frame Overlay on hover */}
                <div className="absolute inset-0 border-0 group-hover:border-[4px] border-gold-500/50 transition-all duration-300 pointer-events-none rounded-2xl" />

                {/* Black gradient mask */}
                <div className="absolute inset-0 bg-gradient-to-t from-deep-black via-deep-black/20 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-300 pointer-events-none" />

                {/* Card Content bottom */}
                <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end pointer-events-none">
                  <div className="flex items-center gap-1.5 mb-1 text-gold-500">
                    <Scissors className="w-4 h-4" />
                    <span className="text-xs font-mono tracking-widest uppercase">Сектор 12</span>
                  </div>
                  <h3 className="font-oswald text-xl uppercase tracking-wider text-warm-white">
                    {work.title}
                  </h3>
                  <p className="text-xs text-gray-brand mt-1 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    {work.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Swipeable Scroll Layout: Mobile */}
          <div className="block md:hidden">
            <span className="text-xs text-gold-500 uppercase font-bold tracking-widest block text-center mb-4">
              ← Листайте вбок для просмотра работ →
            </span>
            <div className="flex gap-4 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-none">
              {workGallery.map((work) => (
                <div 
                  key={work.id}
                  className="flex-shrink-0 w-[85%] snap-center rounded-2xl overflow-hidden border border-white/10 bg-deep-black shadow-lg"
                >
                  <div className="aspect-[3/4] relative">
                    <img 
                      src={work.url} 
                      alt={work.title} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-deep-black via-transparent to-transparent p-5 flex flex-col justify-end pointer-events-none">
                      <div className="flex items-center gap-1 mb-1 text-gold-500">
                        <Scissors className="w-3.5 h-3.5" />
                        <span className="text-[10px] tracking-widest uppercase">Сектор 12</span>
                      </div>
                      <h4 className="font-oswald text-lg text-warm-white uppercase">{work.title}</h4>
                      <p className="text-xs text-gray-brand mt-0.5">{work.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-12">
            <a 
              href="https://instagram.com/barbershop_sector12" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-dark-marble border border-gold-500/20 hover:border-gold-500/60 text-warm-white hover:text-gold-500 text-sm font-semibold tracking-wider uppercase px-6 py-3.5 rounded-xl transition-all duration-300"
            >
              <Instagram className="w-4 h-4" />
              Больше работ в Instagram
            </a>
          </div>

        </div>
      </section>

      {/* SECTION 4: WHY US (2x2 Grid mobile) */}
      <section id="why-us" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-gold-500 font-oswald text-sm font-semibold tracking-widest uppercase block mb-3">
              Почему гости выбирают нас
            </span>
            <h2 className="font-oswald text-4xl sm:text-5xl font-bold uppercase tracking-wide">
              НАШИ ПРЕИМУЩЕСТВА
            </h2>
            <div className="w-24 h-1 bg-gold-500 mx-auto mt-4 mb-6" />
          </div>

          {/* 2x2 Grid Layout (Fully responsive) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuresData.map((feature, index) => (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, borderColor: "rgba(201,160,53,0.3)" }}
                className="bg-dark-marble/60 border border-white/5 p-6 rounded-2xl flex flex-col justify-between transition-all duration-300"
              >
                <div>
                  {/* Icon Circle */}
                  <div className="bg-gold-500/10 border border-gold-500/20 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                    {getFeatureIcon(feature.id)}
                  </div>
                  
                  {/* Title */}
                  <h3 className="font-oswald text-lg sm:text-xl uppercase tracking-wider text-warm-white mb-3">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-gray-brand leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <div className="border-t border-white/5 pt-4 mt-6">
                  <span className="text-[10px] font-mono text-gold-500/60 uppercase tracking-widest">
                    Сервис высшего класса
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 5: REVIEWS (3 cards) */}
      <section id="reviews" className="py-24 bg-dark-marble/30 border-y border-white/5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-gold-500 font-oswald text-sm font-semibold tracking-widest uppercase block mb-3">
              Мнение наших гостей
            </span>
            <h2 className="font-oswald text-4xl sm:text-5xl font-bold uppercase tracking-wide">
              ОТЗЫВЫ КЛИЕНТОВ
            </h2>
            <div className="w-24 h-1 bg-gold-500 mx-auto mt-4 mb-6" />
            <p className="text-gray-brand text-sm sm:text-base">
              Мы гордимся нашим рейтингом 4.8 ⭐ и ценим обратную связь от каждого посетителя. Читайте честные отзывы о нашей работе.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {reviewsData.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-dark-marble/80 border border-white/5 rounded-2xl p-6 md:p-8 flex flex-col justify-between shadow-lg relative"
              >
                <div>
                  {/* Rating Stars */}
                  <div className="flex gap-1 text-gold-500 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-sm sm:text-base text-warm-white/90 italic leading-relaxed mb-6">
                    "{review.text}"
                  </p>
                </div>

                {/* Author Info */}
                <div className="border-t border-white/5 pt-4 flex items-center justify-between mt-auto">
                  <div>
                    <h4 className="font-oswald text-sm sm:text-base uppercase tracking-wider text-gold-500">
                      {review.author}
                    </h4>
                    <span className="text-[10px] font-mono text-gray-brand uppercase tracking-wider">
                      Услуга: {review.service}
                    </span>
                  </div>
                  <span className="text-[10px] text-gray-brand/50">
                    {review.date}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12 bg-white/[0.02] border border-white/5 rounded-2xl p-6 max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-left">
              <span className="font-oswald text-lg text-warm-white uppercase tracking-wider block">
                Понравилось у нас?
              </span>
              <span className="text-xs text-gray-brand">
                Оставьте свой отзыв в 2GIS и помогите другим сделать правильный выбор!
              </span>
            </div>
            <button 
              onClick={openMap}
              className="bg-gold-500 hover:bg-gold-400 text-deep-black font-oswald text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-lg transition-all min-h-[44px]"
            >
              Написать отзыв
            </button>
          </div>

        </div>
      </section>

      {/* SECTION 6: FAQ ACCORDION (4 questions) */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-gold-500 font-oswald text-sm font-semibold tracking-widest uppercase block mb-3">
              Есть вопросы? Отвечаем!
            </span>
            <h2 className="font-oswald text-4xl sm:text-5xl font-bold uppercase tracking-wide">
              ЧАСТО ЗАДАВАЕМЫЕ ВОПРОСЫ
            </h2>
            <div className="w-24 h-1 bg-gold-500 mx-auto mt-4 mb-6" />
          </div>

          {/* Accordion Wrapper */}
          <div className="space-y-4">
            {faqsData.map((faq) => {
              const isOpen = activeFaq === faq.id;
              return (
                <div 
                  key={faq.id} 
                  className="bg-dark-marble/50 border border-white/5 rounded-xl overflow-hidden transition-all duration-300"
                >
                  {/* Accordion Header */}
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 focus:outline-none focus:bg-white/[0.02] transition-colors min-h-[50px]"
                    aria-expanded={isOpen}
                  >
                    <span className="font-oswald text-base sm:text-lg uppercase tracking-wider text-warm-white hover:text-gold-500 transition-colors">
                      {faq.question}
                    </span>
                    <div className="flex-shrink-0 w-8 h-8 rounded-full border border-white/10 flex items-center justify-center bg-deep-black text-gold-500">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {/* Accordion Body */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-5 text-sm sm:text-base text-gray-brand leading-relaxed border-t border-white/5 pt-4 bg-deep-black/35">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* SECTION 7: CONTACT CTA WITH DEEP GOLD GRADIENT */}
      <section id="contacts" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-gold-950/40 via-dark-marble to-deep-black border border-gold-500/20 p-8 md:p-12 lg:p-16 shadow-2xl">
            
            {/* Marble background lines */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-gold-500/[0.02] rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Column: CTA Headers */}
              <div className="lg:col-span-6 text-left">
                <span className="text-gold-500 font-oswald text-sm font-semibold tracking-widest uppercase block mb-3">
                  Ждем вас в гости
                </span>
                <h2 className="font-oswald text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-wider text-warm-white leading-tight">
                  ЗАПИШИТЕСЬ <br />СЕГОДНЯ
                </h2>
                <div className="w-20 h-1 bg-gold-500 mt-4 mb-6" />
                <p className="text-gray-brand text-sm sm:text-base leading-relaxed mb-8 max-w-md">
                  Выберите удобный способ связи, чтобы подобрать идеальное время для визита. Мы гарантируем качественный результат, безупречный сервис и ароматный свежесваренный кофе для каждого гостя.
                </p>

                {/* Info List */}
                <div className="space-y-4">
                  
                  {/* Address Pin Button */}
                  <button 
                    onClick={openMap}
                    className="flex items-start gap-3 text-left hover:text-gold-500 transition-colors group focus:outline-none"
                    aria-label="Показать адрес на карте"
                  >
                    <div className="w-10 h-10 rounded-lg bg-gold-500/10 border border-gold-500/25 flex items-center justify-center flex-shrink-0 group-hover:bg-gold-500/20 transition-all">
                      <MapPin className="w-5 h-5 text-gold-500" />
                    </div>
                    <div>
                      <span className="text-xs uppercase tracking-wider text-gray-brand block">Наш Адрес</span>
                      <span className="text-sm sm:text-base font-semibold text-warm-white group-hover:text-gold-500 transition-colors">
                        12-й микрорайон, 19, Актобе
                      </span>
                    </div>
                  </button>

                  {/* Phone Button */}
                  <div className="flex items-center gap-2 group">
                    <a 
                      href="tel:+77014782270"
                      className="flex items-start gap-3 text-left hover:text-gold-500 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gold-500/10 border border-gold-500/25 flex items-center justify-center flex-shrink-0 group-hover:bg-gold-500/20 transition-all">
                        <Phone className="w-5 h-5 text-gold-500" />
                      </div>
                      <div>
                        <span className="text-xs uppercase tracking-wider text-gray-brand block">Телефон</span>
                        <span className="text-sm sm:text-base font-semibold text-warm-white group-hover:text-gold-500 transition-colors">
                          +7 (701) 478-22-70
                        </span>
                      </div>
                    </a>
                    <button 
                      onClick={handleCopyPhone}
                      className="p-1 text-gray-brand hover:text-gold-500 focus:outline-none ml-2 min-h-[44px] min-w-[44px] flex items-center justify-center"
                      title="Скопировать телефон"
                      aria-label="Скопировать номер телефона"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Hours Info */}
                  <div className="flex items-start gap-3 text-left">
                    <div className="w-10 h-10 rounded-lg bg-gold-500/10 border border-gold-500/25 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-gold-500" />
                    </div>
                    <div>
                      <span className="text-xs uppercase tracking-wider text-gray-brand block">Режим работы</span>
                      <span className="text-sm sm:text-base font-semibold text-warm-white">
                        Ежедневно с 10:00 до 20:00
                      </span>
                    </div>
                  </div>

                </div>

              </div>

              {/* Right Column: Direct Interactive CTA Links */}
              <div className="lg:col-span-6 flex flex-col gap-4">
                
                {/* Main WhatsApp booking button */}
                <a 
                  href="https://wa.me/77014782270"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 w-full bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-deep-black font-oswald text-lg font-bold tracking-wider uppercase p-6 rounded-2xl transition-all duration-300 shadow-xl shadow-gold-500/10 hover:shadow-gold-500/20 hover:scale-[1.01] min-h-[50px]"
                >
                  <span className="flex items-center gap-3">
                    <MessageCircle className="w-6 h-6 fill-current text-deep-black" />
                    Запись в WhatsApp
                  </span>
                  <ArrowRight className="w-5 h-5 text-deep-black" />
                </a>

                {/* Interactive Map card button */}
                <button 
                  onClick={openMap}
                  className="w-full text-left bg-dark-marble/80 hover:bg-dark-marble border border-white/5 hover:border-gold-500/30 p-6 rounded-2xl transition-all duration-300 flex items-center justify-between group cursor-pointer min-h-[50px]"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-gold-500" />
                    </div>
                    <div>
                      <span className="font-oswald text-base uppercase tracking-wider text-warm-white group-hover:text-gold-500 transition-colors block">
                        Адрес на карте 2GIS
                      </span>
                      <span className="text-xs text-gray-brand">
                        Проложить удобный маршрут к нам
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-brand group-hover:text-gold-500 group-hover:translate-x-1 transition-all" />
                </button>

                {/* Instagram feed shortcut */}
                <a 
                  href="https://instagram.com/barbershop_sector12"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-left bg-dark-marble/80 hover:bg-dark-marble border border-white/5 hover:border-gold-500/30 p-6 rounded-2xl transition-all duration-300 flex items-center justify-between group min-h-[50px]"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center">
                      <Instagram className="w-6 h-6 text-gold-500" />
                    </div>
                    <div>
                      <span className="font-oswald text-base uppercase tracking-wider text-warm-white group-hover:text-gold-500 transition-colors block">
                        Наш Instagram
                      </span>
                      <span className="text-xs text-gray-brand">
                        @barbershop_sector12
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-brand group-hover:text-gold-500 group-hover:translate-x-1 transition-all" />
                </a>

              </div>

            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-deep-black border-t border-white/5 pt-16 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12 items-start">
            
            {/* Brand column */}
            <div className="md:col-span-5 flex flex-col items-start text-left">
              <a href="#" className="flex items-center gap-3 mb-4">
                <div className="bg-dark-marble p-2 rounded-lg border border-gold-500/35">
                  <Scissors className="w-5 h-5 text-gold-500" />
                </div>
                <span className="font-oswald text-xl font-bold tracking-wider text-warm-white">
                  СЕКТОР <span className="text-gold-500">12</span>
                </span>
              </a>
              <p className="text-xs sm:text-sm text-gray-brand leading-relaxed max-w-sm mb-6">
                Премиальный барбершоп в Актобе — территория, созданная мужчинами для мужчин. Мы ценим традиции классического бритья и идем в ногу со временем, предлагая трендовые современные услуги.
              </p>
              
              {/* Social icons */}
              <div className="flex items-center gap-3">
                <a 
                  href="https://instagram.com/barbershop_sector12" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-dark-marble hover:bg-gold-500 border border-white/5 hover:border-gold-500 flex items-center justify-center text-warm-white hover:text-deep-black transition-all"
                  aria-label="Перейти на страницу Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="https://wa.me/77014782270" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-dark-marble hover:bg-gold-500 border border-white/5 hover:border-gold-500 flex items-center justify-center text-warm-white hover:text-deep-black transition-all"
                  aria-label="Написать нам в WhatsApp"
                >
                  <MessageCircle className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Hours column */}
            <div className="md:col-span-3 text-left">
              <h3 className="font-oswald text-sm uppercase tracking-widest text-gold-500 font-bold mb-4">
                Режим работы
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-brand">
                <li className="flex justify-between">
                  <span>Понедельник — Воскресенье</span>
                </li>
                <li className="text-warm-white font-semibold">
                  10:00 — 20:00
                </li>
                <li className="text-[10px] text-gold-500/60 uppercase tracking-wider pt-2">
                  Без обеда и выходных дней
                </li>
              </ul>
            </div>

            {/* Accessibility column */}
            <div className="md:col-span-4 text-left">
              <h3 className="font-oswald text-sm uppercase tracking-widest text-gold-500 font-bold mb-4">
                Доступность и удобства
              </h3>
              <p className="text-xs sm:text-sm text-gray-brand leading-relaxed mb-3">
                Мы стремимся сделать наше пространство гостеприимным для каждого. Наш вход оборудован безопасным пологим пандусом, также есть места для парковки.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 bg-gold-500/10 border border-gold-500/20 text-gold-500 text-[10px] sm:text-xs px-2.5 py-1 rounded-full">
                  <Accessibility className="w-3.5 h-3.5" />
                  Пандус
                </span>
                <span className="inline-flex items-center gap-1.5 bg-gold-500/10 border border-gold-500/20 text-gold-500 text-[10px] sm:text-xs px-2.5 py-1 rounded-full">
                  Доступный вход
                </span>
              </div>
            </div>

          </div>

          {/* Bottom Copyright */}
          <div className="border-t border-white/5 pt-8 text-center flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-brand">
            <p>
              © 2026 Сектор 12 Barbershop · г. Актобе. Все права защищены.
            </p>
            <div className="flex gap-4">
              <button onClick={() => scrollToSection("services")} className="hover:text-gold-500 transition-colors">Услуги</button>
              <button onClick={() => scrollToSection("gallery")} className="hover:text-gold-500 transition-colors">Работы</button>
              <button onClick={openMap} className="hover:text-gold-500 transition-colors">Карта проезда</button>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
