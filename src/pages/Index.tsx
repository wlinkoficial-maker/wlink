import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ServiceSection from "@/components/ServiceSection";
import Contact from "@/components/Contact";
import starlinkImg from "@/assets/starlink-section.jpg";
import digitalImg from "@/assets/digital-services.jpg";
import computerImg from "@/assets/computer-tech.jpg";
import mobileImg from "@/assets/mobile-tech.jpg";
import spaceBackground from "@/assets/space-background.jpg";
import {
  Satellite,
  Wifi,
  Package,
  ShoppingBag,
  Globe,
  Smartphone,
  Megaphone,
  Bot,
  Wrench,
  Zap,
  HardDrive,
  Monitor,
  Cpu,
  Battery,
  Search,
} from "lucide-react";

const Index = () => {
  const starlinkServices = [
    {
      title: "Instalação Starlink",
      description: "Instalação profissional e configuração completa do seu sistema Starlink",
      icon: <Satellite className="h-10 w-10" />,
    },
    {
      title: "Venda de Kits",
      description: "Kits completos Starlink originais com garantia oficial",
      icon: <Package className="h-10 w-10" />,
    },
    {
      title: "Aluguel",
      description: "Alugue equipamentos Starlink para eventos ou uso temporário",
      icon: <Wifi className="h-10 w-10" />,
    },
    {
      title: "Acessórios",
      description: "Cabos, suportes, extensores e todos os acessórios necessários",
      icon: <ShoppingBag className="h-10 w-10" />,
    },
  ];

  const digitalServices = [
    {
      title: "Criação de Sites",
      description: "Sites modernos, responsivos e otimizados para seu negócio",
      icon: <Globe className="h-10 w-10" />,
    },
    {
      title: "Desenvolvimento de Apps",
      description: "Aplicativos mobile personalizados para iOS e Android",
      icon: <Smartphone className="h-10 w-10" />,
    },
    {
      title: "Design & Anúncios",
      description: "Criação de flyers, posts e materiais publicitários profissionais",
      icon: <Megaphone className="h-10 w-10" />,
    },
    {
      title: "IA & Automação",
      description: "Chatbots inteligentes e automações para seu atendimento",
      icon: <Bot className="h-10 w-10" />,
    },
  ];

  const computerServices = [
    {
      title: "Manutenção Geral",
      description: "Diagnóstico completo e reparos em computadores e notebooks",
      icon: <Wrench className="h-10 w-10" />,
    },
    {
      title: "Otimização",
      description: "Limpeza de sistema, remoção de vírus e aceleração de desempenho",
      icon: <Zap className="h-10 w-10" />,
    },
    {
      title: "Instalação",
      description: "Instalação de programas, sistemas operacionais e drivers",
      icon: <HardDrive className="h-10 w-10" />,
    },
    {
      title: "Montagem",
      description: "Montagem de PCs personalizados para suas necessidades",
      icon: <Cpu className="h-10 w-10" />,
    },
  ];

  const mobileServices = [
    {
      title: "Manutenção iPhone",
      description: "Reparos especializados em todos os modelos de iPhone",
      icon: <Smartphone className="h-10 w-10" />,
    },
    {
      title: "Troca de Telas",
      description: "Substituição de telas originais e premium com garantia",
      icon: <Monitor className="h-10 w-10" />,
    },
    {
      title: "Troca de Baterias",
      description: "Baterias originais para restaurar a autonomia do seu iPhone",
      icon: <Battery className="h-10 w-10" />,
    },
    {
      title: "Diagnóstico",
      description: "Análise técnica completa e orçamento sem compromisso",
      icon: <Search className="h-10 w-10" />,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <ServiceSection
        id="starlink"
        title="Starlink"
        description="Internet de alta velocidade via satélite para qualquer lugar"
        image={starlinkImg}
        services={starlinkServices}
      />
      <ServiceSection
        id="digital"
        title="Serviços Digitais"
        description="Soluções completas para sua presença digital"
        image={digitalImg}
        services={digitalServices}
      />
      <ServiceSection
        id="computer"
        title="Técnico em Computadores"
        description="Suporte técnico especializado para PCs e notebooks"
        image={computerImg}
        services={computerServices}
      />
      <ServiceSection
        id="mobile"
        title="Técnico Mobile"
        description="Assistência técnica premium para dispositivos Apple"
        image={mobileImg}
        services={mobileServices}
      />
      <Contact />
      
      <footer className="relative border-t border-border py-12 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src={spaceBackground}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <p className="text-sm text-muted-foreground font-light mb-2">
            © 2025 W-LINK. Todos os direitos reservados.
          </p>
          <p className="text-xs text-muted-foreground/60 font-light">
            Conectando o futuro, um satélite de cada vez.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
