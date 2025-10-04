import { useState, useEffect } from "react";
import skillsData from "../data/skills.json";
import { getSkills } from "../services/firestore";
// Importando iconos de tecnologías
import {
  SiReact,
  SiNodedotjs,
  SiPython,
  SiTypescript,
  SiTailwindcss,
  SiPostgresql,
  SiMongodb,
  SiAmazonwebservices,
  SiDocker,
  SiGit,
  SiFigma,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiVite,
  SiNextdotjs,
  SiExpress,
  SiMysql,
  SiRedis,
  SiFirebase,
  SiGithub,
  SiSlack,
  SiTrello,
  SiAdobephotoshop,
  SiAdobeillustrator,
} from "react-icons/si";
import {
  FaBrain,
  FaUsers,
  FaComments,
  FaLightbulb,
  FaCode,
  FaPalette,
  FaServer,
  FaRocket,
  FaTools,
  FaDesktop,
} from "react-icons/fa";

// Función para transformar datos de Firebase al formato esperado
const transformFirebaseSkills = (firebaseSkills) => {
  const categoriesMap = {};

  firebaseSkills.forEach((skill, index) => {
    const category = skill.category || "Otras";

    if (!categoriesMap[category]) {
      categoriesMap[category] = {
        id: index + 1,
        category: category,
        skills: [],
      };
    }

    // Transformar el skill al formato esperado por el componente
    categoriesMap[category].skills.push({
      name: skill.name,
      level:
        skill.level === "basico" ? 60 : skill.level === "intermedio" ? 80 : 95,
      icon: getIconForSkill(skill.name),
      description: skill.description,
    });
  });

  return Object.values(categoriesMap);
};

// Función para obtener icono basado en el nombre de la habilidad
const getIconForSkill = (skillName) => {
  const iconMap = {
    "React.js": "⚛️",
    Python: "🐍",
    "UX/UI Design": "🎨",
    "Machine Learning": "🤖",
    "Gestión de Proyectos Ágiles": "📋",
  };
  return iconMap[skillName] || "⭐";
};

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        // Intentar cargar desde Firebase primero
        const firebaseSkills = await getSkills();

        if (firebaseSkills && firebaseSkills.length > 0) {
          // Transformar datos de Firebase al formato esperado
          const categorizedSkills = transformFirebaseSkills(firebaseSkills);
          setSkills(categorizedSkills);
        } else {
          // Si no hay datos en Firebase, usar datos locales
          console.log("No skills found in Firebase, using local data");
          setSkills(skillsData);
        }
      } catch (error) {
        console.error("Error loading skills from Firebase:", error);
        // En caso de error, usar datos locales como fallback
        setSkills(skillsData);
      } finally {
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
          <p className="text-gris-moderno">Cargando habilidades...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16">
      {/* Header */}
      <section className="hero-gradient-secondary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-jakarta font-bold mb-6 hero-text-shadow">
            Nuestras Habilidades
          </h1>
          <p className="text-xl lg:text-2xl text-white/95 max-w-3xl mx-auto hero-text-shadow">
            Un arsenal completo de tecnologías y habilidades que nos permiten
            crear soluciones innovadoras y de alta calidad para cada proyecto.
          </p>
        </div>
      </section>

      {/* Skills Sections */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {skills.map((category, index) => (
            <SkillCategory
              key={category.id}
              category={category}
              isEven={index % 2 === 0}
            />
          ))}
        </div>
      </div>

      {/* Team Approach */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
              Nuestro Enfoque de Trabajo
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Combinamos nuestras habilidades técnicas con una metodología
              colaborativa que nos permite entregar resultados excepcionales.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card p-8 text-center">
              <div className="text-4xl sm:text-5xl mb-4">🔄</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Desarrollo Iterativo
              </h3>
              <p className="text-gray-600">
                Utilizamos metodologías ágiles para entregar valor de forma
                continua y adaptarnos rápidamente a los cambios.
              </p>
            </div>

            <div className="card p-8 text-center">
              <div className="text-4xl sm:text-5xl mb-4">🧪</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Testing Continuo
              </h3>
              <p className="text-gray-600">
                Implementamos pruebas automatizadas desde el inicio para
                garantizar la calidad y estabilidad de nuestras soluciones.
              </p>
            </div>

            <div className="card p-8 text-center">
              <div className="text-4xl sm:text-5xl mb-4">📈</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Mejora Continua
              </h3>
              <p className="text-gray-600">
                Constantemente actualizamos nuestras habilidades y exploramos
                nuevas tecnologías para mantenernos a la vanguardia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Visual */}
      <section className="py-16 bg-gradient-to-br from-pink-500 via-purple-600 to-pink-300 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-12">
            Tecnologías que Dominamos
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {[
              "React",
              "Node.js",
              "Python",
              "TypeScript",
              "TailwindCSS",
              "PostgreSQL",
              "MongoDB",
              "AWS",
              "Docker",
              "Git",
              "Figma",
              "AI/ML",
            ].map((tech) => (
              <div
                key={tech}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105"
              >
                <div className="mb-2 flex justify-center">
                  {getTechIcon(tech)}
                </div>
                <p className="font-medium text-sm">{tech}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const SkillCategory = ({ category, isEven }) => {
  return (
    <div className={`mb-16 ${isEven ? "" : "lg:ml-auto lg:mr-0"}`}>
      <div className="max-w-6xl">
        <div className="flex items-center mb-8">
          <div className="mr-4">{getCategoryIcon(category.category)}</div>
          <h2 className="text-3xl font-bold text-gray-800">
            {category.category}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {category.skills.map((skill) => (
            <SkillCard key={skill.name} skill={skill} />
          ))}
        </div>
      </div>
    </div>
  );
};

const getSkillIcon = (skillName) => {
  const iconProps = { size: 32, className: "text-pink-500" };

  const icons = {
    React: <SiReact {...iconProps} />,
    "JavaScript/TypeScript": <SiJavascript {...iconProps} />,
    "HTML5 & CSS3": <SiHtml5 {...iconProps} />,
    TailwindCSS: <SiTailwindcss {...iconProps} />,
    "Vue.js": <SiVite {...iconProps} />,
    "Next.js": <SiNextdotjs {...iconProps} />,
    "Node.js": <SiNodedotjs {...iconProps} />,
    "Express.js": <SiExpress {...iconProps} />,
    Python: <SiPython {...iconProps} />,
    PostgreSQL: <SiPostgresql {...iconProps} />,
    MongoDB: <SiMongodb {...iconProps} />,
    MySQL: <SiMysql {...iconProps} />,
    Redis: <SiRedis {...iconProps} />,
    Docker: <SiDocker {...iconProps} />,
    AWS: <SiAmazonwebservices {...iconProps} />,
    "Git & GitHub": <SiGithub {...iconProps} />,
    "VS Code": <FaDesktop {...iconProps} />,
    Figma: <SiFigma {...iconProps} />,
    Slack: <SiSlack {...iconProps} />,
    Trello: <SiTrello {...iconProps} />,
    Photoshop: <SiAdobephotoshop {...iconProps} />,
    Illustrator: <SiAdobeillustrator {...iconProps} />,
    "Machine Learning": <FaBrain {...iconProps} />,
    "AI Development": <FaBrain {...iconProps} />,
    "Team Leadership": <FaUsers {...iconProps} />,
    Communication: <FaComments {...iconProps} />,
    "Problem Solving": <FaLightbulb {...iconProps} />,
    "Creative Thinking": <FaPalette {...iconProps} />,
  };

  return icons[skillName] || <FaCode {...iconProps} />;
};

const SkillCard = ({ skill }) => {
  const [animatedLevel, setAnimatedLevel] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedLevel(skill.level);
    }, 200);
    return () => clearTimeout(timer);
  }, [skill.level]);

  return (
    <div className="card p-6">
      <div className="flex items-center mb-4">
        <div className="mr-3">{getSkillIcon(skill.name)}</div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-800">{skill.name}</h3>
          <div className="flex items-center mt-2">
            <div className="flex-1 bg-gray-200 rounded-full h-3 mr-3">
              <div
                className="bg-gradient-to-r from-pink-500 to-purple-600 h-3 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${animatedLevel}%` }}
              ></div>
            </div>
            <span className="text-sm font-semibold text-gray-600">
              {skill.level}%
            </span>
          </div>
        </div>
      </div>
      <p className="text-gray-600 text-sm">{skill.description}</p>
    </div>
  );
};

// Funciones auxiliares para iconos
const getCategoryIcon = (category) => {
  const iconProps = { size: 40, className: "text-pink-500" };

  const icons = {
    Frontend: <FaPalette {...iconProps} />,
    Backend: <FaServer {...iconProps} />,
    "Tools & DevOps": <FaTools {...iconProps} />,
    "Emerging Tech": <FaRocket {...iconProps} />,
    "Soft Skills": <FaLightbulb {...iconProps} />,
  };
  return icons[category] || <FaCode {...iconProps} />;
};

const getTechIcon = (tech) => {
  const iconProps = { size: 32, className: "text-white" };

  const icons = {
    React: <SiReact {...iconProps} />,
    "Node.js": <SiNodedotjs {...iconProps} />,
    Python: <SiPython {...iconProps} />,
    TypeScript: <SiTypescript {...iconProps} />,
    TailwindCSS: <SiTailwindcss {...iconProps} />,
    PostgreSQL: <SiPostgresql {...iconProps} />,
    MongoDB: <SiMongodb {...iconProps} />,
    AWS: <SiAmazonwebservices {...iconProps} />,
    Docker: <SiDocker {...iconProps} />,
    Git: <SiGit {...iconProps} />,
    Figma: <SiFigma {...iconProps} />,
    "AI/ML": <FaBrain {...iconProps} />,
  };
  return icons[tech] || <FaCode {...iconProps} />;
};

export default Skills;
