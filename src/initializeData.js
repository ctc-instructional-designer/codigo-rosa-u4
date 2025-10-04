import {
  createTeamMember,
  createProject,
  createSkill,
  clearAllCollections
} from './services/firestore';

// Datos iniciales para poblar Firebase
export const initializeFirebaseData = async () => {
  try {
    console.log("🚀 Reinicializando datos en Firebase...");

    // Limpiar todas las colecciones existentes
    console.log("🧹 Limpiando datos existentes...");
    await clearAllCollections();

    console.log("✨ Creando datos frescos...");

    // ========== MIEMBROS DEL EQUIPO ==========
    const teamMembers = [
      {
        name: "Ana García López",
        role: "Fundadora & Coordinadora General",
        bio: "Ingeniera en Sistemas con 8 años de experiencia en desarrollo web y liderazgo de proyectos tecnológicos. Apasionada por el empoderamiento femenino y la creación de espacios inclusivos en tecnología.",
        image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300&q=80",
        skills: ["JavaScript", "React", "Node.js", "Liderazgo", "Gestión de Proyectos", "Mentoría"],
        experience: "8 años en desarrollo web y gestión de equipos",
        education: "Ingeniería en Sistemas - Universidad Nacional",
        currentFocus: "Desarrollando una plataforma de mentoría tecnológica para conectar a más mujeres con oportunidades en tech",
        funFact: "Aprendió a programar a los 12 años creando mods para videojuegos, y ahora su hija de 8 años ya está siguiendo sus pasos",
        social: {
          linkedin: "https://linkedin.com/in/ana-garcia-codigorosa",
          github: "https://github.com/ana-garcia",
          email: "ana@codigorosa.org"
        },
        userId: "demo-user-1",
        userEmail: "ana@codigorosa.org"
      },
      {
        name: "María Rodríguez",
        role: "Desarrolladora Full Stack",
        bio: "Desarrolladora apasionada por crear soluciones tecnológicas que generen impacto social. Especialista en React y bases de datos, con experiencia en proyectos de educación digital.",
        image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300&q=80",
        skills: ["React", "Python", "PostgreSQL", "Firebase", "UI/UX Design", "Scrum"],
        experience: "5 años en desarrollo full stack",
        education: "Bootcamp Full Stack + Ingeniería Industrial",
        currentFocus: "Liderando el desarrollo de una app de bienestar mental para universitarias, combinando IA y terapia cognitiva",
        funFact: "Dejó su carrera en ingeniería industrial para programar después de automatizar completamente su trabajo anterior",
        social: {
          linkedin: "https://linkedin.com/in/maria-rodriguez-dev",
          github: "https://github.com/maria-rodriguez",
          email: "maria@codigorosa.org"
        },
        userId: "demo-user-2",
        userEmail: "maria@codigorosa.org"
      },
      {
        name: "Sofía Chen",
        role: "Diseñadora UX/UI & Especialista en Accesibilidad",
        bio: "Diseñadora con enfoque en crear experiencias digitales accesibles e inclusivas. Combina principios de diseño centrado en el usuario con un profundo conocimiento en accesibilidad web.",
        image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300&q=80",
        skills: ["Figma", "Adobe Creative Suite", "HTML/CSS", "JavaScript", "Prototipado", "Investigación UX"],
        experience: "6 años en diseño UX/UI y accesibilidad web",
        education: "Diseño Gráfico + Certificación en Accesibilidad Web",
        currentFocus: "Investigando cómo la realidad aumentada puede hacer la educación más accesible para personas con discapacidades visuales",
        funFact: "Habla 4 idiomas y diseña interfaces pensando siempre en su abuela, quien tiene baja visión pero ama la tecnología",
        social: {
          linkedin: "https://linkedin.com/in/sofia-chen-ux",
          github: "https://github.com/sofia-chen",
          email: "sofia@codigorosa.org"
        },
        userId: "demo-user-3",
        userEmail: "sofia@codigorosa.org"
      },
      {
        name: "Lucía Fernández",
        role: "Analista de Datos & Especialista en IA",
        bio: "Científica de datos especializada en inteligencia artificial aplicada a problemas sociales. Lidera nuestras iniciativas de análisis predictivo y machine learning ético.",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300&q=80",
        skills: ["Python", "TensorFlow", "PyTorch", "SQL", "Power BI", "Estadística", "Machine Learning"],
        experience: "4 años en ciencia de datos y machine learning",
        education: "Maestría en Ciencia de Datos + Licenciatura en Matemáticas",
        currentFocus: "Desarrollando algoritmos de IA para detectar sesgos de género en procesos de selección de personal tech",
        funFact: "Entrena modelos de ML mientras hace yoga - dice que ambos requieren paciencia, respiración profunda y muchas iteraciones",
        social: {
          linkedin: "https://linkedin.com/in/lucia-fernandez-data",
          github: "https://github.com/lucia-fernandez",
          email: "lucia@codigorosa.org"
        },
        userId: "demo-user-4",
        userEmail: "lucia@codigorosa.org"
      }
    ];

    // ========== PROYECTOS ==========
    const projects = [
      {
        title: "EduTech Platform",
        description: "Plataforma educativa online que conecta a mentoras tecnológicas con estudiantes, proporcionando cursos interactivos, seguimiento personalizado y una comunidad de apoyo.",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
        category: "Educación",
        status: "completado",
        startDate: "2024-01-15",
        endDate: "2024-06-30",
        technologies: ["React", "Node.js", "PostgreSQL", "Firebase", "WebRTC"],
        objectives: [
          "Democratizar el acceso a educación tecnológica de calidad",
          "Crear una red de mentoras expertas",
          "Implementar seguimiento personalizado del progreso",
          "Fomentar la comunidad y colaboración entre estudiantes"
        ],
        targetAudience: "Mujeres jóvenes interesadas en tecnología, edades 16-28",
        budget: "$45,000 USD",
        team: ["Ana García", "María Rodríguez", "Sofía Chen"],
        links: {
          website: "https://edutech.codigorosa.org",
          github: "https://github.com/codigo-rosa/edutech-platform",
          documentation: "https://docs.edutech.codigorosa.org"
        },
        userId: "demo-user-1",
        userEmail: "admin@codigorosa.org"
      },
      {
        title: "SafeSpace App",
        description: "Aplicación móvil que proporciona recursos de seguridad y apoyo para mujeres, incluyendo alertas de emergencia, chat con consejeras y mapa de lugares seguros.",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
        category: "Aplicaciones Móviles",
        status: "en-progreso",
        startDate: "2024-08-01",
        endDate: "2024-12-15",
        technologies: ["React Native", "Express.js", "MongoDB", "Socket.io", "Google Maps API"],
        objectives: [
          "Mejorar la seguridad urbana mediante datos colaborativos",
          "Crear una red de apoyo comunitario",
          "Implementar sistema de alertas tempranas",
          "Generar insights para autoridades locales"
        ],
        targetAudience: "Ciudadanas de 18-45 años en zonas urbanas",
        budget: "$32,000 USD",
        team: ["Sofía Chen", "María Rodríguez", "Lucía Fernández"],
        links: {
          website: "https://safespace.codigorosa.org",
          github: "https://github.com/codigo-rosa/safespace-app",
          documentation: "https://docs.safespace.codigorosa.org"
        },
        userId: "demo-user-1",
        userEmail: "admin@codigorosa.org"
      },
      {
        title: "GreenTech Dashboard",
        description: "Dashboard interactivo para monitorear y gestionar proyectos de sostenibilidad ambiental, con visualizaciones en tiempo real y reportes automatizados.",
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
        category: "Sostenibilidad",
        status: "planificado",
        startDate: "2025-02-01",
        endDate: "2025-08-30",
        technologies: ["Vue.js", "Python", "TensorFlow", "D3.js", "AWS", "IoT Sensors"],
        objectives: [
          "Democratizar el acceso a datos ambientales",
          "Implementar predicciones con machine learning",
          "Crear herramientas de toma de decisiones",
          "Fomentar conciencia ecológica comunitaria"
        ],
        targetAudience: "Organizaciones ambientales, gobiernos locales, ciudadanos",
        budget: "$58,000 USD",
        team: ["Lucía Fernández", "Ana García", "María Rodríguez"],
        links: {
          website: "",
          github: "https://github.com/codigo-rosa/greentech-dashboard",
          documentation: ""
        },
        userId: "demo-user-1",
        userEmail: "admin@codigorosa.org"
      },
      {
        title: "FinTech Inclusiva",
        description: "Plataforma financiera digital diseñada para emprendedoras y pequeñas empresarias, ofreciendo microcréditos, educación financiera y herramientas de gestión.",
        image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
        category: "Fintech",
        status: "planificado",
        startDate: "2025-01-15",
        endDate: "2025-10-30",
        technologies: ["Flutter", "Blockchain", "Smart Contracts", "Firebase", "TensorFlow"],
        objectives: [
          "Incluir financieramente a mujeres emprendedoras",
          "Educar sobre finanzas personales y empresariales",
          "Facilitar acceso a microcréditos justos",
          "Crear red de apoyo entre emprendedoras"
        ],
        targetAudience: "Mujeres emprendedoras, microempresarias",
        budget: "$67,000 USD",
        team: ["Ana García", "Sofía Chen", "Lucía Fernández"],
        links: {
          website: "",
          github: "https://github.com/codigo-rosa/fintech-inclusiva",
          documentation: ""
        },
        userId: "demo-user-1",
        userEmail: "admin@codigorosa.org"
      }
    ];

    // ========== HABILIDADES ==========
    const skills = [
      {
        name: "React.js",
        category: "Programación",
        description: "Biblioteca de JavaScript para construir interfaces de usuario interactivas y dinámicas. Fundamental para el desarrollo frontend moderno.",
        level: "intermedio",
        resources: [
          "Documentación oficial de React",
          "React Tutorial - Codecademy",
          "The Complete React Developer Course - Udemy"
        ],
        prerequisites: ["JavaScript ES6+", "HTML", "CSS"],
        learningTime: "2-4 meses",
        demandLevel: "muy-alto",
        relatedCareers: ["Frontend Developer", "Full Stack Developer", "UI Developer"],
        userId: "demo-user-1",
        userEmail: "admin@codigorosa.org"
      },
      {
        name: "Python",
        category: "Programación",
        description: "Lenguaje de programación versátil y potente, ideal para desarrollo web, ciencia de datos, automatización e inteligencia artificial.",
        level: "basico",
        resources: [
          "Python.org Tutorial",
          "Automate the Boring Stuff with Python",
          "Python Crash Course - Book"
        ],
        prerequisites: ["Lógica de programación básica"],
        learningTime: "3-6 meses",
        demandLevel: "muy-alto",
        relatedCareers: ["Data Scientist", "Backend Developer", "DevOps Engineer", "ML Engineer"],
        userId: "demo-user-1",
        userEmail: "admin@codigorosa.org"
      },
      {
        name: "UX/UI Design",
        category: "Diseño UX/UI",
        description: "Disciplina que combina investigación de usuarios, psicología y diseño visual para crear experiencias digitales intuitivas y atractivas.",
        level: "intermedio",
        resources: [
          "Google UX Design Certificate",
          "Figma Academy",
          "Don't Make Me Think - Steve Krug"
        ],
        prerequisites: ["Pensamiento analítico", "Empatía", "Comunicación"],
        learningTime: "4-8 meses",
        demandLevel: "alto",
        relatedCareers: ["UX Designer", "UI Designer", "Product Designer", "Design Researcher"],
        userId: "demo-user-1",
        userEmail: "admin@codigorosa.org"
      },
      {
        name: "Machine Learning",
        category: "Inteligencia Artificial",
        description: "Subcampo de la inteligencia artificial que permite a las computadoras aprender y tomar decisiones basadas en datos sin programación explícita.",
        level: "avanzado",
        resources: [
          "Machine Learning Course - Andrew Ng",
          "Scikit-learn Documentation",
          "Hands-On Machine Learning - Aurélien Géron"
        ],
        prerequisites: ["Python", "Estadística", "Álgebra lineal", "Matemáticas"],
        learningTime: "6-12 meses",
        demandLevel: "muy-alto",
        relatedCareers: ["ML Engineer", "Data Scientist", "AI Researcher", "Data Analyst"],
        userId: "demo-user-1",
        userEmail: "admin@codigorosa.org"
      },
      {
        name: "Gestión de Proyectos Ágiles",
        category: "Gestión de Proyectos",
        description: "Metodologías como Scrum y Kanban para gestionar proyectos de desarrollo de software de manera eficiente, flexible y colaborativa.",
        level: "intermedio",
        resources: [
          "Scrum Guide Official",
          "Atlassian Agile Tutorials",
          "Certified ScrumMaster Course"
        ],
        prerequisites: ["Comunicación", "Liderazgo básico", "Pensamiento sistémico"],
        learningTime: "2-4 meses",
        demandLevel: "alto",
        relatedCareers: ["Scrum Master", "Product Owner", "Project Manager", "Team Lead"],
        userId: "demo-user-1",
        userEmail: "admin@codigorosa.org"
      }
    ];

    // Crear miembros del equipo
    console.log("👥 Creando miembros del equipo...");
    for (const member of teamMembers) {
      await createTeamMember(member);
      console.log(`✅ Creado: ${member.name}`);
    }

    // Crear proyectos
    console.log("📋 Creando proyectos...");
    for (const project of projects) {
      await createProject(project);
      console.log(`✅ Creado: ${project.title}`);
    }

    // Crear habilidades
    console.log("⭐ Creando habilidades...");
    for (const skill of skills) {
      await createSkill(skill);
      console.log(`✅ Creado: ${skill.name}`);
    }

    console.log("🎉 ¡Datos iniciales creados exitosamente en Firebase!");

  } catch (error) {
    console.error("❌ Error inicializando datos:", error);
    throw error;
  }
};
