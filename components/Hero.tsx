import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="pt-28 pb-12 md:pt-40 md:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
      
      {/* Text Content */}
      <div className="flex-1 text-center md:text-left space-y-8 animate-fade-in-up">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
          Hacemos webs <br />
          <span className="text-brand-orange">simples</span>, 
          <span className="text-gray-600 dark:text-gray-400"> bonitas</span> y 
          <span className="text-brand-orange"> efectivas</span>.
        </h1>
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto md:mx-0">
          Transformamos ideas complejas en experiencias digitales fluidas. Ayudamos a tu negocio a brillar con un diseño que funciona.
        </p>
      </div>

      {/* Visual Content */}
      <div className="flex-1 w-full max-w-lg relative">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-brand-orange rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        
        <div className="relative transform hover:scale-105 transition-transform duration-500">
           <img 
            src="/lightbulb-gears.jpg" 
            alt="Bombilla creativa hecha de engranajes coloridos" 
            className="rounded-2xl shadow-2xl border-4 border-white dark:border-gray-800 w-full object-cover aspect-square bg-white"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;