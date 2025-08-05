import { Project, Testimonial, CarouselItem } from '../types';

export const projects: Project[] = [
  {
    id: 1,
    title: "Sistema de Gestão Escolar",
    description: "Plataforma completa para administração de escolas, com portal para alunos e professores.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop",
    technologies: ["Django", "PostgreSQL", "React"],
    category: "Django"
  },
  {
    id: 2,
    title: "Aplicativo de Delivery",
    description: "App mobile para iOS e Android com geolocalização e pagamento integrado.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
    technologies: ["React Native", "Firebase"],
    category: "React"
  },
  {
    id: 3,
    title: "E-commerce Moderno",
    description: "Loja virtual com sistema de pagamentos, gestão de estoque e painel administrativo.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
    technologies: ["PHP", "MySQL", "JavaScript"],
    category: "PHP"
  },
  {
    id: 4,
    title: "API REST para Microserviços",
    description: "API robusta para integração entre sistemas com autenticação JWT e documentação Swagger.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop",
    technologies: ["Node.js", "Express", "MongoDB"],
    category: "Node.js"
  },
  {
    id: 5,
    title: "Dashboard Analytics",
    description: "Painel de controle com gráficos interativos e relatórios em tempo real.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
    technologies: ["React", "TypeScript", "D3.js"],
    category: "React"
  },
  {
    id: 6,
    title: "Sistema de Blog",
    description: "Plataforma de blog com editor rico, categorização e sistema de comentários.",
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=300&fit=crop",
    technologies: ["Django", "PostgreSQL", "Bootstrap"],
    category: "Django"
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Carlos Andrade",
    role: "Gerente",
    company: "OfficeMax",
    text: "Trabalhar com o Maykol foi um divisor de águas. Ele não apenas consertou nosso hardware, mas otimizou todo o sistema.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 2,
    name: "Maria Silva",
    role: "CEO",
    company: "TechStart",
    text: "Excelente profissional! Entregou o projeto no prazo e superou nossas expectativas. Recomendo fortemente.",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 3,
    name: "João Santos",
    role: "Diretor de TI",
    company: "Inovação Digital",
    text: "A qualidade do código e a atenção aos detalhes são impressionantes. Um verdadeiro especialista em desenvolvimento.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
  }
];

export const carouselItems: CarouselItem[] = [
  {
    id: 1,
    title: "Desenvolvimento Web Moderno",
    description: "Criamos soluções web responsivas e performáticas usando as melhores tecnologias do mercado.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop",
    link: "/services"
  },
  {
    id: 2,
    title: "Aplicações Mobile",
    description: "Desenvolvimento de aplicativos nativos e híbridos para iOS e Android com foco na experiência do usuário.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=400&fit=crop",
    link: "/mobile"
  },
  {
    id: 3,
    title: "Consultoria em TI",
    description: "Oferecemos consultoria especializada para otimizar seus processos e sistemas de tecnologia.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=400&fit=crop",
    link: "/consulting"
  }
];

export const technologies = ["Todos", "React", "Django", "PHP", "Node.js", "Python"];

export const pages = [
  { name: "Início", url: "/", content: "Estudando Django e Data Science com Python..." },
  { name: "Portfólio", url: "/portfolio", content: "Tecnologias: Django, PostgreSQL, React..." },
  { name: "Serviços", url: "/services", content: "Oferecemos desenvolvimento web, mobile e consultoria..." },
  { name: "Contato", url: "/contact", content: "Entre em contato conosco para mais informações..." }
]; 