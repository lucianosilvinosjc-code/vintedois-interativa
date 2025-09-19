import { Card } from "@/components/ui/card";
import { Bot, Brain, Smartphone, Clock } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Bot,
      title: "Agentes de IA Personalizados",
      description: "Desenvolvemos agentes inteligentes customizados para o seu negócio, capazes de entender e responder como um especialista."
    },
    {
      icon: Brain,
      title: "Automação Inteligente",
      description: "Sistemas que aprendem e evoluem, automatizando processos complexos com precisão e eficiência."
    },
    {
      icon: Smartphone,
      title: "Integração WhatsApp",
      description: "Seus clientes são atendidos diretamente no WhatsApp por nossa IA, proporcionando uma experiência familiar e natural."
    },
    {
      icon: Clock,
      title: "Disponibilidade Total",
      description: "Atendimento 24 horas por dia, 7 dias por semana, sem pausas, feriados ou limitações humanas."
    }
  ];

  return (
    <section id="sobre" className="py-20 bg-accent">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-6">
            Sobre a <span className="text-primary">Vintedois Interativa</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Somos especialistas em transformar a forma como empresas se relacionam com seus clientes. 
            Através de tecnologias avançadas de IA, criamos soluções que automatizam e otimizam 
            processos de atendimento e agendamento.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="p-6 text-center gradient-card border-0 animate-scale-in btn-float"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-secondary mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>

        {/* Company Mission */}
        <div className="mt-20 text-center animate-fade-in">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-secondary mb-6">Nossa Missão</h3>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Democratizar o acesso a tecnologias avançadas de IA, permitindo que empresas de todos os tamanhos 
              ofereçam um atendimento excepcional e automatizado aos seus clientes. Acreditamos que a inteligência 
              artificial deve ser uma ferramenta acessível e poderosa para o crescimento dos negócios.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">+100</div>
                <div className="text-muted-foreground">Empresas Atendidas</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">+50k</div>
                <div className="text-muted-foreground">Agendamentos Automatizados</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">98%</div>
                <div className="text-muted-foreground">Satisfação dos Clientes</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;