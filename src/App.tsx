import React, { useState, useRef, useEffect } from 'react';
import { Leaf, PhoneCall, MapPin, MessageCircle, Clock, ShieldCheck, CheckCircle2, ChevronRight, Facebook, Award, Globe, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import heroImage from './assets/images/background.png';
import imgPhothong from './assets/images/che-pho-thong-thuong-nhat.jpg';
import imgCaocap from './assets/images/che-cao-cap.jpg';
import imgQuatang from './assets/images/qua-tang.jpg';
import aboutImage from './assets/images/regenerated_image_1777976586296.png';

const phoneNumber = "0916054900";
const formattedPhone = "0916 054 900";
const zaloUrl = `https://zalo.me/0916054900`;
const facebookUrl = `https://www.facebook.com/anh.tranviet.524?locale=vi_VN`;
const mapUrl = "https://www.google.com/maps/place/%C4%90%E1%BA%A1i+L%C3%BD+Ch%C3%A8+Thanh+V%C3%A2n/@21.0080372,105.8109518,14z/data=!4m10!1m2!2m1!1zY2jDqCB0aGFuaCB2w6Ju!3m6!1s0x3135ad613ba32ac1:0x739bd1fdd850f0f3!8m2!3d21.0009523!4d105.8470617!15sCg9jaMOoIHRoYW5oIHbDom5aESIPY2jDqCB0aGFuaCB2w6JukgENZ3JvY2VyeV9zdG9yZZoBI0NoWkRTVWhOTUc5blMwVkpRMEZuU1VSS2RYUllNR1IzRUFF4AEA-gEECAAQIw!16s%2Fg%2F11v3g_s7wz";

const VNFlag = ({ className = "w-5 h-5" }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20">
    <rect fill="#da251d" width="30" height="20"/>
    <polygon fill="#ffcd00" points="15,4 11.47,14.85 24.27,8.25 5.73,8.25 18.53,14.85"/>
  </svg>
);

const UKFlag = ({ className = "w-5 h-5" }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 30">
    <clipPath id="s">
      <path d="M0,0 v30 h60 v-30 z"/>
    </clipPath>
    <clipPath id="t">
      <path d="M30,15 h30 v15 z v-15 h-30 z h-30 v-15 z v15 h30 z"/>
    </clipPath>
    <g clipPath="url(#s)">
      <path d="M0,0 v30 h60 v-30 z" fill="#012169"/>
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6"/>
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#t)" stroke="#C8102E" strokeWidth="4"/>
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10"/>
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6"/>
    </g>
  </svg>
);

const translations = {
  vi: {
    // Header
    agentName: "Đại Lý Chè Tân Cương",
    products: "Sản Phẩm",
    aboutUs: "Về Chúng Tôi",
    location: "Địa Chỉ",
    messageNow: "Nhắn Tin Ngay",
    // Hero
    heroTitle1: "Tinh hoa ",
    heroTitleHighlight: "Chè Tân Cương",
    heroTitle2: " thượng hạng",
    heroDesc: "Với bề dày hơn 20 năm kinh nghiệm, Đại lý Chè Thanh Vân chuyên cung cấp sỉ và lẻ các loại chè Tân Cương Thái Nguyên chuẩn vị, đậm đà – giữ trọn vẹn tinh hoa quê nhà.",
    consultFb: "Tư vấn qua Facebook",
    callBtn: "Gọi:",
    // Credibility
    credOrigin: "Nguồn Gốc Rõ Ràng",
    credQuality: "Cam Kết Chất Lượng",
    credPrestige: "Hơn 20 Năm Uy Tín",
    // Services
    servicesSubtitle: "Sản Phẩm & Dịch Vụ",
    servicesTitle: "Các Dòng Chè Tại Cửa Hàng",
    servicesDesc: "Chúng tôi trực tiếp cung cấp các dòng chè Tân Cương chính gốc Thái Nguyên với chất lượng tốt nhất, dùng để thưởng thức hằng ngày trong gia đình hoặc làm quà đặc sản để tặng, biếu bạn bè, đối tác, đồng nghiệp",
    tea1Title: "Chè Phổ Thông Thường Nhật",
    tea1Desc: "Dòng chè mộc mạc, đậm vị, thích hợp để uống hàng ngày. Cánh chè đều, nước xanh êm dịu.",
    tea2Title: "Chè Tân Cương Cao Cấp",
    tea2Desc: "Trà Tôm nõn thượng hạng với thành phần lên tới 70% là các búp nõn của giống chè Bắc cổ, cho nước xanh trong, hương thơm, vị đượm, ngọt hậu lâu.",
    tea3Title: "Dịch Vụ Mua Sỉ và Quà Tặng",
    tea3Desc: "Cung cấp đơn hàng số lượng lớn cho quán trà kinh doanh, đơn hàng đóng gói sang trọng để làm quà biếu, tặng cho doanh nghiệp, họ hàng.",
    // About
    aboutSubtitle: "Về Chúng Tôi",
    aboutTitle: "Trọn Vẹn Hương Vị Trà Việt Nam",
    aboutExpTitle: "Kinh nghiệm uy tín",
    aboutExpDesc: "Truyền thống kinh doanh gia đình vững bền qua năm tháng.",
    aboutP1_1: "Tọa lạc ngay giữa Thủ đô Hà Nội, ",
    aboutP1_strong: "Đại Lý Chè Thanh Vân",
    aboutP1_2: " là điểm đến tin cậy của những người sành trà, mang đến những lá chè ngon nhất từ miền đất Tân Cương, tỉnh Thái Nguyên – cái nôi của trà Việt.",
    aboutP2: "Quy trình tuyển chọn gắt gao giúp Thanh Vân duy trì chất lượng ổn định qua năm tháng, không chỉ bán chè mà còn kết nối bạn với giá trị cốt lõi của thưởng trà.",
    aboutList1: "Chất lượng trà luôn ổn định, đúng chuẩn Tân Cương.",
    aboutList2: "Giá cả hợp lý, Freeship mọi tỉnh thành cho đơn hàng từ 2kg.",
    aboutList3: "Sẵn sàng tư vấn loại chè phù hợp với từng khẩu vị.",
    aboutContact: "Liên hệ nhận tư vấn",
    // Location
    locTitle: "Ghé Thăm Đại Lý Hoặc Liên Hệ",
    locDesc: "Dù bạn cần mua lẻ để sử dụng trong gia đình hay lấy số lượng lớn để làm quà tặng, biếu cho những dịp lễ, tết, chúng tôi đều có thể đáp ứng. Hãy mua thử và trải nghiệm.",
    locPhone: "Gọi Điện Thoại",
    locZalo: "Nhắn tin qua Zalo",
    locFb: "Trang Cá Nhân Facebook",
    locMap: "Địa Chỉ Maps",
    locMapDesc: "Đại Lý Chè Thanh Vân, Hà Nội",
    // Footer
    footerDesc: "Đại lý cung cấp sỉ và lẻ các loại chè Tân Cương chính thống tại Hà Nội.",
    footerConsult: "Tư Vấn Ngay",
    footerDir: "Chỉ Đường",
    footerCountry: "Hà Nội, Việt Nam."
  },
  en: {
    agentName: "Tan Cuong Tea Agent",
    products: "Products",
    aboutUs: "About Us",
    location: "Location",
    messageNow: "Message Now",
    heroTitle1: "The essence of ",
    heroTitleHighlight: "Tan Cuong Tea",
    heroTitle2: " premium",
    heroDesc: "With over 20 years of experience, Thanh Van Tea Agent specializes in wholesale and retail of authentic, rich-flavored Tan Cuong Thai Nguyen tea – preserving the true essence of our homeland.",
    consultFb: "Consult via Facebook",
    callBtn: "Call:",
    credOrigin: "Clear Origin",
    credQuality: "Quality Commitment",
    credPrestige: "20+ Years of Prestige",
    servicesSubtitle: "Products & Services",
    servicesTitle: "Our Tea Collections",
    servicesDesc: "We directly provide authentic Tan Cuong Thai Nguyen tea of the highest quality, ideal for daily enjoyment at home or as a special gift for friends, partners, and colleagues.",
    tea1Title: "Daily Standard Tea",
    tea1Desc: "Rustic, rich-flavored tea, suitable for daily drinking. Even tea leaves, smooth green water.",
    tea2Title: "Premium Tan Cuong Tea",
    tea2Desc: "Premium 'Tom Non' tea with up to 70% young buds from the ancient Northern tea variety, yielding clear green water, fragrant aroma, rich taste, and a long-lasting sweet aftertaste.",
    tea3Title: "Wholesale & Gifting Services",
    tea3Desc: "Providing large quantity orders for tea shops, and elegantly packaged orders for corporate or family gifts.",
    aboutSubtitle: "About Us",
    aboutTitle: "The Full Flavor of Vietnamese Tea",
    aboutExpTitle: "Years of experience",
    aboutExpDesc: "A sustainable family business tradition over the years.",
    aboutP1_1: "Located right in the heart of Hanoi Capital, ",
    aboutP1_strong: "Thanh Van Tea Agent",
    aboutP1_2: " is a trusted destination for tea connoisseurs, bringing the finest tea leaves from Tan Cuong, Thai Nguyen province – the cradle of Vietnamese tea.",
    aboutP2: "Our strict selection process helps Thanh Van maintain consistent quality over the years, not only selling tea but also connecting you with the core values of tea appreciation.",
    aboutList1: "Consistent tea quality, authentic Tan Cuong standard.",
    aboutList2: "Reasonable prices, Free shipping nationwide for orders from 2kg.",
    aboutList3: "Ready to advise on the right tea for every taste.",
    aboutContact: "Contact for consultation",
    locTitle: "Visit Our Store Or Contact Us",
    locDesc: "Whether you need to buy retail for family use or wholesale for holiday gifts, we can meet your needs. Try it out and experience the quality.",
    locPhone: "Phone Call",
    locZalo: "Message via Zalo",
    locFb: "Facebook Profile",
    locMap: "Maps Address",
    locMapDesc: "Thanh Van Tea Agent, Hanoi",
    footerDesc: "Wholesale and retail agent for authentic Tan Cuong tea in Hanoi.",
    footerConsult: "Consult Now",
    footerDir: "Get Directions",
    footerCountry: "Hanoi, Vietnam."
  }
};

export default function App() {
  const [activeService, setActiveService] = useState(0);
  const [lang, setLang] = useState<'vi' | 'en'>('vi');
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const t = translations[lang];

  const services = [
    {
      title: t.tea1Title,
      description: t.tea1Desc,
      icon: <Leaf className="w-6 h-6" />,
      image: imgPhothong,
    },
    {
      title: t.tea2Title,
      description: t.tea2Desc,
      icon: <ShieldCheck className="w-6 h-6" />,
      image: imgCaocap,
    },
    {
      title: t.tea3Title,
      description: t.tea3Desc,
      icon: <CheckCircle2 className="w-6 h-6" />,
      image: imgQuatang,
    }
  ];

  const changeLang = (newLang: 'vi' | 'en') => {
    setLang(newLang);
    setIsLangMenuOpen(false);
  };

  return (
    <div className="min-h-screen font-sans text-stone-800 selection:bg-primary/20">
      
      {/* HEADER */}
      <header className="fixed top-0 inset-x-0 bg-white/90 backdrop-blur-md z-50 border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group">
            <div className="bg-primary p-2 rounded-lg flex items-center justify-center transition-transform group-hover:scale-105">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="font-serif font-semibold text-xl tracking-tight text-stone-900 leading-none">
              Thanh Vân
              <span className="block text-xs font-sans font-normal text-stone-500 tracking-wider uppercase mt-1">
                {t.agentName}
              </span>
            </span>
          </a>
          <div className="hidden md:flex items-center gap-6">
            <a href="#services" className="text-sm font-medium text-stone-600 hover:text-primary transition-colors">{t.products}</a>
            <a href="#about" className="text-sm font-medium text-stone-600 hover:text-primary transition-colors">{t.aboutUs}</a>
            <a href="#location" className="text-sm font-medium text-stone-600 hover:text-primary transition-colors">{t.location}</a>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative" ref={langMenuRef}>
              <button 
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-white border border-stone-200 shadow-sm hover:border-primary hover:bg-stone-50 hover:shadow transition-all text-sm font-semibold text-stone-700"
                title="Change language"
              >
                {lang === 'vi' ? <VNFlag className="w-5 h-5 rounded-[2px] object-cover" /> : <UKFlag className="w-5 h-5 rounded-[2px] object-cover" />}
                <span className="hidden sm:inline">{lang === 'vi' ? 'Tiếng Việt' : 'English'}</span>
                <ChevronDown className={`w-4 h-4 ml-1 text-stone-500 transition-transform ${isLangMenuOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {isLangMenuOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full mt-2 right-0 bg-white rounded-xl shadow-lg border border-stone-100 py-2 w-36 overflow-hidden origin-top-right z-50"
                  >
                    <button
                      onClick={() => changeLang('vi')}
                      className={`w-full flex items-center gap-2 px-4 py-2 text-sm text-left transition-colors ${lang === 'vi' ? 'text-primary bg-primary/5 font-semibold' : 'text-stone-600 hover:bg-stone-50'}`}
                    >
                      Tiếng Việt
                    </button>
                    <button
                      onClick={() => changeLang('en')}
                      className={`w-full flex items-center gap-2 px-4 py-2 text-sm text-left transition-colors ${lang === 'en' ? 'text-primary bg-primary/5 font-semibold' : 'text-stone-600 hover:bg-stone-50'}`}
                    >
                      English
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <a 
              href={`tel:${phoneNumber}`}
              className="hidden md:flex items-center gap-2 text-sm font-medium text-stone-600 hover:text-primary transition-colors"
            >
              <PhoneCall className="w-4 h-4" />
              <span>{formattedPhone}</span>
            </a>
            <a 
              href={zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary hover:bg-primary-light text-white px-5 py-2.5 rounded-full text-sm font-medium shadow-sm transition-all hover:shadow md:hover:shadow-primary/20 md:hover:-translate-y-0.5 flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="hidden sm:inline">{t.messageNow}</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden min-h-[90vh] flex items-center">
          {/* Background Image: Cần upload ảnh cửa hàng vào và đổi link ở đây */}
          <div 
            className="absolute inset-0 w-full h-full object-cover -z-20 bg-center bg-cover"
            style={{ 
              backgroundImage: `url(${heroImage})`,
              backgroundPosition: "center 40%"
            }}
          ></div>
          
          {/* Dark Overlay với gradient xanh lá để phù hợp với màu chủ đạo */}
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-950/80 to-primary/80 -z-10 backdrop-blur-[2px]"></div>
          
          <div className="max-w-6xl mx-auto px-4 md:px-6 relative flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-[1.15] mb-6">
                  {t.heroTitle1} <span className="text-green-400 italic font-normal">{t.heroTitleHighlight}</span> {t.heroTitle2}
                </h1>
                <p className="text-lg md:text-xl text-stone-200 mb-8 leading-relaxed max-w-xl">
                  {t.heroDesc}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mt-2">
                  <a 
                    href={facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-none inline-flex justify-center items-center gap-2 bg-primary hover:bg-primary-light text-white px-8 py-4 rounded-full text-base font-medium shadow-md shadow-black/20 transition-all hover:-translate-y-1 hover:shadow-lg"
                  >
                    <MessageCircle className="w-5 h-5" />
                    {t.consultFb}
                  </a>
                  <a 
                    href={`tel:${phoneNumber}`}
                    className="flex-1 sm:flex-none inline-flex justify-center items-center gap-2 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20 px-8 py-4 rounded-full text-base font-medium shadow-sm transition-all hover:border-white/30"
                  >
                    <PhoneCall className="w-5 h-5" />
                    {t.callBtn} {formattedPhone}
                  </a>
                </div>
              </motion.div>
            </div>
            

          </div>
        </section>

        {/* LOGO CLOUD / CREDIBILITY */}
        <section className="border-y border-stone-200 bg-white py-10">
          <div className="max-w-6xl mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 text-stone-500">
              <div className="flex items-center gap-2">
                <MapPin className="w-6 h-6 text-primary" />
                <span className="font-medium text-stone-700">{t.credOrigin}</span>
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-stone-300 hidden md:block"></div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-primary" />
                <span className="font-medium text-stone-700">{t.credQuality}</span>
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-stone-300 hidden md:block"></div>
              <div className="flex items-center gap-2">
                <Award className="w-6 h-6 text-primary" />
                <span className="font-medium text-stone-700">{t.credPrestige}</span>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES / PRODUCTS */}
        <section id="services" className="py-24 bg-stone-50 border-t border-stone-200 overflow-hidden">
          <div className="max-w-6xl mx-auto px-4 md:px-6">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
              
              <div className="lg:w-1/2">
                <span className="text-primary font-bold tracking-wider uppercase text-sm mb-3 block">{t.servicesSubtitle}</span>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-6">{t.servicesTitle}</h2>
                <p className="text-stone-600 text-lg mb-10 leading-relaxed">{t.servicesDesc}</p>

                <div className="space-y-8">
                  {services.map((service, index) => (
                    <div 
                      key={index} 
                      className={`flex gap-5 group cursor-pointer p-4 -ml-4 rounded-2xl transition-all duration-300 ${activeService === index ? 'bg-white shadow-md border border-stone-100' : 'hover:bg-white/50 border border-transparent'}`}
                      onMouseEnter={() => setActiveService(index)}
                    >
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 shadow-sm border transition-colors duration-300 ${activeService === index ? 'bg-primary border-primary text-white' : 'bg-white border-stone-200 text-primary group-hover:border-primary/30'}`}>
                        {service.icon}
                      </div>
                      <div>
                        <h3 className={`text-xl font-serif font-bold mb-2 transition-colors duration-300 ${activeService === index ? 'text-primary' : 'text-stone-900 group-hover:text-primary/70'}`}>{service.title}</h3>
                        <p className="text-stone-600 leading-relaxed">{service.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:w-1/2 w-full relative">
                <div className="aspect-[4/5] sm:aspect-square md:aspect-[4/5] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl relative bg-stone-100 ring-1 ring-stone-900/5">
                  <AnimatePresence mode="wait">
                    <motion.img 
                      key={activeService}
                      src={services[activeService].image}
                      alt={services[activeService].title}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className="absolute inset-0 w-full h-full object-cover saturate-110 contrast-125 brightness-95"
                    />
                  </AnimatePresence>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute -top-8 -right-8 w-40 h-40 bg-secondary/10 rounded-full blur-3xl -z-10"></div>
                <div className="absolute -bottom-12 -left-12 w-56 h-56 bg-primary/10 rounded-full blur-3xl -z-10"></div>
              </div>

            </div>
          </div>
        </section>

        {/* ABOUT & TRUST */}
        <section id="about" className="py-24 bg-white relative">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>
          <div className="max-w-6xl mx-auto px-4 md:px-6 relative">
            <div className="flex flex-col-reverse lg:flex-row items-center gap-16">
              <div className="w-full lg:w-1/2 relative">
                <div className="aspect-[4/3] md:aspect-square rounded-[2.5rem] overflow-hidden shadow-lg relative border-4 border-stone-50">
                  <img 
                    src={aboutImage} 
                    alt="Đồi chè Tân Cương xanh ngát" 
                    className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-1000 brightness-105"
                  />
                </div>
              </div>
              <div className="lg:w-1/2">
                <span className="text-primary font-bold tracking-wider uppercase text-sm mb-3 block">{t.aboutSubtitle}</span>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-6">{t.aboutTitle}</h2>
                
                <div className="bg-primary/5 border-l-4 border-primary p-5 mb-6 rounded-r-xl flex items-start gap-4">
                  <div className="bg-white p-2 rounded-lg shadow-sm text-primary">
                    <span className="font-serif font-bold text-2xl">20+</span>
                  </div>
                  <div>
                    <p className="font-bold text-stone-900 md:text-lg">{t.aboutExpTitle}</p>
                    <p className="text-stone-600 text-sm mt-0.5">{t.aboutExpDesc}</p>
                  </div>
                </div>

                <p className="text-stone-600 text-lg leading-relaxed mb-6">
                  {t.aboutP1_1}<strong>{t.aboutP1_strong}</strong>{t.aboutP1_2}
                </p>
                <p className="text-stone-600 text-lg leading-relaxed mb-8">
                  {t.aboutP2}
                </p>
                
                <ul className="space-y-4 mb-8">
                  {[
                    t.aboutList1,
                    t.aboutList2,
                    t.aboutList3
                  ].map((point, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="mt-1">
                        <CheckCircle2 className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-stone-700 font-medium">{point}</span>
                    </li>
                  ))}
                </ul>

                <a 
                  href={zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                 className="inline-flex items-center gap-2 text-primary font-bold hover:text-primary-light transition-colors group"
                >
                  {t.aboutContact}
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* LOCATION & CTA */}
        <section id="location" className="py-24 bg-stone-50 border-t border-stone-200 relative overflow-hidden">
          {/* Subtle leaf pattern or soft gradient if desired, omitted for cleaner look */}
          
          <div className="max-w-6xl mx-auto px-4 md:px-6 relative flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-stone-900">{t.locTitle}</h2>
              <p className="text-stone-600 text-lg mb-10 leading-relaxed max-w-lg">
                {t.locDesc}
              </p>
              
              <div className="space-y-6">
                <a 
                  href={`tel:${phoneNumber}`} 
                  className="flex items-center gap-4 bg-white p-4 rounded-xl border border-stone-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <PhoneCall className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-stone-500 font-medium mb-1">{t.locPhone}</p>
                    <p className="text-xl font-bold text-stone-900">{formattedPhone}</p>
                  </div>
                </a>

                <a 
                  href={zaloUrl} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-white p-4 rounded-xl border border-stone-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <MessageCircle className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-stone-500 font-medium mb-1">{t.locZalo}</p>
                    <p className="text-xl font-bold text-stone-900">{formattedPhone}</p>
                  </div>
                </a>

                <a 
                  href={facebookUrl} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-white p-4 rounded-xl border border-stone-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="bg-blue-50 p-3 rounded-lg group-hover:bg-blue-100 transition-colors">
                    <Facebook className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-stone-500 font-medium mb-1">{t.locFb}</p>
                    <p className="text-xl font-bold text-stone-900">Trần Việt Anh</p>
                  </div>
                </a>

                <a 
                  href={mapUrl} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-white p-4 rounded-xl border border-stone-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-stone-500 font-medium mb-1">{t.locMap}</p>
                    <p className="text-lg font-bold text-stone-900">{t.locMapDesc}</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="lg:w-1/2 flex items-center">
              <div className="w-full h-[400px] lg:h-[500px] rounded-2xl overflow-hidden border border-stone-200 shadow-xl relative group bg-white">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.636603418579!2d105.84448677685934!3d21.007204488517596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ad613ba32ac1%3A0x739bd1fdd850f0f3!2sCh%C3%A8%20thanh%20v%C3%A2n!5e0!3m2!1sen!2s!4v1714837554988!5m2!1sen!2s" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 grayscale group-hover:grayscale-0 transition-all duration-700"
                  title="Google Maps Location"
                ></iframe>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-black pt-16 pb-8 text-stone-400">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border-b border-stone-800 pb-12 mb-8">
            <div>
              <a href="#" className="flex items-center gap-2 mb-4">
                <Leaf className="w-6 h-6 text-primary" />
                <span className="font-serif font-bold text-2xl text-white">Thanh Vân</span>
              </a>
              <p className="max-w-xs text-sm">{t.footerDesc}</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <a 
                href={zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary hover:bg-primary-light text-white px-6 py-3 rounded-full text-sm font-bold transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                {t.footerConsult}
              </a>
              <a 
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-stone-800 hover:bg-stone-700 text-white px-6 py-3 rounded-full text-sm font-bold transition-colors flex items-center justify-center gap-2"
              >
                <MapPin className="w-4 h-4" />
                {t.footerDir}
              </a>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium uppercase tracking-wider">
            <p>&copy; {new Date().getFullYear()} Đại Lý Chè Thanh Vân. All rights reserved.</p>
            <p>{t.footerCountry}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
