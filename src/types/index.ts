export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  category: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  text: string;
  avatar: string;
}

export interface User {
  id: number;
  username: string;
  email: string;
  avatar?: string;
}

export interface SearchResult {
  page: string;
  title: string;
  excerpt: string;
  url: string;
}

export interface FormValidation {
  isValid: boolean;
  message: string;
  field?: string;
}

export interface ContactForm {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface LoginForm {
  username: string;
  password: string;
}

export interface Theme {
  isDark: boolean;
}

export interface CarouselItem {
  id: number;
  title: string;
  description: string;
  image: string;
  link?: string;
} 