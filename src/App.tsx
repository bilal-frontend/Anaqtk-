import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Star, Clock, AlertCircle, CheckCircle2, Truck, ShieldCheck, Zap, HeadphonesIcon, X, ChevronLeft, ArrowLeft } from 'lucide-react';
import { products, features, Product } from './data';

// --- Shared Components ---

const Button = ({ children, onClick, className = '', variant = 'primary', size = 'default', fullWidth = false, icon: Icon = null }) => {
  const baseStyle = "inline-flex items-center justify-center font-bold rounded-lg transition-all duration-300 transform active:scale-95";
  const variants = {
    primary: "bg-rose-500 hover:bg-rose-600 text-white shadow-lg shadow-rose-500/30",
    secondary: "bg-gray-900 hover:bg-gray-800 text-white shadow-lg shadow-gray-900/20",
    outline: "border-2 border-rose-500 text-rose-500 hover:bg-rose-50",
    ghost: "bg-transparent text-gray-600 hover:bg-gray-100"
  };
  const sizes = {
    sm: "px-4 py-2 text-sm",
    default: "px-6 py-3",
    lg: "px-8 py-4 text-lg"
  };
  
  return (
    <button 
      onClick={onClick}
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {Icon && <Icon className="w-5 h-5 ml-2" />}
      {children}
    </button>
  );
};

// --- App Component ---

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState(3600 * 3 + 1800); // 3h 30m
  const [activeVisitorCount, setActiveVisitorCount] = useState(42);

  // Fake countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Fake active visitors fluctuating
  useEffect(() => {
    const visitorInterval = setInterval(() => {
      setActiveVisitorCount(prev => prev + Math.floor(Math.random() * 5) - 2);
    }, 5000);
    return () => clearInterval(visitorInterval);
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleBuyNow = (product: Product) => {
    setSelectedProduct(product);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Top Banner */}
      <div className="bg-rose-600 text-white py-2 text-center text-sm font-semibold tracking-wide px-4">
        🎉 عرض خاص: توصيل مجاني لجميع الطلبات اليوم! انتهز الفرصة
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-8 w-8 text-rose-500" />
            <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-rose-500 to-amber-500 tracking-tight">anaqtk</span>
          </div>
          <div className="text-sm font-medium text-gray-500 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            {activeVisitorCount} يتسوقون الآن
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        
        {/* Hero Section */}
        <section className="relative pt-12 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-rose-50/50 -z-10"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center">
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="px-4 py-1.5 rounded-full bg-rose-100 text-rose-700 text-sm font-bold mb-6 inline-flex items-center justify-center gap-2"
              >
                <Star className="w-4 h-4 fill-rose-500 text-rose-500" />
                الخيار الأول لأناقة المرأة العصرية
              </motion.span>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-6xl font-black text-gray-900 mb-6 leading-tight"
              >
                أبرزي جمالك الداخلي <br/> مع <span className="text-rose-500">مجموعتنا الحصرية</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl"
              >
                تشكيلة مختارة بعناية لتناسب ذوقك الرفيع. تسوقي بكل ثقة مع ضمان الجودة والدفع عند الاستلام.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="inline-flex flex-col items-center p-4 bg-white rounded-2xl shadow-xl border border-rose-100"
              >
                <p className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-widest">ينتهي التخفيض الأكبر بعد</p>
                <div className="text-3xl font-black text-rose-600 tabular-nums tracking-wider">{formatTime(timeLeft)}</div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features / Trust Badges */}
        <section className="bg-white py-12 border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {features.map((feature, idx) => {
                const icons: Record<string, any> = { Truck, Zap, ShieldCheck, HeadphonesIcon };
                const IconComponent = icons[feature.icon];
                return (
                  <div key={feature.id} className="flex flex-col items-center text-center">
                    <div className="w-12 h-12 bg-rose-50 rounded-full flex items-center justify-center mb-4 text-rose-500">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-sm text-gray-500">{feature.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">الأكثر طلباً هذا الأسبوع</h2>
              <p className="text-gray-500">لا تفوتي الفرصة، الكميات تنفذ بسرعة!</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} onBuy={() => handleBuyNow(product)} />
            ))}
          </div>
        </section>
        
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 text-center">
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center">
          <div className="flex items-center gap-2 mb-6 opacity-80">
            <ShoppingBag className="h-6 w-6 text-rose-500" />
            <span className="text-xl font-bold text-white">anaqtk</span>
          </div>
          <p className="mb-4 text-sm max-w-md mx-auto">
             متجرك الأول لكل ما يخص أناقتك وجمالك. نقدم لك أفضل المنتجات الأصلية مع خدمة التوصيل السريع والدفع عند الاستلام.
          </p>
          <div className="flex gap-4 opacity-50 justify-center">
             <div className="w-12 h-8 bg-white/10 rounded flex items-center justify-center text-xs">C.O.D</div>
             <div className="w-12 h-8 bg-white/10 rounded flex items-center justify-center text-xs">Amana</div>
          </div>
          <p className="mt-8 text-xs opacity-50">جميع الحقوق محفوظة © {new Date().getFullYear()} Anaqtk</p>
        </div>
      </footer>

      {/* Checkout Modal */}
      <AnimatePresence>
        {isCheckoutOpen && selectedProduct && (
          <CheckoutModal 
            product={selectedProduct} 
            onClose={() => setIsCheckoutOpen(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Product Card Component ---

function ProductCard({ product, onBuy }: { product: Product, onBuy: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 flex flex-col group"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
        <img 
          src={product.image} 
          alt={product.name} 
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
        />
        {/* Badges */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 relative z-10">
          {product.badges?.map((badge, idx) => (
            <span key={idx} className="bg-rose-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
              {badge}
            </span>
          ))}
        </div>
        
        {/* Scarcity indicator */}
        {product.stockLeft <= 5 && (
            <div className="absolute bottom-0 inset-x-0 bg-red-600/90 text-white text-xs font-bold py-2 text-center flex justify-center items-center gap-1 backdrop-blur-sm z-10">
                <AlertCircle className="w-3 h-3" />
                تبقّى {product.stockLeft} قطع فقط!
            </div>
        )}
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center gap-1 mb-2">
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} />
            ))}
          </div>
          <span className="text-xs text-gray-500 font-medium">({product.reviews})</span>
        </div>
        
        <h3 className="font-bold text-gray-900 leading-tight mb-2 flex-grow">{product.name}</h3>
        
        <div className="flex items-end justify-between mt-4 mb-5">
          <div className="flex flex-col">
            <span className="text-xs text-gray-400 line-through mb-0.5">{product.originalPrice} درهم</span>
            <span className="text-2xl font-black text-rose-600">{product.price} <span className="text-sm font-bold text-rose-500">درهم</span></span>
          </div>
        </div>
        
        <Button onClick={onBuy} fullWidth className="group-hover:bg-rose-600 relative overflow-hidden">
          <span className="relative z-10">اطلبي الآن - الدفع عند الاستلام</span>
          {/* Shine effect */}
          <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-shimmer z-0" />
        </Button>
      </div>
    </motion.div>
  );
}

// --- Checkout Modal Component (High Conversion Form) ---

function CheckoutModal({ product, onClose }: { product: Product, onClose: () => void }) {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call for direct response COD
    setTimeout(() => {
      setIsSubmitting(false);
      setStep('success');
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-center lg:items-center items-end bg-black/60 backdrop-blur-sm p-0 lg:p-4">
      <motion.div 
        initial={{ opacity: 0, y: "100%" }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="bg-white w-full max-w-xl rounded-t-3xl lg:rounded-2xl overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col"
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 left-4 z-10 w-8 h-8 flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'form' ? (
          <div className="overflow-y-auto w-full custom-scrollbar">
            <div className="p-6 md:p-8">
              
              <div className="text-center mb-8">
                <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full mb-3">
                  توصيل مجاني متوفر ✅
                </span>
                <h2 className="text-2xl font-black text-gray-900 mb-1">أكملي طلبك الآن</h2>
                <p className="text-gray-500 text-sm">ادفعي فقط عند استلام المنتج</p>
              </div>

              {/* Order Summary */}
              <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 flex gap-4 mb-8">
                <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 border border-gray-200 bg-white">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col justify-center">
                  <h4 className="font-bold text-sm text-gray-900 mb-1 line-clamp-1">{product.name}</h4>
                  <div className="flex items-center gap-2">
                    <span className="font-black text-rose-600">{product.price} درهم</span>
                    <span className="text-xs text-gray-400 line-through">{product.originalPrice} درهم</span>
                  </div>
                </div>
              </div>

              {/* Urgency Trigger */}
              <div className="bg-rose-50 border border-rose-100 rounded-lg p-3 mb-6 flex items-start gap-3">
                <Clock className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-rose-800 text-sm font-bold">عرض الشحن المجاني سينتهي قريباً!</p>
                  <p className="text-rose-600 text-xs mt-0.5">أكملي الطلب الآن قبل نفاذ الكمية المخصصة للعرض.</p>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">الاسم الكامل</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="مثال: فاطمة الزهراء"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition-all placeholder:text-gray-400 font-medium"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">رقم الهاتف</label>
                  <input 
                    type="tel" 
                    required 
                    placeholder="06 XX XX XX XX" 
                    dir="ltr"
                    className="w-full text-right px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition-all placeholder:text-gray-400 font-medium"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">المدينة</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="مثال: الدار البيضاء، الرباط..."
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition-all placeholder:text-gray-400 font-medium"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">العنوان الكامل (اختياري)</label>
                  <textarea 
                    rows={2}
                    placeholder="اسم الحي، الشارع، رقم المنزل..."
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition-all placeholder:text-gray-400 resize-none font-medium"
                  ></textarea>
                </div>

                <div className="pt-4 border-t border-gray-100 flex justify-between items-center mb-6">
                  <span className="text-gray-600 font-medium">المجموع الإجمالي:</span>
                  <span className="text-2xl font-black text-rose-600">{product.price} درهم</span>
                </div>

                <Button 
                  fullWidth 
                  size="lg" 
                  className={`text-lg relative overflow-hidden ${isSubmitting ? 'animate-pulse bg-rose-400 pointer-events-none' : ''}`}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {isSubmitting ? 'جاري تأكيد الطلب...' : 'تأكيد الطلب الآن'}
                  </span>
                  {!isSubmitting && <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shimmer_2s_infinite] z-0" />}
                </Button>
                <p className="text-center text-xs text-gray-400 flex items-center justify-center gap-1 mt-3">
                  <ShieldCheck className="w-4 h-4" />
                  معلوماتك آمنة ولن تتم مشاركتها مع أي طرف
                </p>
              </form>
            </div>
          </div>
        ) : (
          <div className="p-8 md:p-12 text-center flex flex-col items-center justify-center h-full min-h-[400px]">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", damping: 15 }}
              className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6"
            >
              <CheckCircle2 className="w-10 h-10" />
            </motion.div>
            <h2 className="text-3xl font-black text-gray-900 mb-3">تم استلام طلبك بنجاح!</h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed max-w-xs">
              شكراً لتسوقك من <span className="font-bold text-rose-500">anaqtk</span>. 
              سنتصل بك قريباً لتأكيد طلبك وتحديد موعد الاستلام.
            </p>
            <Button onClick={onClose} variant="secondary" fullWidth>
              الاستمرار في التسوق
            </Button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
