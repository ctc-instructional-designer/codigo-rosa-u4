import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    projectType: "",
    budget: "",
    message: "",
    newsletter: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Validación de formulario
  const validateForm = () => {
    const newErrors = {};

    // Validar nombre
    if (!formData.name.trim()) {
      newErrors.name = "El nombre es obligatorio";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "El nombre debe tener al menos 2 caracteres";
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "El email es obligatorio";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "El formato del email no es válido";
    }

    // Validar tipo de proyecto
    if (!formData.projectType) {
      newErrors.projectType = "Selecciona el tipo de proyecto";
    }

    // Validar mensaje
    if (!formData.message.trim()) {
      newErrors.message = "El mensaje es obligatorio";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "El mensaje debe tener al menos 10 caracteres";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Manejar cambios en inputs
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Limpiar error del campo cuando el usuario empiece a escribir
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // Enviar formulario
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simular envío de formulario
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setIsSubmitted(true);
      setFormData({
        name: "",
        email: "",
        company: "",
        projectType: "",
        budget: "",
        message: "",
        newsletter: false,
      });
    } catch (error) {
      console.error("Error al enviar formulario:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="card p-8 text-center max-w-md mx-4">
          <div className="text-6xl mb-6">✨</div>
          <h2 className="text-2xl font-jakarta font-bold text-blue-900 mb-4">
            ¡Mensaje Enviado!
          </h2>
          <p className="text-gray-600 mb-6">
            Gracias por contactarnos. Revisaremos tu mensaje y te responderemos
            dentro de las próximas 24 horas.
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white py-3 px-6 rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            Enviar Otro Mensaje
          </button>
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
            Conversemos sobre tu Proyecto
          </h1>
          <p className="text-xl lg:text-2xl text-white/95 max-w-3xl mx-auto hero-text-shadow">
            ¿Tienes una idea que quieres convertir en realidad? ¿Necesitas un
            equipo técnico confiable? Estamos aquí para ayudarte a crear algo
            increíble.
          </p>
        </div>
      </section>

      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Información de contacto */}
            <div className="lg:col-span-1">
              <div className="card p-8">
                <h2 className="text-2xl font-jakarta font-bold text-blue-900 mb-6">
                  Información de Contacto
                </h2>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-pink-500 rounded-lg flex items-center justify-center text-white">
                      📧
                    </div>
                    <div>
                      <h3 className="font-semibold text-blue-900">
                        Email General
                      </h3>
                      <p className="text-gray-600">hola@codigorosa.dev</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center text-white">
                      💼
                    </div>
                    <div>
                      <h3 className="font-semibold text-blue-900">Proyectos</h3>
                      <p className="text-gray-600">proyectos@codigorosa.dev</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-pink-500 rounded-lg flex items-center justify-center text-white">
                      📚
                    </div>
                    <div>
                      <h3 className="font-semibold text-blue-900">Mentorías</h3>
                      <p className="text-gray-600">aprende@codigorosa.dev</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center text-white">
                      ⏰
                    </div>
                    <div>
                      <h3 className="font-semibold text-blue-900">
                        Tiempo de Respuesta
                      </h3>
                      <p className="text-gray-600">Menos de 24 horas</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-gray-200">
                  <h3 className="font-semibold text-blue-900 mb-4">Síguenos</h3>
                  <div className="flex space-x-4">
                    <a
                      href="#"
                      className="text-gray-600 hover:text-pink-500 transition-colors"
                    >
                      💼 LinkedIn
                    </a>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-pink-500 transition-colors"
                    >
                      📚 GitHub
                    </a>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-pink-500 transition-colors"
                    >
                      🐦 Twitter
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Formulario */}
            <div className="lg:col-span-2">
              <div className="card p-8">
                <h2 className="text-2xl font-jakarta font-bold text-blue-900 mb-6">
                  Cuéntanos sobre tu Proyecto
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Nombre */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-blue-900 mb-2"
                    >
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-colors ${
                        errors.name ? "border-red-500" : "border-gray-300"
                      }`}
                      placeholder="Tu nombre completo"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-blue-900 mb-2"
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-colors ${
                        errors.email ? "border-red-500" : "border-gray-300"
                      }`}
                      placeholder="tu@email.com"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Empresa */}
                  <div>
                    <label
                      htmlFor="company"
                      className="block text-sm font-semibold text-blue-900 mb-2"
                    >
                      Empresa u Organización
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-colors"
                      placeholder="Nombre de tu empresa (opcional)"
                    />
                  </div>

                  {/* Tipo de proyecto */}
                  <div>
                    <label
                      htmlFor="projectType"
                      className="block text-sm font-semibold text-blue-900 mb-2"
                    >
                      Tipo de Proyecto *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-colors ${
                        errors.projectType
                          ? "border-red-500"
                          : "border-gray-300"
                      }`}
                    >
                      <option value="">Selecciona el tipo de proyecto</option>
                      <option value="web-app">Aplicación Web</option>
                      <option value="mobile-app">Aplicación Móvil</option>
                      <option value="ecommerce">E-commerce</option>
                      <option value="landing-page">Landing Page</option>
                      <option value="redesign">
                        Rediseño de Sitio Existente
                      </option>
                      <option value="consulting">Consultoría Técnica</option>
                      <option value="other">Otro</option>
                    </select>
                    {errors.projectType && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.projectType}
                      </p>
                    )}
                  </div>

                  {/* Presupuesto */}
                  <div>
                    <label
                      htmlFor="budget"
                      className="block text-sm font-semibold text-blue-900 mb-2"
                    >
                      Presupuesto Estimado
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-colors"
                    >
                      <option value="">Selecciona un rango (opcional)</option>
                      <option value="under-5k">Menos de $5,000 USD</option>
                      <option value="5k-15k">$5,000 - $15,000 USD</option>
                      <option value="15k-30k">$15,000 - $30,000 USD</option>
                      <option value="30k-50k">$30,000 - $50,000 USD</option>
                      <option value="over-50k">Más de $50,000 USD</option>
                      <option value="discuss">Prefiero discutirlo</option>
                    </select>
                  </div>

                  {/* Mensaje */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-blue-900 mb-2"
                    >
                      Mensaje *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={5}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-colors resize-vertical ${
                        errors.message ? "border-red-500" : "border-gray-300"
                      }`}
                      placeholder="Cuéntanos sobre tu proyecto, objetivos, timeline y cualquier detalle que consideres importante..."
                    />
                    {errors.message && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.message}
                      </p>
                    )}
                    <p className="text-sm text-gray-600 mt-1">
                      Caracteres: {formData.message.length}/500
                    </p>
                  </div>

                  {/* Newsletter */}
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="newsletter"
                      name="newsletter"
                      checked={formData.newsletter}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-pink-500 bg-gray-100 border-gray-300 rounded focus:ring-pink-500 focus:ring-2"
                    />
                    <label
                      htmlFor="newsletter"
                      className="ml-2 text-sm text-gray-600"
                    >
                      Quiero recibir actualizaciones sobre nuevos proyectos y
                      contenido del blog
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-4 px-6 rounded-lg font-semibold text-white transition-all duration-300 ${
                      isSubmitting
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 hover:scale-105 hover:shadow-lg"
                    }`}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2 animate-spin"></div>
                        Enviando...
                      </span>
                    ) : (
                      "Enviar Mensaje 🚀"
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
