import { MessageCircle, Mail, Phone, MapPin, Instagram, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
const Footer = () => {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/5512974115787?text=Ol%C3%A1!%20vim%20atrav%C3%A9s%20do%20site%20para%20realizar%20o%20teste%20com%20o%20agente%20de%20IA.', '_blank');
  };
  const currentYear = new Date().getFullYear();
  return <footer className="bg-secondary text-secondary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              
              <div className="text-xl font-bold">
                Vintedois <span className="text-primary">Interativa</span>
              </div>
            </div>
            <p className="text-secondary-foreground/80 mb-6 leading-relaxed max-w-md">
              Especialistas em Gestão de Automações e IA. Criamos agentes inteligentes 
              que revolucionam o atendimento ao cliente e otimizam processos de negócio.
            </p>
            <Button variant="whatsapp" onClick={handleWhatsAppClick}>
              <MessageCircle className="w-4 h-4" />
              Fale Conosco
            </Button>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-primary">Serviços</h3>
            <ul className="space-y-2 text-secondary-foreground/80">
              <li>
                <a href="#servicos" className="hover:text-primary transition-colors">
                  Agendamento Inteligente
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-primary transition-colors">
                  Atendimento por IA
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-primary transition-colors">
                  Automação de Processos
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-primary transition-colors">
                  Analytics e Relatórios
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-primary">Contato</h3>
            <div className="space-y-3 text-secondary-foreground/80">
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-3 text-primary flex-shrink-0" />
                <span>(12) 97411-5787</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-3 text-primary flex-shrink-0" />
                <span className="px-0">vintedois.interativa@gmail.com</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-3 text-primary flex-shrink-0" />
                <span>São José dos Campos, SP</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4 mt-6">
              <a href="#" className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-secondary-foreground/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-secondary-foreground/60 mb-4 md:mb-0">
              © {currentYear} Vintedois Interativa. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6 text-sm text-secondary-foreground/60">
              <a href="#" className="hover:text-primary transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Termos de Uso
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                LGPD
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;