import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import logo from "@/assets/logo.png";
import heroSpace from "@/assets/hero-space.jpg";

const Hero = () => {
  const handleWhatsApp = () => {
    window.open("https://wa.me/5534999254045", "_blank");
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background space image */}
      <div className="absolute inset-0 opacity-30">
        <img
          src={heroSpace}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background"></div>

      <div className="container mx-auto px-4 text-center relative z-10 fade-in-up">
        <div className="mb-12 flex justify-center">
          <img
            src={logo}
            alt="W-LINK Logo"
            className="w-full max-w-md md:max-w-2xl h-auto animate-fade-in"
          />
        </div>

        <h1 className="text-3xl md:text-5xl lg:text-6xl font-extralight mb-6 tracking-wide text-shadow-glow">
          Conectando o Futuro
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto font-light">
          Soluções tecnológicas avançadas para empresas e residências.
          <br />
          Da conectividade espacial ao suporte técnico especializado.
        </p>

        <Button
          onClick={handleWhatsApp}
          size="lg"
          className="bg-foreground text-background hover:bg-foreground/90 font-light tracking-wide group"
        >
          <MessageCircle className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
          Fale Conosco
        </Button>
      </div>
    </section>
  );
};

export default Hero;
