import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import teamData from "../data/team.json";

const Home = () => {
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simular carga de datos
    const loadStats = () => {
      setTimeout(() => {
        setStats(teamData.stats);
        setIsLoading(false);
      }, 1000);
    };

    loadStats();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-rosa-vibrante border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gris-moderno">Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-bg text-white py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-jakarta font-bold mb-6">
                Construyendo el futuro con
                <span className="block text-rosa-suave">
                  código y creatividad
                </span>
              </h1>
              <p className="text-xl lg:text-2xl mb-8 text-white/90">
                Somos Código Rosa, un colectivo de jóvenes programadoras
                apasionadas por crear soluciones tecnológicas que impactan
                positivamente en el mundo.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/portafolio" className="btn-primary text-center">
                  Ver Nuestros Proyectos
                </Link>
                <Link to="/nosotras" className="btn-secondary text-center">
                  Conocer al Equipo
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="relative">
                <div className="w-full h-96 bg-white/10 rounded-2xl backdrop-blur-sm flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-8xl mb-4">💻</div>
                    <p className="text-xl text-white/80">Equipo Código Rosa</p>
                  </div>
                </div>
                {/* Elementos flotantes decorativos */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-rosa-suave rounded-full"></div>
                <div className="absolute top-1/2 -left-6 w-6 h-6 bg-violeta-profundo rounded-full"></div>
                <div className="absolute -bottom-6 left-1/3 w-10 h-10 bg-rosa-vibrante rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-jakarta font-bold text-azul-tech mb-4">
              Nuestro Impacto en Números
            </h2>
            <p className="text-xl text-gris-moderno">
              Cada proyecto es una oportunidad de crear un cambio positivo
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-6 gap-8">
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-rosa-vibrante mb-2">
                {stats.projectsCompleted}+
              </div>
              <p className="text-gris-moderno font-medium">
                Proyectos Completados
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-violeta-profundo mb-2">
                {stats.clientsSatisfied}+
              </div>
              <p className="text-gris-moderno font-medium">
                Clientes Satisfechos
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-rosa-vibrante mb-2">
                {stats.yearsExperience}
              </div>
              <p className="text-gris-moderno font-medium">
                Años de Experiencia
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-violeta-profundo mb-2">
                {stats.teamMembers}
              </div>
              <p className="text-gris-moderno font-medium">
                Miembros del Equipo
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-rosa-vibrante mb-2">
                {stats.linesOfCode}
              </div>
              <p className="text-gris-moderno font-medium">Líneas de Código</p>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-violeta-profundo mb-2">
                {stats.cupsOfCoffee}
              </div>
              <p className="text-gris-moderno font-medium">Tazas de Café ☕</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gris-claro">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-jakarta font-bold text-azul-tech mb-4">
              Nuestros Valores
            </h2>
            <p className="text-xl text-gris-moderno">
              Los principios que guían cada línea de código que escribimos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card p-8 text-center">
              <div className="text-5xl mb-4">🚀</div>
              <h3 className="text-xl font-jakarta font-semibold text-azul-tech mb-4">
                Innovación Constante
              </h3>
              <p className="text-gris-moderno">
                Siempre exploramos nuevas tecnologías y enfoques para crear
                soluciones que marquen la diferencia.
              </p>
            </div>

            <div className="card p-8 text-center">
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="text-xl font-jakarta font-semibold text-azul-tech mb-4">
                Colaboración Inclusiva
              </h3>
              <p className="text-gris-moderno">
                Creemos en el poder de la diversidad y trabajamos juntas para
                potenciar nuestras fortalezas individuales.
              </p>
            </div>

            <div className="card p-8 text-center">
              <div className="text-5xl mb-4">💡</div>
              <h3 className="text-xl font-jakarta font-semibold text-azul-tech mb-4">
                Impacto Positivo
              </h3>
              <p className="text-gris-moderno">
                Cada proyecto que desarrollamos tiene el objetivo de mejorar la
                vida de las personas y generar un cambio positivo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-jakarta font-bold text-azul-tech mb-6">
            ¿Lista para crear algo increíble juntas?
          </h2>
          <p className="text-xl text-gris-moderno mb-8">
            Ya sea que tengas una idea de producto, necesites un equipo de
            desarrollo o quieras colaborar en un proyecto, nos encantaría
            conversar contigo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contacto" className="btn-primary">
              Conversemos sobre tu Proyecto
            </Link>
            <Link to="/portafolio" className="btn-secondary">
              Explorar Nuestro Trabajo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
