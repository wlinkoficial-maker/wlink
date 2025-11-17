import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MessageCircle, Mail, MapPin } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = `Olá! Meu nome é ${formData.name}. ${formData.message}`;
    const whatsappUrl = `https://wa.me/5534999254045?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, "_blank");
    
    toast({
      title: "Mensagem enviada!",
      description: "Redirecionando para o WhatsApp...",
    });
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-extralight mb-4 tracking-wide text-shadow-glow">
            Entre em Contato
          </h2>
          <p className="text-lg text-muted-foreground font-light">
            Estamos prontos para atender suas necessidades tecnológicas
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <MessageCircle className="h-6 w-6 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-light text-lg mb-1">WhatsApp</h3>
                <p className="text-muted-foreground text-sm font-light">
                  +55 (34) 99925-4045
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <Mail className="h-6 w-6 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-light text-lg mb-1">E-mail</h3>
                <p className="text-muted-foreground text-sm font-light">
                  wlink.oficial@gmail.com
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <MapPin className="h-6 w-6 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-light text-lg mb-1">Endereço</h3>
                <p className="text-muted-foreground text-sm font-light">
                  Coromandel - MG
                  <br />
                  
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Input
                placeholder="Seu nome"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="bg-card border-border focus:border-foreground/50"
              />
            </div>
            <div>
              <Input
                type="email"
                placeholder="Seu e-mail"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="bg-card border-border focus:border-foreground/50"
              />
            </div>
            <div>
              <Textarea
                placeholder="Sua mensagem"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                className="bg-card border-border focus:border-foreground/50 min-h-[150px]"
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-foreground text-background hover:bg-foreground/90 font-light tracking-wide group"
            >
              <MessageCircle className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
              Enviar via WhatsApp
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
