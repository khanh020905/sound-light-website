export type ProductCategory = 'speaker' | 'mixer' | 'lighting' | 'mic';

export interface ProductDetails {
  name: string;
  shortDesc: string;
  specs: string[];
}

export interface Product {
  id: string;
  category: ProductCategory;
  image: string;
  pricePerDay: number; // in VND
  featured?: boolean;
  vi: ProductDetails;
  en: ProductDetails;
}

export const products: Product[] = [
  {
    id: "spk-101",
    category: "speaker",
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&q=80&w=800",
    pricePerDay: 500000,
    featured: true,
    vi: {
      name: "G-Subwoofer Max 2000W",
      shortDesc: "Siêu trầm công suất lớn cho sân khấu ngoài trời.",
      specs: ["Công suất: 2000W RMS", "Kích thước bass: 18 inch", "Trọng lượng: 45kg", "Kết nối: XLR/Speakon"]
    },
    en: {
      name: "G-Subwoofer Max 2000W",
      shortDesc: "High-power subwoofer for outdoor stages.",
      specs: ["Power: 2000W RMS", "Driver size: 18 inch", "Weight: 45kg", "Connection: XLR/Speakon"]
    }
  },
  {
    id: "spk-102",
    category: "speaker",
    image: "https://images.unsplash.com/photo-1593697821252-0c9137d9fc45?auto=format&fit=crop&q=80&w=800",
    pricePerDay: 350000,
    featured: true,
    vi: {
      name: "V5 Line Array System",
      shortDesc: "Hệ thống loa treo cho âm thanh phủ rộng.",
      specs: ["Góc phủ âm: 120 độ", "Tần số: 40Hz - 20kHz", "Chống nước IP65"]
    },
    en: {
      name: "V5 Line Array System",
      shortDesc: "Line array system for wide audio coverage.",
      specs: ["Coverage: 120 degrees", "Freq: 40Hz - 20kHz", "IP65 Weatherproof"]
    }
  },
  {
    id: "mix-201",
    category: "mixer",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=800",
    pricePerDay: 800000,
    featured: true,
    vi: {
      name: "Pro Mix X32 Digital",
      shortDesc: "Bàn mixer kỹ thuật số 32 kênh cao cấp.",
      specs: ["32 Kênh đầu vào", "16 Đầu ra mix", "Màn hình cảm ứng 7 inch", "Ghi âm đa track"]
    },
    en: {
      name: "Pro Mix X32 Digital",
      shortDesc: "Premium 32-channel digital mixing console.",
      specs: ["32 Input channels", "16 Mix outputs", "7-inch touchscreen", "Multi-track recording"]
    }
  },
  {
    id: "lgt-301",
    category: "lighting",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&q=80&w=800",
    pricePerDay: 200000,
    featured: false,
    vi: {
      name: "Beam 230W Moving Head",
      shortDesc: "Đèn đánh luồng sáng tia mạnh mẽ cho sự kiện.",
      specs: ["Bóng: 230W 7R", "Lăng kính 8 mặt", "Điều khiển DMX512"]
    },
    en: {
      name: "Beam 230W Moving Head",
      shortDesc: "Powerful beam moving head light for events.",
      specs: ["Lamp: 230W 7R", "8-facet prism", "DMX512 Control"]
    }
  },
  {
    id: "mic-401",
    category: "mic",
    image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&q=80&w=800",
    pricePerDay: 150000,
    featured: true,
    vi: {
      name: "Wireless Vocal SM-Pro",
      shortDesc: "Micro không dây chuẩn thu âm, chống nhiễu.",
      specs: ["Tầm hoạt động: 100m", "Pin: 12 tiếng", "Tần số UHF kép"]
    },
    en: {
      name: "Wireless Vocal SM-Pro",
      shortDesc: "Studio-grade wireless condenser microphone.",
      specs: ["Range: 100m", "Battery: 12 hours", "Dual UHF frequency"]
    }
  },
  {
    id: "lgt-302",
    category: "lighting",
    image: "https://images.unsplash.com/photo-1505236273191-1dce886b01e9?auto=format&fit=crop&q=80&w=800",
    pricePerDay: 100000,
    featured: false,
    vi: {
      name: "Par LED 54x3W",
      shortDesc: "Đèn nhuộm màu phông sân khấu tươi sáng.",
      specs: ["LED: 54 bóng 3W RGBW", "Tuổi thọ 50,000 giờ", "Chạy tự động theo nhạc"]
    },
    en: {
      name: "Par LED 54x3W",
      shortDesc: "Bright stage wash color lighting.",
      specs: ["LED: 54 x 3W RGBW", "Lifespan 50,000 hours", "Sound active mode"]
    }
  }
];
