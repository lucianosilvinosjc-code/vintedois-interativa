import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle, Settings2, Rocket, CheckCircle } from "lucide-react";

const HowItWorks = () => {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/5512974115787?text=Ol%C3%A1!%20vim%20atrav%C3%A9s%20do%20site%20para%20realizar%20o%20teste%20com%20o%20agente%20de%20IA.', '_blank');
  };

  const steps = [
    {
      step: "01",
      icon: MessageCircle,
      title: "Análise do Seu Negócio",
      description: "Conversamos com você para entender suas necessidades, processos atuais e objetivos. Identificamos as melhores oportunidades de automação.",
      duration: "1-2 dias"
    },
    {
      step: "02", 
      icon: Settings2,
      title: "Desenvolvimento Personalizado",
      description: "Criamos e treinamos sua IA personalizada, configuramos integrações e desenvolvemos os fluxos de automação específicos para seu negócio.",
      duration: "7-14 dias"
    },
    {
      step: "03",
      icon: Rocket,
      title: "Implementação e Testes",
      description: "Colocamos sua IA no ar, realizamos testes extensivos e ajustes finos. Treinamos sua equipe para aproveitar ao máximo a solução.",
      duration: "2-3 dias"
    },
    {
      step: "04",
      icon: CheckCircle,
      title: "Suporte Contínuo",
      description: "Oferecemos suporte técnico 24/7, monitoramento constante e melhorias contínuas baseadas nos dados de performance.",
      duration: "Contínuo"
    }
  ];

  const benefits = [
    "Implementação rápida (15-20 dias)",
    "ROI positivo em 30 dias",
    "Suporte técnico 24/7",
    "Atualizações automáticas",
    "Garantia de performance",
    "Treinamento completo da equipe"
  ];

  return (
    <section id="como-funciona" className="py-20 bg-accent">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-6">
            Como <span className="text-primary">Funciona</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Um processo simples e eficiente para transformar seu atendimento com IA. 
            Do planejamento ao go-live em poucas semanas.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {steps.map((step, index) => (
            <div key={index} className="relative animate-scale-in" style={{ animationDelay: `${index * 0.2}s` }}>
              <Card className="p-8 text-center gradient-card border-0 btn-float h-full">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>
                
                <div className="text-3xl font-bold text-primary mb-2">{step.step}</div>
                
                <h3 className="text-xl font-semibold text-secondary mb-4">
                  {step.title}
                </h3>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {step.description}
                </p>
                
                <div className="inline-block bg-primary/10 text-primary text-sm font-medium px-3 py-1 rounded-full">
                  {step.duration}
                </div>
              </Card>
              
              {/* Arrow for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <ArrowRight className="w-8 h-8 text-primary" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Benefits & CTA */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-in-left">
            <h3 className="text-3xl font-bold text-secondary mb-6">
              Por que Escolher a Vintedois?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                  <span className="text-muted-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="text-center lg:text-left animate-slide-in-right">
            <h3 className="text-2xl font-bold text-secondary mb-4">
              Vamos Começar Hoje Mesmo?
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Clique no botão abaixo e fale diretamente com nossa IA. Ela irá entender 
              suas necessidades e agendar uma conversa com nossos especialistas.
            </p>
            
            <Button variant="cta" size="xl" onClick={handleWhatsAppClick} className="group w-full lg:w-auto">
              <MessageCircle className="w-5 h-5" />
              Começar Agora - É Grátis
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <p className="text-sm text-muted-foreground mt-4">
              🚀 <strong>Experimente nossa IA agora!</strong> Sem compromisso, sem custo inicial.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;