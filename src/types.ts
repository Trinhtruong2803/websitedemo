export interface ProductFeature {
  id: string;
  icon: string;
  title: string;
  description?: string;
  enabled: boolean;
  sortOrder: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  discount?: string;
  image: string;
  gallery?: string[];
  shortDescription?: string;
  description: string;
  material: string;
  dimensions: string;
  colors: string[];
  style?: string;
  origin?: string;
  warranty?: string;
  sku?: string;
  rating: number;
  stock: number;
  isBestSeller: boolean;
  isFeatured: boolean;
  isOnSale: boolean;
  status: 'active' | 'inactive';
  createdAt: string;
  features?: ProductFeature[];
}

export interface Category {
  id: string;
  name: string;
  image: string;
  count: number;
  enabled?: boolean;
}

export interface HeroSettings {
  image: string;
  subtitle: string;
  title: string;
  titleHighlight: string;
  description: string;
  buttonText: string;
  buttonLink: string;
}

export interface SiteSettings {
  brandName: string;
  slogan: string;
  description: string;
}

export interface MenuItem {
  id: string;
  label: string;
  path: string;
  enabled: boolean;
}

export interface MenuSettings {
  items: MenuItem[];
}

export interface HomeSectionSettings {
  id: string;
  title: string;
  description: string;
  enabled: boolean;
}

export interface HomeSettings {
  categories: HomeSectionSettings;
  featuredProducts: HomeSectionSettings;
  bestSellers: HomeSectionSettings;
}

export interface FooterColumn {
  id: string;
  title: string;
  links: MenuItem[];
  enabled: boolean;
}

export interface FooterSettings {
  description: string;
  columns: FooterColumn[];
  copyright: string;
}

export interface ThemeSettings {
  themeMode: 'light' | 'dark' | 'beige';
}

export interface User {
  id: string;
  avatar?: string;
  fullName: string;
  email: string;
  phone?: string;
  password?: string;
  role: 'admin' | 'customer';
  status: 'active' | 'blocked';
  memberType: 'normal' | 'vip' | 'new';
  registeredAt: string;
  lastLogin?: string;
  totalOrders: number;
  totalSpent: number;
  address?: string;
  notes?: string;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  items: { productId: string; quantity: number; price: number; name: string }[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipping' | 'completed' | 'cancelled';
  paymentMethod: string;
  createdAt: string;
}

export interface ContactSettings {
  facebook: {
    name: string;
    url: string;
    enabled: boolean;
  };
  zalo: {
    phone: string;
    url: string;
    enabled: boolean;
  };
  hotline: {
    phone: string;
    tel: string;
    label: string;
    enabled: boolean;
  };
  email: {
    email: string;
    mailto: string;
    enabled: boolean;
  };
  address: {
    address: string;
    mapUrl: string;
    enabled: boolean;
  };
  workingHours: {
    workingHours: string;
    enabled: boolean;
  };
  intro: {
    shortDescription: string;
  };
}
