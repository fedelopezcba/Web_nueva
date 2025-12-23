import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
          
          <div className="md:w-1/2 relative h-64 md:h-auto">
             <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Team working together" 
              className="absolute inset-0 w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-brand-orange/20 mix-blend-overlay"></div>
          </div>

          <div className="md:w-1/2 p-8 md:p-16 text-white">
            <h3 className="text-3xl font-bold mb-6">Sobre Design Flop</h3>
            <p className="text-gray-300 mb-8 leading-relaxed text-lg">
              No somos la agencia típica que usa términos complicados para cobrarte de más. Somos un equipo apasionado por el diseño funcional. Creemos que una web no solo debe ser bonita, sino que debe servir como un motor para tu negocio.
            </p>
            
            <ul className="space-y-4">
              {[
                "Atención personalizada y humana.",
                "Diseños pensados en tu cliente ideal.",
                "Tiempos de entrega rápidos y reales.",
                "Soporte post-entrega garantizado."
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="text-brand-orange flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-200">{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;