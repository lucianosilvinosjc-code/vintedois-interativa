import { Button } from "@/components/ui/button";
import { Bot, Zap, MessageCircle, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-ai-automation.jpg";

const Hero = () => {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/5512974115787?text=Ol%C3%A1!%20vim%20atrav%C3%A9s%20do%20site%20para%20realizar%20o%20teste%20com%20o%20agente%20de%20IA.', '_blank');
  };

  return (
    <section id="hero" className="min-h-screen flex items-center relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="AI and Automation Technology"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 gradient-hero opacity-90"></div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 right-10 animate-float">
        <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center backdrop-blur-sm">
          <Bot className="w-8 h-8 text-primary-light" />
        </div>
      </div>
      
      <div className="absolute bottom-32 left-10 animate-float" style={{ animationDelay: '1s' }}>
        <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center backdrop-blur-sm">
          <Zap className="w-6 h-6 text-primary-light" />
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold text-background mb-6 leading-tight">
              Automações <span className="text-primary-light">Inteligentes</span><br />
              que <span className="text-primary-light">Revolucionam</span><br />
              seu Negócio
            </h1>
            
            <p className="text-xl md:text-2xl text-background/90 mb-8 max-w-2xl leading-relaxed">
              Especialistas em Gestão de Automações e IA. Criamos agentes inteligentes 
              para agendamentos de serviços que trabalham 24/7 para sua empresa.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 animate-slide-in-left" style={{ animationDelay: '0.3s' }}>
              <Button 
                variant="cta" 
                size="xl" 
                onClick={handleWhatsAppClick}
                className="group"
              >
                <MessageCircle className="w-5 h-5" />
                Converse com Nossa IA Agora
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button variant="hero" size="xl">
                Saiba Mais
              </Button>
            </div>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 animate-slide-in-right" style={{ animationDelay: '0.6s' }}>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-light mb-2">24/7</div>
              <div className="text-background/80">Atendimento Automático</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-light mb-2">95%</div>
              <div className="text-background/80">Taxa de Conversão</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-light mb-2">∞</div>
              <div className="text-background/80">Capacidade de Atendimento</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;