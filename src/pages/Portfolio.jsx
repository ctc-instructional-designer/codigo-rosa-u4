import { useState, useEffect } from "react";
import { getProjects } from "../services/firestore";
import projectsData from "../data/projects.json";

const Portfolio = () => {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);

  // Obtener categorías únicas
  const categories = [
    "all",
    ...new Set(projects.map((project) => project.category)),
  ];

  useEffect(() => {
    const loadData = async () => {
      try {
        // Cargar proyectos desde Firebase
        const firebaseProjects = await getProjects();

        if (firebaseProjects.length > 0) {
          // Si hay datos en Firebase, usarlos
          setProjects(firebaseProjects);
          setFilteredProjects(firebaseProjects);
        } else {
          // Si no hay datos en Firebase, usar datos locales como fallback
          setProjects(projectsData);
          setFilteredProjects(projectsData);
        }

        setIsLoading(false);
      } catch (error) {
        console.error("Error cargando proyectos:", error);
        // Fallback a datos locales en caso de error
        setProjects(projectsData);
        setFilteredProjects(projectsData);
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  // Actualizar proyectos filtrados cuando cambien los proyectos
  useEffect(() => {
    if (activeFilter === "all") {
      setFilteredProjects(projects);
    } else {
      setFilteredProjects(
        projects.filter((project) => project.category === activeFilter)
      );
    }
  }, [projects, activeFilter]);

  useEffect(() => {
    if (activeFilter === "all") {
      setFilteredProjects(projects);
    } else {
      setFilteredProjects(
        projects.filter((project) => project.category === activeFilter)
      );
    }
  }, [activeFilter, projects]);

  const handleFilterChange = (category) => {
    setActiveFilter(category);
  };

  const handleButtonClick = (category) => {
    // Agregar efecto de click visual
    const button = document.activeElement;
    if (button) {
      button.classList.add("transform", "scale-95");
      setTimeout(() => {
        button.classList.remove("transform", "scale-95");
      }, 150);
    }
    handleFilterChange(category);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-rosa-vibrante border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gris-moderno">Cargando proyectos...</p>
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
            Nuestro Portafolio
          </h1>
          <p className="text-xl lg:text-2xl text-white/95 max-w-3xl mx-auto hero-text-shadow">
            Cada proyecto es una historia de innovación, creatividad y impacto.
            Descubre cómo transformamos ideas en soluciones digitales que marcan
            la diferencia.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleButtonClick(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 ${
                  activeFilter === category
                    ? "bg-pink-500 text-white shadow-lg hover:bg-pink-600"
                    : "bg-gray-100 text-gray-700 hover:bg-pink-50 hover:text-pink-500 hover:shadow-md"
                }`}
              >
                {category === "all" ? "Todos los Proyectos" : category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <div className="text-4xl sm:text-5xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                No hay proyectos en esta categoría
              </h3>
              <p className="text-gray-600">
                Intenta con otra categoría o ve todos los proyectos.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              El Impacto de Nuestros Proyectos
            </h2>
            <p className="text-xl text-gray-600">
              Números que reflejan el valor que creamos para nuestros clientes
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-pink-500 mb-2">25+</div>
              <p className="text-gray-600">Proyectos Completados</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">
                1000+
              </div>
              <p className="text-gray-600">Usuarios Impactados</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-pink-500 mb-2">95%</div>
              <p className="text-gray-600">Satisfacción del Cliente</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">
                50K+
              </div>
              <p className="text-gray-600">Líneas de Código</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const ProjectCard = ({ project }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="card overflow-hidden group">
      {/* Project Image */}
      <div className="relative h-48 bg-gradient-to-br from-pink-50 to-purple-50 overflow-hidden">
        {!imageError ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl sm:text-5xl text-gray-400">
            💻
          </div>
        )}

        {project.featured && (
          <div className="absolute top-4 left-4 bg-pink-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            ⭐ Destacado
          </div>
        )}
      </div>

      {/* Project Content */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-sm font-semibold">
            {project.category}
          </span>
          <span className="text-sm text-gray-500">
            {new Date(project.completedDate).toLocaleDateString("es-ES", {
              year: "numeric",
              month: "short",
            })}
          </span>
        </div>

        <h3 className="text-xl font-semibold text-gray-800 mb-3 group-hover:text-pink-500 transition-colors">
          {project.title}
        </h3>

        <p className="text-gray-600 mb-4 line-clamp-3">{project.description}</p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies &&
            project.technologies.slice(0, 3).map((tech, index) => (
              <span
                key={index}
                className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs"
              >
                {tech}
              </span>
            ))}
          {project.technologies && project.technologies.length > 3 && (
            <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
              +{project.technologies.length - 3} más
            </span>
          )}
        </div>

        {/* Team Members */}
        <div className="mb-4">
          <p className="text-sm text-gray-500 mb-1">Equipo:</p>
          <p className="text-sm font-medium text-gray-700">
            {project.team ? project.team.join(", ") : "No especificado"}
          </p>
        </div>

        {/* Impact */}
        {project.impact && (
          <div className="mb-4 p-3 bg-pink-50 rounded-lg">
            <p className="text-sm font-semibold text-pink-500 mb-1">
              💥 Impacto:
            </p>
            <p className="text-sm text-gray-800">{project.impact}</p>
          </div>
        )}

        {/* Links */}
        <div className="flex gap-3">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-pink-500 text-white text-center py-2 px-4 rounded-lg font-medium hover:bg-pink-600 transition-colors transform hover:scale-105 active:scale-95"
            >
              Ver Demo 🚀
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 border border-gray-400 text-gray-600 text-center py-2 px-4 rounded-lg font-medium hover:border-pink-500 hover:text-pink-500 transition-colors transform hover:scale-105 active:scale-95"
            >
              Código 📚
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
