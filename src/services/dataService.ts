import { Product, Order, ContactSettings, Category, HeroSettings, SiteSettings, MenuSettings, HomeSettings, FooterSettings, ThemeSettings, User } from '../types';
import { INITIAL_PRODUCTS, CATEGORIES as INITIAL_CATEGORIES } from '../data/mockData';

const PRODUCTS_KEY = 'luxehome_products';
const ORDERS_KEY = 'luxehome_orders';
const CONTACT_SETTINGS_KEY = 'luxehome_contact_settings';
const CATEGORIES_KEY = 'luxehome_categories';
const HERO_SETTINGS_KEY = 'luxehome_hero_settings';
const SITE_SETTINGS_KEY = 'luxehome_site_settings';
const MENU_SETTINGS_KEY = 'luxehome_menu_settings';
const HOME_SETTINGS_KEY = 'luxehome_home_settings';
const FOOTER_SETTINGS_KEY = 'luxehome_footer_settings';
const THEME_SETTINGS_KEY = 'luxehome_theme_settings';
const USERS_KEY = 'luxehome_users';
const CURRENT_USER_KEY = 'luxehome_current_user';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  brandName: 'LuxeHome',
  slogan: 'Nội thất cao cấp cho không gian sống hiện đại',
  description: 'LuxeHome mang đến những sản phẩm nội thất được tuyển chọn kỹ lưỡng, kết hợp giữa thẩm mỹ, công năng và sự tinh tế.'
};

export const siteSettingsService = {
  getSettings: (): SiteSettings => {
    const stored = localStorage.getItem(SITE_SETTINGS_KEY);
    if (!stored) {
      localStorage.setItem(SITE_SETTINGS_KEY, JSON.stringify(DEFAULT_SITE_SETTINGS));
      return DEFAULT_SITE_SETTINGS;
    }
    return JSON.parse(stored);
  },
  saveSettings: (settings: SiteSettings): void => {
    localStorage.setItem(SITE_SETTINGS_KEY, JSON.stringify(settings));
    window.dispatchEvent(new Event('luxehome-data-updated'));
  },
  resetSettings: (): SiteSettings => {
    localStorage.setItem(SITE_SETTINGS_KEY, JSON.stringify(DEFAULT_SITE_SETTINGS));
    window.dispatchEvent(new Event('luxehome-data-updated'));
    return DEFAULT_SITE_SETTINGS;
  }
};

export const DEFAULT_MENU_SETTINGS: MenuSettings = {
  items: [
    { id: '1', label: 'Trang chủ', path: '/', enabled: true },
    { id: '2', label: 'Sản phẩm', path: '/products', enabled: true },
    { id: '3', label: 'Về chúng tôi', path: '/about', enabled: true },
    { id: '4', label: 'Liên hệ', path: '/contact', enabled: true },
  ]
};

export const menuSettingsService = {
  getSettings: (): MenuSettings => {
    const stored = localStorage.getItem(MENU_SETTINGS_KEY);
    if (!stored) {
      localStorage.setItem(MENU_SETTINGS_KEY, JSON.stringify(DEFAULT_MENU_SETTINGS));
      return DEFAULT_MENU_SETTINGS;
    }
    return JSON.parse(stored);
  },
  saveSettings: (settings: MenuSettings): void => {
    localStorage.setItem(MENU_SETTINGS_KEY, JSON.stringify(settings));
    window.dispatchEvent(new Event('luxehome-data-updated'));
  },
  resetSettings: (): MenuSettings => {
    localStorage.setItem(MENU_SETTINGS_KEY, JSON.stringify(DEFAULT_MENU_SETTINGS));
    window.dispatchEvent(new Event('luxehome-data-updated'));
    return DEFAULT_MENU_SETTINGS;
  }
};

export const DEFAULT_HOME_SETTINGS: HomeSettings = {
  categories: {
    id: 'categories',
    title: 'Khám phá danh mục',
    description: 'Khám phá những sản phẩm nội thất cao cấp được tuyển chọn cho từng không gian trong ngôi nhà.',
    enabled: true
  },
  featuredProducts: {
    id: 'featuredProducts',
    title: 'Sản phẩm tiêu biểu',
    description: 'Những thiết kế được yêu thích nhất tại LuxeHome.',
    enabled: true
  },
  bestSellers: {
    id: 'bestSellers',
    title: 'Bán chạy nhất',
    description: 'Tuyển tập những xu hướng định hình không gian sống hiện đại.',
    enabled: true
  }
};

export const homeSettingsService = {
  getSettings: (): HomeSettings => {
    const stored = localStorage.getItem(HOME_SETTINGS_KEY);
    if (!stored) {
      localStorage.setItem(HOME_SETTINGS_KEY, JSON.stringify(DEFAULT_HOME_SETTINGS));
      return DEFAULT_HOME_SETTINGS;
    }
    return JSON.parse(stored);
  },
  saveSettings: (settings: HomeSettings): void => {
    localStorage.setItem(HOME_SETTINGS_KEY, JSON.stringify(settings));
    window.dispatchEvent(new Event('luxehome-data-updated'));
  },
  resetSettings: (): HomeSettings => {
    localStorage.setItem(HOME_SETTINGS_KEY, JSON.stringify(DEFAULT_HOME_SETTINGS));
    window.dispatchEvent(new Event('luxehome-data-updated'));
    return DEFAULT_HOME_SETTINGS;
  }
};

export const DEFAULT_FOOTER_SETTINGS: FooterSettings = {
  description: 'Mang đến không gian sống đẳng cấp với những thiết kế nội thất tinh tế và độc đáo.',
  columns: [
    {
      id: 'col1',
      title: 'Sản phẩm',
      enabled: true,
      links: [
        { id: 'l1', label: 'Phòng khách', path: '/products?category=Phòng+khách', enabled: true },
        { id: 'l2', label: 'Phòng ngủ', path: '/products?category=Phòng+ngủ', enabled: true },
        { id: 'l3', label: 'Phòng ăn', path: '/products?category=Phòng+bếp+%26+Bàn+ăn', enabled: true },
      ]
    },
    {
      id: 'col2',
      title: 'Hỗ trợ',
      enabled: true,
      links: [
        { id: 'l4', label: 'Chính sách bảo hành', path: '#', enabled: true },
        { id: 'l5', label: 'Chính sách vận chuyển', path: '#', enabled: true },
        { id: 'l6', label: 'Câu hỏi thường gặp', path: '#', enabled: true },
      ]
    }
  ],
  copyright: '© 2024 LuxeHome. Tất cả quyền được bảo lưu.'
};

export const footerSettingsService = {
  getSettings: (): FooterSettings => {
    const stored = localStorage.getItem(FOOTER_SETTINGS_KEY);
    if (!stored) {
      localStorage.setItem(FOOTER_SETTINGS_KEY, JSON.stringify(DEFAULT_FOOTER_SETTINGS));
      return DEFAULT_FOOTER_SETTINGS;
    }
    return JSON.parse(stored);
  },
  saveSettings: (settings: FooterSettings): void => {
    localStorage.setItem(FOOTER_SETTINGS_KEY, JSON.stringify(settings));
    window.dispatchEvent(new Event('luxehome-data-updated'));
  },
  resetSettings: (): FooterSettings => {
    localStorage.setItem(FOOTER_SETTINGS_KEY, JSON.stringify(DEFAULT_FOOTER_SETTINGS));
    window.dispatchEvent(new Event('luxehome-data-updated'));
    return DEFAULT_FOOTER_SETTINGS;
  }
};

export const DEFAULT_THEME_SETTINGS: ThemeSettings = {
  themeMode: 'light'
};

export const themeSettingsService = {
  getSettings: (): ThemeSettings => {
    const stored = localStorage.getItem(THEME_SETTINGS_KEY);
    if (!stored) {
      localStorage.setItem(THEME_SETTINGS_KEY, JSON.stringify(DEFAULT_THEME_SETTINGS));
      return DEFAULT_THEME_SETTINGS;
    }
    return JSON.parse(stored);
  },
  saveSettings: (settings: ThemeSettings): void => {
    localStorage.setItem(THEME_SETTINGS_KEY, JSON.stringify(settings));
    window.dispatchEvent(new Event('luxehome-data-updated'));
  },
  resetSettings: (): ThemeSettings => {
    localStorage.setItem(THEME_SETTINGS_KEY, JSON.stringify(DEFAULT_THEME_SETTINGS));
    window.dispatchEvent(new Event('luxehome-data-updated'));
    return DEFAULT_THEME_SETTINGS;
  }
};

export const DEFAULT_HERO_SETTINGS: HeroSettings = {
  image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1200',
  subtitle: 'Bộ sưu tập nội thất cao cấp 2024',
  title: 'Biến không gian sống\nthành',
  titleHighlight: 'tổ ấm hiện đại',
  description: 'Khám phá bộ sưu tập nội thất được tuyển chọn kỹ lưỡng, mang đến vẻ đẹp tinh tế và tiện nghi cho ngôi nhà của bạn.',
  buttonText: 'Khám phá bộ sưu tập',
  buttonLink: '/products'
};

export const heroSettingsService = {
  getSettings: (): HeroSettings => {
    const stored = localStorage.getItem(HERO_SETTINGS_KEY);
    if (!stored) {
      localStorage.setItem(HERO_SETTINGS_KEY, JSON.stringify(DEFAULT_HERO_SETTINGS));
      return DEFAULT_HERO_SETTINGS;
    }
    return JSON.parse(stored);
  },
  saveSettings: (settings: HeroSettings): void => {
    localStorage.setItem(HERO_SETTINGS_KEY, JSON.stringify(settings));
    window.dispatchEvent(new Event('luxehome-data-updated'));
  },
  resetSettings: (): HeroSettings => {
    localStorage.setItem(HERO_SETTINGS_KEY, JSON.stringify(DEFAULT_HERO_SETTINGS));
    window.dispatchEvent(new Event('luxehome-data-updated'));
    return DEFAULT_HERO_SETTINGS;
  }
};

export const categoryService = {
  getCategories: (): Category[] => {
    const stored = localStorage.getItem(CATEGORIES_KEY);
    if (!stored) {
      const initialWithEnabled = INITIAL_CATEGORIES.map(c => ({...c, enabled: true}));
      localStorage.setItem(CATEGORIES_KEY, JSON.stringify(initialWithEnabled));
      return initialWithEnabled;
    }
    return JSON.parse(stored);
  },
  updateCategory: (id: string, updates: Partial<Category>): Category => {
    const categories = categoryService.getCategories();
    const index = categories.findIndex(c => c.id === id);
    if (index === -1) throw new Error('Category not found');
    
    categories[index] = { ...categories[index], ...updates };
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
    window.dispatchEvent(new Event('luxehome-data-updated'));
    return categories[index];
  }
};

export const DEFAULT_CONTACT_SETTINGS: ContactSettings = {
  facebook: {
    name: "Fanpage LuxeHome",
    url: "https://facebook.com/luxehome",
    enabled: true
  },
  zalo: {
    phone: "0123456789",
    url: "https://zalo.me/0123456789",
    enabled: true
  },
  hotline: {
    phone: "0123 456 789",
    tel: "tel:0123456789",
    label: "Tư vấn miễn phí",
    enabled: true
  },
  email: {
    email: "contact@luxehome.vn",
    mailto: "mailto:contact@luxehome.vn",
    enabled: true
  },
  address: {
    address: "Hà Nội, Việt Nam",
    mapUrl: "https://maps.google.com",
    enabled: true
  },
  workingHours: {
    workingHours: "8:00 - 21:00, Thứ 2 - Chủ nhật",
    enabled: true
  },
  intro: {
    shortDescription: "Nội thất cao cấp cho không gian sống hiện đại"
  }
};

export const contactSettingsService = {
  getContactSettings: (): ContactSettings => {
    const stored = localStorage.getItem(CONTACT_SETTINGS_KEY);
    if (!stored) {
      localStorage.setItem(CONTACT_SETTINGS_KEY, JSON.stringify(DEFAULT_CONTACT_SETTINGS));
      return DEFAULT_CONTACT_SETTINGS;
    }
    return JSON.parse(stored);
  },

  saveContactSettings: (settings: ContactSettings): void => {
    localStorage.setItem(CONTACT_SETTINGS_KEY, JSON.stringify(settings));
  },

  resetContactSettings: (): ContactSettings => {
    localStorage.setItem(CONTACT_SETTINGS_KEY, JSON.stringify(DEFAULT_CONTACT_SETTINGS));
    return DEFAULT_CONTACT_SETTINGS;
  },

  getDefaultContactSettings: (): ContactSettings => {
    return DEFAULT_CONTACT_SETTINGS;
  }
};

export const productService = {
  getProducts: (): Product[] => {
    const stored = localStorage.getItem(PRODUCTS_KEY);
    if (!stored) {
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(INITIAL_PRODUCTS));
      return INITIAL_PRODUCTS;
    }
    return JSON.parse(stored);
  },

  getProductById: (id: string): Product | undefined => {
    const products = productService.getProducts();
    return products.find(p => p.id === id);
  },

  addProduct: (product: Omit<Product, 'id' | 'createdAt'>): Product => {
    const products = productService.getProducts();
    const newProduct: Product = {
      ...product,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    };
    const updated = [newProduct, ...products];
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('luxehome-data-updated'));
    return newProduct;
  },

  updateProduct: (id: string, updates: Partial<Product>): Product => {
    const products = productService.getProducts();
    const index = products.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Product not found');
    
    const updatedProduct = { ...products[index], ...updates };
    products[index] = updatedProduct;
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
    window.dispatchEvent(new Event('luxehome-data-updated'));
    return updatedProduct;
  },

  deleteProduct: (id: string): void => {
    const products = productService.getProducts();
    const filtered = products.filter(p => p.id !== id);
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(filtered));
    window.dispatchEvent(new Event('luxehome-data-updated'));
  }
};

export const orderService = {
  getOrders: (): Order[] => {
    const stored = localStorage.getItem(ORDERS_KEY);
    return stored ? JSON.parse(stored) : [];
  },

  createOrder: (order: Omit<Order, 'id' | 'createdAt'>): Order => {
    const orders = orderService.getOrders();
    const newOrder: Order = {
      ...order,
      id: `ORD-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      createdAt: new Date().toISOString(),
    };
    const updated = [newOrder, ...orders];
    localStorage.setItem(ORDERS_KEY, JSON.stringify(updated));
    return newOrder;
  },

  updateOrderStatus: (id: string, status: Order['status']): void => {
    const orders = orderService.getOrders();
    const index = orders.findIndex(o => o.id === id);
    if (index !== -1) {
      orders[index].status = status;
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    }
  }
};

export const INITIAL_USERS: User[] = [
  {
    id: 'ADMIN-001',
    fullName: 'Lâm Nguyên',
    email: 'admin@luxehome.vn',
    password: 'admin123',
    role: 'admin',
    status: 'active',
    memberType: 'vip',
    registeredAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days ago
    totalOrders: 0,
    totalSpent: 0,
    phone: '0987654321',
  },
  {
    id: 'CUST-001',
    fullName: 'Nguyễn Văn A',
    email: 'khachhang1@example.com',
    password: '123456',
    role: 'customer',
    status: 'active',
    memberType: 'new',
    registeredAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    totalOrders: 1,
    totalSpent: 15000000,
    phone: '0123456789',
    address: 'Hà Nội'
  },
  {
    id: 'CUST-002',
    fullName: 'Trần Thị B',
    email: 'khachhang2@example.com',
    password: '123456',
    role: 'customer',
    status: 'active',
    memberType: 'vip',
    registeredAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    totalOrders: 5,
    totalSpent: 120000000,
    phone: '0901234567',
    address: 'TP. Hồ Chí Minh'
  },
];

export const userService = {
  getUsers: (): User[] => {
    const stored = localStorage.getItem(USERS_KEY);
    if (!stored) {
      localStorage.setItem(USERS_KEY, JSON.stringify(INITIAL_USERS));
      return INITIAL_USERS;
    }
    return JSON.parse(stored);
  },

  getCurrentUser: (): User | null => {
    const stored = localStorage.getItem(CURRENT_USER_KEY);
    if (!stored) return null;
    return JSON.parse(stored);
  },

  setCurrentUser: (user: User | null): void => {
    if (user) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(CURRENT_USER_KEY);
    }
    window.dispatchEvent(new Event('luxehome-user-updated'));
  },

  getUserById: (id: string): User | undefined => {
    const users = userService.getUsers();
    return users.find(u => u.id === id);
  },

  addUser: (user: Omit<User, 'id' | 'registeredAt' | 'totalOrders' | 'totalSpent' | 'status' | 'memberType'>): User => {
    const users = userService.getUsers();
    
    // Check if email already exists
    if (users.some(u => u.email === user.email)) {
      throw new Error('Email đã được sử dụng');
    }

    const newUser: User = {
      ...user,
      id: `CUST-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      registeredAt: new Date().toISOString(),
      status: 'active',
      memberType: 'new',
      totalOrders: 0,
      totalSpent: 0
    };
    
    const updated = [newUser, ...users];
    localStorage.setItem(USERS_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('luxehome-users-updated'));
    return newUser;
  },

  updateUser: (id: string, updates: Partial<User>): User => {
    const users = userService.getUsers();
    const index = users.findIndex(u => u.id === id);
    if (index === -1) throw new Error('User not found');
    
    // Update currentUser if it's the one being modified
    const currentUser = userService.getCurrentUser();
    const updatedUser = { ...users[index], ...updates };
    
    if (currentUser?.id === id) {
      userService.setCurrentUser({ ...currentUser, ...updates });
    }

    users[index] = updatedUser;
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    window.dispatchEvent(new Event('luxehome-users-updated'));
    return updatedUser;
  },

  deleteUser: (id: string): void => {
    const users = userService.getUsers();
    const filtered = users.filter(u => u.id !== id);
    localStorage.setItem(USERS_KEY, JSON.stringify(filtered));
    window.dispatchEvent(new Event('luxehome-users-updated'));
  },

  login: (email: string, password: string): User => {
    const users = userService.getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      throw new Error('Email hoặc mật khẩu không chính xác');
    }
    
    if (user.status === 'blocked') {
      throw new Error('Tài khoản của bạn đã bị khóa');
    }

    const updatedUser = { ...user, lastLogin: new Date().toISOString() };
    userService.updateUser(user.id, { lastLogin: updatedUser.lastLogin });
    userService.setCurrentUser(updatedUser);
    
    return updatedUser;
  },

  logout: (): void => {
    userService.setCurrentUser(null);
  }
};
