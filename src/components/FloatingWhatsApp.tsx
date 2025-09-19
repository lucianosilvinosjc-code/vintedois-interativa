import { MessageCircle, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const FloatingWhatsApp = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  
  useEffect(() => {
    // Show the floating button after 3 seconds
    const timer = setTimeout(() => {
      setIsVisible(true);
      // Show tooltip after button appears
      setTimeout(() => setShowTooltip(true), 500);
      // Hide tooltip after 5 seconds
      setTimeout(() => setShowTooltip(false), 5500);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/5512974115787?text=Ol%C3%A1!%20vim%20atrav%C3%A9s%20do%20site%20para%20realizar%20o%20teste%20com%20o%20agente%20de%20IA.', '_blank');
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Tooltip */}
      {showTooltip && (
        <div className="absolute bottom-16 right-0 mb-2 animate-fade-in">
          <div className="bg-card text-card-foreground p-4 rounded-lg shadow-lg border max-w-xs relative">
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute top-2 right-2 text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
            <p className="text-sm pr-6">
              <strong>🤖 Oi! Nossa IA está online!</strong><br />
              Clique aqui para conversar agora mesmo e conhecer nossas soluções de automação.
            </p>
            {/* Arrow pointing down */}
            <div className="absolute top-full right-6 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-card"></div>
          </div>
        </div>
      )}
      
      {/* WhatsApp Button */}
      <Button
        onClick={handleWhatsAppClick}
        variant="whatsapp"
        size="icon"
        className="w-16 h-16 rounded-full animate-float shadow-lg hover:shadow-xl"
      >
        <MessageCircle className="w-8 h-8" />
        <span className="sr-only">Conversar no WhatsApp</span>
      </Button>
      
      {/* Pulse animation ring */}
      <div className="absolute inset-0 w-16 h-16 rounded-full bg-primary/20 animate-ping"></div>
    </div>
  );
};

export default FloatingWhatsApp;