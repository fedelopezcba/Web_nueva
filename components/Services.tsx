import React from 'react';
import { Monitor, ShoppingBag, Search, Rocket, Smartphone, Settings } from 'lucide-react';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  {
    title: 'Landing Pages',
    description: 'Páginas de alto impacto diseñadas para convertir visitantes en clientes potenciales. Ideales para campañas.',
    icon: <Rocket size={32} />
  },
  {
    title: 'Webs Corporativas',
    description: 'Sitios web profesionales para Pymes y profesionales que buscan fortalecer su presencia digital.',
    icon: <Monitor size={32} />
  },
  {
    title: 'E-commerce',
    description: 'Tiendas online autogestionables, seguras y optimizadas para vender las 24 horas del día.',
    icon: <ShoppingBag size={32} />
  },
  {
    title: 'Diseño Responsive',
    description: 'Tu sitio se verá perfecto en celulares, tablets y computadoras. Priorizamos la experiencia móvil.',
    icon: <Smartphone size={32} />
  },
  {
    title: 'SEO Básico',
    description: 'Estructuramos tu web para que Google la entienda y te encuentren más fácilmente.',
    icon: <Search size={32} />
  },
  {
    title: 'Mantenimiento',
    description: 'Nos encargamos de las actualizaciones y la seguridad para que tú solo te ocupes de tu negocio.',
    icon: <Settings size={32} />
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-white dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-brand-orange font-bold text-lg uppercase tracking-wider mb-2">Qué hacemos</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Soluciones digitales para Pymes</h3>
          <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Nos especializamos en crear herramientas digitales que ayudan a profesionales y pequeñas empresas a dar el salto de calidad que necesitan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-brand-bg dark:bg-gray-800 p-8 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group border border-transparent hover:border-brand-orange/20"
            >
              <div className="bg-white dark:bg-gray-700 w-14 h-14 rounded-lg flex items-center justify-center text-brand-orange shadow-md group-hover:scale-110 transition-transform mb-6">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-brand-orange transition-colors">
                {service.title}
              </h4>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;