import { useState, useEffect } from "react";
import { getTeamMembers } from "../services/firestore";
import teamData from "../data/team.json";

const Team = () => {
  const [team, setTeam] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        // Cargar miembros del equipo desde Firebase
        const firebaseTeam = await getTeamMembers();

        if (firebaseTeam.length > 0) {
          // Si hay datos en Firebase, usarlos
          setTeam(firebaseTeam);
        } else {
          // Si no hay datos en Firebase, usar datos locales como fallback
          setTeam(teamData.team);
        }

        // Los testimonios siguen siendo locales por ahora
        setTestimonials(teamData.testimonials);
        setIsLoading(false);
      } catch (error) {
        console.error("Error cargando equipo:", error);
        // Fallback a datos locales en caso de error
        setTeam(teamData.team);
        setTestimonials(teamData.testimonials);
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-rosa-vibrante border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gris-moderno">Conociendo al equipo...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16">
      {/* Header */}
      <section className="hero-gradient-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-jakarta font-bold mb-6 hero-text-shadow">
            Conoce a Código Rosa
          </h1>
          <p className="text-xl lg:text-2xl text-white/95 max-w-3xl mx-auto hero-text-shadow">
            Somos cuatro mujeres apasionadas por la tecnología, unidas por la
            misión de crear soluciones que generen un impacto positivo en el
            mundo.
          </p>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-16 bg-gris-claro">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {team.map((member) => (
              <TeamMemberCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
              Nuestra Historia
            </h2>
          </div>

          <div className="prose prose-lg max-w-none">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-gray-600 mb-6">
                  Código Rosa nació en 2021 cuando nos conocimos en un hackathon
                  dedicado a soluciones tecnológicas para el empoderamiento
                  femenino. Aunque veníamos de diferentes backgrounds, todas
                  compartíamos una visión común: usar nuestras habilidades
                  técnicas para crear un impacto positivo.
                </p>
                <p className="text-gray-600 mb-6">
                  Lo que comenzó como un proyecto de fin de semana se convirtió
                  en nuestra pasión a tiempo completo. Hemos crecido no solo
                  como profesionales, sino como un equipo que entiende que la
                  diversidad y la colaboración son nuestras fortalezas más
                  grandes.
                </p>
              </div>
              <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-8 text-center">
                <div className="text-3xl sm:text-4xl mb-4">🌸</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Nuestra Misión
                </h3>
                <p className="text-gray-600">
                  Democratizar la tecnología creando soluciones accesibles,
                  inclusivas e innovadoras que empoderen a personas y
                  comunidades.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gris-claro">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
              Lo que Dicen de Nosotras
            </h2>
            <p className="text-xl text-gray-600">
              La opinión de nuestros clientes es nuestro mejor indicador de
              éxito
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.slice(0, 6).map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Culture & Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
              Nuestra Cultura de Trabajo
            </h2>
            <p className="text-xl text-gray-600">
              Los valores que nos definen y guían cada proyecto
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white text-lg sm:text-xl lg:text-2xl mx-auto mb-4">
                🤝
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Colaboración
              </h3>
              <p className="text-gray-600 text-sm">
                Creemos en el poder del trabajo en equipo y la suma de talentos
                diversos.
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white text-lg sm:text-xl lg:text-2xl mx-auto mb-4">
                🚀
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Innovación
              </h3>
              <p className="text-gray-600 text-sm">
                Buscamos constantemente nuevas formas de resolver problemas
                complejos.
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white text-lg sm:text-xl lg:text-2xl mx-auto mb-4">
                💜
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Inclusión
              </h3>
              <p className="text-gray-600 text-sm">
                Diseñamos pensando en la accesibilidad y diversidad de usuarios.
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white text-lg sm:text-xl lg:text-2xl mx-auto mb-4">
                ⭐
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Excelencia
              </h3>
              <p className="text-gray-600 text-sm">
                Nos comprometemos con la calidad en cada línea de código.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const TeamMemberCard = ({ member }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-col lg:flex-row">
        {/* Image */}
        {!imageError && (
          <div className="lg:w-1/3">
            <div className="h-64 lg:h-full bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover"
                onError={() => setImageError(true)}
              />
            </div>
          </div>
        )}

        {/* Content */}
        <div className={`${imageError ? "w-full" : "lg:w-2/3"} p-6`}>
          <div className="mb-4">
            <div className="flex items-center gap-3 mb-2">
              {imageError && (
                <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xl flex-shrink-0">
                  👩‍💻
                </div>
              )}
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-1">
                  {member.name}
                </h3>
                <p className="text-pink-500 font-semibold">{member.role}</p>
              </div>
            </div>
            <p className="text-gray-600">{member.bio}</p>
          </div>

          {/* Skills */}
          <div className="mb-4">
            <h4 className="font-semibold text-gray-800 mb-2">
              Especialidades:
            </h4>
            <div className="flex flex-wrap gap-2">
              {member.skills &&
                member.skills.slice(0, 4).map((skill, index) => (
                  <span
                    key={index}
                    className="bg-pink-100 text-pink-600 px-2 py-1 rounded text-sm"
                  >
                    {skill}
                  </span>
                ))}
            </div>
          </div>

          {/* Current Focus */}
          <div className="mb-4 p-3 bg-purple-50 rounded-lg">
            <p className="text-sm font-semibold text-purple-600 mb-1">
              🎯 Enfoque Actual:
            </p>
            <p className="text-sm text-gray-800">{member.currentFocus}</p>
          </div>

          {/* Fun Fact */}
          <div className="mb-4 p-3 bg-pink-50 rounded-lg">
            <p className="text-sm font-semibold text-pink-600 mb-1">
              ✨ Dato Curioso:
            </p>
            <p className="text-sm text-gray-800">{member.funFact}</p>
          </div>

          {/* Social Links */}
          <div className="flex gap-3">
            {member.social &&
              Object.entries(member.social).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  className="text-gray-600 hover:text-pink-500 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {getSocialIcon(platform)}
                </a>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const TestimonialCard = ({ testimonial }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="card p-6">
      <div className="flex items-center mb-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center mr-3">
          {!imageError ? (
            <img
              src={testimonial.image}
              alt={testimonial.name}
              className="w-full h-full rounded-full object-cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <span className="text-white font-bold">
              {testimonial.name.charAt(0)}
            </span>
          )}
        </div>
        <div>
          <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
          <p className="text-sm text-gray-600">{testimonial.role}</p>
          <p className="text-xs text-pink-500">{testimonial.company}</p>
        </div>
      </div>

      <p className="text-gray-600 italic mb-4">"{testimonial.content}"</p>

      <div className="flex items-center justify-between">
        <div className="flex">
          {[...Array(testimonial.rating)].map((_, i) => (
            <span key={i} className="text-yellow-400">
              ⭐
            </span>
          ))}
        </div>
        <span className="text-xs text-gray-600">{testimonial.project}</span>
      </div>
    </div>
  );
};

// Función auxiliar para iconos sociales
const getSocialIcon = (platform) => {
  const icons = {
    linkedin: "💼",
    github: "📚",
    behance: "🎨",
    medium: "📝",
    email: "📧",
  };
  return icons[platform] || "🔗";
};

export default Team;
