export type Locale = "en" | "ar";

export interface Service {
  id: string;
  slug: string;
  icon: string;
  imageUrl?: string;
  isFeatured: boolean;
  orderIndex: number;
  status: "published" | "draft";
  translations: {
    [key in Locale]?: {
      title: string;
      subtitle?: string;
      description: string;
      shortDescription: string;
      features: string[];
      process?: ProcessStep[];
      deliverables?: string[];
    };
  };
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface Package {
  id: string;
  slug: string;
  serviceId?: string;
  price: number;
  currency: string;
  isPopular: boolean;
  isFeatured: boolean;
  orderIndex: number;
  status: "published" | "draft";
  translations: {
    [key in Locale]?: {
      name: string;
      description: string;
      features: string[];
    };
  };
}

export interface PortfolioItem {
  id: string;
  slug: string;
  serviceId?: string;
  clientName: string;
  clientLogo?: string;
  featuredImage: string;
  galleryImages?: string[];
  technologies?: string[];
  projectUrl?: string;
  completionDate?: string;
  isFeatured: boolean;
  orderIndex: number;
  status: "published" | "draft";
  translations: {
    [key in Locale]?: {
      title: string;
      subtitle?: string;
      description: string;
      challenge?: string;
      solution?: string;
      results?: string;
    };
  };
}

export interface BlogPost {
  id: string;
  slug: string;
  authorId: string;
  category: string;
  featuredImage: string;
  readingTime: number;
  views: number;
  isFeatured: boolean;
  publishedAt?: string;
  status: "published" | "draft";
  translations: {
    [key in Locale]?: {
      title: string;
      excerpt: string;
      content: string;
      tags?: string[];
    };
  };
}

export interface Testimonial {
  id: string;
  clientName: string;
  clientPosition?: string;
  clientCompany?: string;
  clientPhoto?: string;
  rating: number;
  isFeatured: boolean;
  status: "published" | "pending";
  translations: {
    [key in Locale]?: {
      content: string;
    };
  };
}

export interface Inquiry {
  id: string;
  type: "contact" | "quote";
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject?: string;
  message: string;
  services?: string[];
  budgetRange?: string;
  timeline?: string;
  attachments?: string[];
  status: "new" | "in_progress" | "completed";
  locale: Locale;
  createdAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  position: string;
  photo: string;
  bio?: string;
  socialLinks?: {
    linkedin?: string;
    twitter?: string;
    github?: string;
  };
}

export interface FAQ {
  id: string;
  orderIndex: number;
  translations: {
    [key in Locale]?: {
      question: string;
      answer: string;
    };
  };
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface StatItem {
  value: string | number;
  label: string;
  suffix?: string;
}
