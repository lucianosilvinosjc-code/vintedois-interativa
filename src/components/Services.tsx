import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, MessageSquare, Settings, BarChart3, Users, Shield, MessageCircle } from "lucide-react";

const Services = () => {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/5512974115787?text=Ol%C3%A1!%20vim%20atrav%C3%A9s%20do%20site%20para%20realizar%20o%20teste%20com%20o%20agente%20de%20IA.', '_blank');
  };

  const services = [
    {
      icon: Calendar,
      title: "Agendamento Inteligente",
      description: "IA especializada em agendamentos que entende disponibilidade, preferências do cliente e otimiza sua agenda automaticamente.",
      features: ["Confirmação automática", "Reagendamentos", "Lembretes personalizados", "Integração com calendários"]
    },
    {
      icon: MessageSquare,
      title: "Atendimento por IA",
      description: "Chatbots avançados que conversam naturalmente com seus clientes, respondendo dúvidas e qualificando leads 24/7.",
      features: ["Respostas humanizadas", "Qualificação de leads", "Transferência inteligente", "Múltiplos idiomas"]
    },
    {
      icon: Settings,
      title: "Automação de Processos",
      description: "Automatizamos fluxos completos desde o primeiro contato até o pós-venda, integrando todos os sistemas da sua empresa.",
      features: ["Workflows personalizados", "Integração CRM", "Notificações automáticas", "Relatórios em tempo real"]
    },
    {
      icon: BarChart3,
      title: "Analytics e Relatórios",
      description: "Dashboards inteligentes que mostram métricas importantes e insights sobre o comportamento dos seus clientes.",
      features: ["Métricas de conversão", "Análise de sentimento", "Relatórios customizados", "Previsões IA"]
    },
    {
      icon: Users,
      title: "Gestão de Clientes",
      description: "Sistema completo de CRM integrado com IA para gerenciar relacionamentos e maximizar o lifetime value.",
      features: ["Perfil completo do cliente", "Histórico de interações", "Segmentação automática", "Campanhas personalizadas"]
    },
    {
      icon: Shield,
      title: "Segurança e Compliance",
      description: "Proteção de dados avançada e compliance com LGPD, garantindo segurança total das informações dos clientes.",
      features: ["Criptografia avançada", "Conformidade LGPD", "Auditoria completa", "Backup automático"]
    }
  ];

  return (
    <section id="servicos" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-6">
            Nossos <span className="text-primary">Serviços</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Soluções completas de IA e automação para transformar seu atendimento ao cliente 
            e otimizar seus processos de agendamento e vendas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card 
              key={index}
              className="p-8 gradient-card border-0 btn-float animate-scale-in h-full"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <service.icon className="w-8 h-8 text-primary" />
              </div>
              
              <h3 className="text-2xl font-semibold text-secondary mb-4">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center animate-fade-in">
          <div className="max-w-2xl mx-auto mb-8">
            <h3 className="text-3xl font-bold text-secondary mb-4">
              Pronto para Revolucionar seu Atendimento?
            </h3>
            <p className="text-lg text-muted-foreground">
              Converse agora mesmo com nossa IA e descubra como podemos transformar seu negócio. 
              É gratuito e sem compromisso!
            </p>
          </div>
          
          <Button variant="cta" size="xl" onClick={handleWhatsAppClick} className="group">
            <MessageCircle className="w-5 h-5" />
            Falar com Nossa IA Especialista
          </Button>
          
          <p className="text-sm text-muted-foreground mt-4">
            ✨ <strong>Teste nossa IA agora mesmo!</strong> Ao clicar no botão acima, você será atendido 
            por um de nossos agentes de IA personalizados.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;