import { Button } from "@/components/ui/button";
import { MessageCircle, Menu, X } from "lucide-react";
import { useState } from "react";
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/5512974115787?text=Ol%C3%A1!%20vim%20atrav%C3%A9s%20do%20site%20para%20realizar%20o%20teste%20com%20o%20agente%20de%20IA.', '_blank');
  };
  return <header className="fixed top-0 w-full z-50 glass-effect border-b border-border/20">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            
            <div className="text-xl font-bold text-secondary">
              Vintedois <span className="text-primary">Interativa</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#sobre" className="text-foreground hover:text-primary transition-colors">
              Sobre
            </a>
            <a href="#servicos" className="text-foreground hover:text-primary transition-colors">
              Serviços
            </a>
            <a href="#como-funciona" className="text-foreground hover:text-primary transition-colors">
              Como Funciona
            </a>
            <a href="#contato" className="text-foreground hover:text-primary transition-colors">
              Contato
            </a>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button variant="whatsapp" onClick={handleWhatsAppClick}>
              <MessageCircle className="w-4 h-4" />
              Falar com IA
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Navigation */}
        {isMenuOpen && <div className="md:hidden mt-4 pb-4 border-t border-border/20 pt-4">
            <div className="flex flex-col space-y-4">
              <a href="#sobre" className="text-foreground hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
                Sobre
              </a>
              <a href="#servicos" className="text-foreground hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
                Serviços
              </a>
              <a href="#como-funciona" className="text-foreground hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
                Como Funciona
              </a>
              <a href="#contato" className="text-foreground hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
                Contato
              </a>
              <Button variant="whatsapp" onClick={handleWhatsAppClick} className="w-fit">
                <MessageCircle className="w-4 h-4" />
                Falar com IA
              </Button>
            </div>
          </div>}
      </div>
    </header>;
};
export default Header;