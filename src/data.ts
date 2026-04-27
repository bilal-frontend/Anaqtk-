export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  stockLeft: number;
  badges?: string[];
}

export const products: Product[] = [
  {
    id: "p1",
    name: "مجموعة العناية المتقدمة بالبشرة",
    description: "روتين متكامل لنضارة وإشراقة تدوم طويلاً، يتكون من سيروم، مرطب، وغسول لطيف.",
    price: 299,
    originalPrice: 450,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    category: "عناية بالبشرة",
    rating: 4.8,
    reviews: 124,
    stockLeft: 5,
    badges: ["الأكثر مبيعاً", "-33%"]
  },
  {
    id: "p2",
    name: "عطر ليالي الأندلس الساحر",
    description: "عطر شرقي بلمسة عصرية يجمع بين العود الفاخر والورد الجوري، لثبات يدوم 48 ساعة.",
    price: 199,
    originalPrice: 300,
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800",
    category: "عطور",
    rating: 4.9,
    reviews: 89,
    stockLeft: 2,
    badges: ["كمية محدودة"]
  },
  {
    id: "p3",
    name: "باليت شادو الألوان الترابية",
    description: "12 لون غني وثابت ليناسب مكياجك الصباحي والمسائي، سهل الدمج وناعم على العين.",
    price: 149,
    originalPrice: 220,
    image: "https://images.unsplash.com/photo-1512496015851-a1c814bfa4d7?auto=format&fit=crop&q=80&w=800",
    category: "مكياج",
    rating: 4.7,
    reviews: 210,
    stockLeft: 12,
    badges: ["تخفيض حصري"]
  },
  {
    id: "p4",
    name: "جهاز تدليك وتنظيف الوجه الاحترافي",
    description: "تقنية الاهتزازات الصوتية لتنظيف عميق يزيل 99% من الأوساخ والشوائب.",
    price: 189,
    originalPrice: 280,
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800",
    category: "أجهزة تجميل",
    rating: 4.6,
    reviews: 56,
    stockLeft: 8,
    badges: []
  }
];

export const features = [
  {
    id: 1,
    title: "الدفع عند الاستلام",
    description: "تسوقي بأمان، وادفعي فقط عند استلام طلبك",
    icon: "Truck"
  },
  {
    id: 2,
    title: "توصيل سريع",
    description: "شحن سريع لجميع المدن في غضون 24-48 ساعة",
    icon: "Zap"
  },
  {
    id: 3,
    title: "جودة مضمونة",
    description: "منتجات أصلية ومضمونة 100% لتناسب تطلعاتك",
    icon: "ShieldCheck"
  },
  {
    id: 4,
    title: "دعم فني",
    description: "فريقنا متواجد لخدمتك والإجابة على استفساراتك",
    icon: "HeadphonesIcon"
  }
];
