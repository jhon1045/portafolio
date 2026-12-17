import { create } from 'zustand';
import proyecto1 from '../proyectos/Captura de pantalla 2025-11-13 124543.png';
import proyecto2 from '../proyectos/Captura de pantalla 2025-11-13 124819.png';
import proyecto3 from '../proyectos/Captura de pantalla 2025-11-13 124957.png';
import proyecto4 from '../proyectos/Captura de pantalla 2025-11-13 125120.png';
import proyecto5 from '../proyectos/Captura de pantalla 2025-11-13 125218.png';
import proyecto6 from '../proyectos/Captura de pantalla 2025-11-13 125322.png';
import proyectoMym from '../proyectos/mym-app.png';
import proyectoParqueadero from '../proyectos/parqueadero-login.png';
import proyectoApiTickets from '../proyectos/api-tickets.png';
import proyectoChoco4rt from '../proyectos/choco4rt.png';

export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  tags: string[];
  tools: string[];
  challenges: string;
  results: string;
  projectUrl?: string;
  repoUrl?: string;
}

interface ProjectStore {
  projects: Project[];
}

export const useProjectStore = create<ProjectStore>(() => ({
  projects: [
    {
      id: '7',
      title: 'MyM - Acompañamiento Infantil',
      description:
        'Aplicación web para niños con un programa de 6 semanas y 18 ejercicios guiados de respiración, control postural, movimiento y concentración, con temporizador, insignias, historial de progreso y 8 mini juegos de atención y memoria.',
      fullDescription:
        'MyM es una aplicación web pensada para acompañar a niños en un programa de 6 semanas. Cada sesión guía al niño por un ejercicio con temporizador y explicación paso a paso, y al terminarlo gana insignias y ve su avance en un historial. El programa cubre 18 ejercicios de respiración, control postural, movimiento y concentración, más 8 mini juegos de atención y memoria. El progreso de cada niño se guarda en una API propia (Node.js + Express + Mongoose sobre MongoDB Atlas), así que se conserva al recargar o cambiar de dispositivo. El acceso es con el nombre del niño, sin contraseña, y las cuentas de adulto usan Firebase Auth con Google o Facebook.',
      image: proyectoMym,
      imageAlt: 'Pantalla de inicio de la aplicación MyM',
      tags: ['React', 'Node.js', 'MongoDB'],
      tools: ['React 18', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'Mongoose', 'MongoDB Atlas', 'Firebase Auth'],
      challenges:
        'El reto principal fue que el avance del niño no se perdiera: cada ejercicio completado se envía a la API y se recupera al volver a entrar, con estados de carga y error para que la sesión no se rompa si el servidor tarda. También hubo que ajustar la duración y el lenguaje de cada ejercicio para que un niño lo entienda solo.',
      results:
        'Programa completo de 6 semanas con 18 ejercicios y 8 mini juegos funcionando en producción, con insignias, historial y progreso persistente por niño.',
      projectUrl: 'https://actividad-m-m.vercel.app/',
      repoUrl: 'https://github.com/jhon1045/Actividad-M-M',
    },
    {
      id: '1',
      title: 'Plataforma de Streaming de Video (Netflix Clone)',
      description:
        'Desarrollé una plataforma de streaming de video similar a Netflix, con interfaz de usuario dinámica, gestión de contenido y autenticación de usuarios.',
      fullDescription:
        'Desarrollé una plataforma de streaming de video que emula la experiencia de usuario de servicios como Netflix. Incluye una interfaz interactiva para la exploración de contenido (películas, series), detalles específicos de cada título, y un sistema de autenticación de usuarios para acceso personalizado. El diseño es responsive para adaptarse a diferentes dispositivos.',
      image: proyecto1,
      imageAlt: 'developer workspace',
      tags: ['React', 'Node.js', 'MongoDB'],
      tools: ['React', 'Node.js', 'Express', 'MongoDB', 'TailwindCSS', 'JWT'],
      challenges:
        'El principal desafío fue gestionar el flujo de datos para cargar contenido de manera eficiente y mantener una interfaz fluida, incluso con múltiples elementos visuales. Implementé un sistema de rutas dinámicas y componentes de React optimizados para el renderizado.',
      results:
        'Creación de una experiencia de usuario inmersiva y familiar. Demostración de habilidades en el desarrollo de aplicaciones de gran escala y manejo de datos complejos, con un enfoque en el rendimiento y la usabilidad.',
      projectUrl: 'https://luxury-conkies-35e64a.netlify.app/',
    },
    {
      id: '2',
      title: 'Plataforma de Menú Interactivo y E-commerce de Comida',
      description:
        "Desarrollé un sistema de menú dinámico para restaurantes, que permite a los usuarios filtrar productos por tipo y rango de precio en tiempo real, mejorando la experiencia de compra.",
      fullDescription:
        'Plataforma interactiva diseñada para la visualización y gestión del menú de un restaurante. Permite a los usuarios navegar por los productos (hamburguesas, pizzas, ensaladas, etc.) y aplicar múltiples filtros de manera simultánea (por categoría y por precio). La interfaz prioriza la usabilidad y la velocidad de carga del contenido visual.',
      image: proyecto2,
      imageAlt: 'software architecture diagram',
      tags: ['React', 'TailwindCSS', 'JavaScript'],
      tools: ['React', 'TailwindCSS', 'JWT'],
      challenges:
        'El principal desafío fue optimizar el manejo de estados en el Front-End para asegurar que los filtros se aplicaran de manera instantánea y que la cuadrícula del menú se renderizara sin lags, manteniendo la coherencia de los datos.',
      results:
        'Creación de una experiencia de navegación superior al menú estático. El sistema es totalmente modular, permitiendo al administrador agregar o modificar filtros y categorías sin necesidad de modificar el código fuente',
        projectUrl: 'https://hamburguesa11.netlify.app/',
    },
    {
      id: '3',
      title: 'Plataforma de Gestión de Enlaces Dinámicos',
      description:
        "Desarrollé una biblioteca de enlaces visualmente atractiva, permitiendo la organización y navegación rápida de recursos web y redes sociales a través de un dashboard centralizado.",
      fullDescription:
        'Plataforma diseñada para la gestión y visualización de una gran colección de enlaces y recursos web. Los enlaces se presentan en una interfaz de cuadrícula dinámica, utilizando tarjetas personalizadas y un diseño moderno. La arquitectura permite al administrador añadir, categorizar y modificar los enlaces a través de un sistema de administración interno.',
      image: proyecto3,
      imageAlt: 'project interface preview',
      tags: ['React', 'TailwindCSS', 'Accesibilidad'],
      tools: ['React', 'TailwindCSS', 'Framer Motion', 'React Hook Form'],
      challenges:
        'El principal desafío fue construir un sistema de grid que manejara la adaptabilidad a diferentes resoluciones (responsividad) sin usar demasiadas consultas de medios (media queries), centrándose en las clases utilitarias de Tailwind para una composición fluida.',
      results:
        'Creación de un recurso central y visualmente atractivo para la organización de datos. Demostración de habilidades en la creación de componentes reutilizables y el manejo de grandes conjuntos de datos de configuración (URLs, iconos, metadata).',
        projectUrl: 'https://diccionario122.netlify.app/',
    },
    {
      id: '4',
      title: 'Implementación de Gráficos 3D Interactivos',
      description:
        "Proyecto enfocado en el renderizado de gráficos 3D en tiempo real en la web, utilizando Three.js para crear animaciones y geometrías complejas.",
      fullDescription:
        'Demostración técnica de la implementación de gráficos tridimensionales en un entorno web. El proyecto se centra en la creación, renderizado y animación de una geometría básica (cubo) en el lienzo (canvas) del navegador, utilizando la librería Three.js sobre WebGL para un rendimiento óptimo.',
      image: proyecto4,
      imageAlt: 'developer tools collection',
      tags: ['Three.js', 'JavaScript', 'vite'],
      tools: ["Three.js", "HTML5", "vite", "JavaScript"],
      challenges:
        'El principal desafío fue entender y configurar el pipeline de renderizado 3D (cámara, escena y renderer). Además, optimizar el bucle de animación para asegurar que la rotación fuera consistente y no sobrecargara los recursos del navegador.',
      results:
        'Creación exitosa de una visualización 3D ligera y en tiempo real. Demostración de habilidades en la programación de gráficos avanzados, lo que diferencia el perfil de un desarrollador Front-End de alto nivel.',
        projectUrl: 'https://cubo1234.netlify.app/',
    },
    {
      id: '5',
      title: 'Explorador de Catálogo de Películas (Integración API)',
      description:
        "Aplicación Front-End desarrollada para consultar y visualizar catálogos de películas en tiempo real, demostrando la integración eficiente con APIs de terceros y el manejo de datos asíncronos.",
      fullDescription:
        'Proyecto enfocado en la interacción con servicios web externos. Consiste en una aplicación front-end que se conecta a una API de películas (ej. TMDb) para obtener y renderizar una colección de posters y metadatos en una interfaz de usuario limpia y organizada.',
      image: proyecto5,
      imageAlt: 'e-commerce platform interface',
      tags: ['React', 'vite', 'Firebase'],
      tools: ['React', 'CSS', 'API REST', 'Firebase', 'Firestore', 'Axios'],
      challenges:
        'El principal desafío fue gestionar correctamente la latencia de las llamadas a la API y optimizar la carga de múltiples imágenes (posters) para garantizar que la interfaz se sintiera rápida y responsiva al usuario final.',
      results:
        'Demostración de una habilidad crítica: la integración fluida de servicios externos y el manejo eficiente de datos asíncronos, que son esenciales para cualquier aplicación Full-Stack moderna',
        projectUrl: 'https://peliculas67.netlify.app/',
    },
    {
      id: '6',
      title: 'Aplicación de Gestión de Tareas',
      description:
        "Desarrollé una aplicación Full-Stack de gestión de tareas que implementa las cuatro operaciones CRUD (Crear, Leer, Actualizar, Eliminar), demostrando un manejo robusto del estado en React.",
      fullDescription:
        'Aplicación fundamental diseñada para demostrar el dominio del patrón CRUD, esencial en el desarrollo de software. Permite a los usuarios crear nuevas tareas, listarlas, modificar su contenido y eliminarlas permanentemente. El proyecto se centra en la lógica de negocio y la interacción directa con la capa de datos.',
      image: proyecto6,
      imageAlt: 'analytics dashboard',
      tags: ['React', 'TailwinCSS', 'vite'],
      tools: ['React', 'TailwinCSS', 'vite', 'React Hooks'],
      challenges:
        'El principal desafío fue construir la lógica de la función "Editar", asegurando que solo el elemento seleccionado pasara a modo de edición, sin afectar el rendimiento de la lista completa de tareas. Esto requirió un manejo preciso del state por cada componente',
      results:
        'Demostración de dominio de los fundamentos de React y la arquitectura de aplicaciones web. Este proyecto sirve como plantilla base para cualquier desarrollo futuro que requiera gestión de datos.',
        projectUrl: 'https://lista-tareas1234.netlify.app/',
    },
    {
      id: '8',
      title: 'Sistema de Gestión de Parqueadero',
      description:
        'Aplicación web para administrar un parqueadero: registro de entrada y salida de vehículos con asignación de celda, control de celdas disponibles, gestión de pagos y administración de usuarios con inicio de sesión.',
      fullDescription:
        'Proyecto de grado de la Tecnología en Desarrollo de Software (IU Digital, 2025). El sistema registra la entrada y la salida de vehículos asignando una celda disponible, permite validar y liberar celdas desde un tablero, gestiona los pagos y administra los usuarios con inicio y cierre de sesión. La conexión a la base de datos se hace con PHP y PDO usando consultas preparadas sobre MySQL.',
      image: proyectoParqueadero,
      imageAlt: 'Pantalla de inicio de sesión del sistema de parqueadero',
      tags: ['PHP', 'MySQL', 'JavaScript'],
      tools: ['PHP (PDO)', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'Bootstrap 5'],
      challenges:
        'El reto principal fue que una celda nunca quedara asignada a dos vehículos: la entrada valida si la celda está libre antes de guardar el movimiento y la libera al registrar la salida. También hubo que separar las pantallas de cada operación (entrada y salida, celdas, pagos, usuarios) para que el sistema se pudiera mantener archivo por archivo.',
      results:
        'Sistema completo funcionando con registro de entrada y salida, tablero de celdas, pagos y usuarios con acceso por sesión, entregado como proyecto de grado.',
      repoUrl: 'https://github.com/jhon1045/sistema-parqueadero',
    },
    {
      id: '9',
      title: 'API REST de Tickets de Soporte (Spring Boot)',
      description:
        'API REST en Spring Boot para gestionar tickets de soporte técnico, con CRUD completo sobre MySQL, validación de datos, estados y prioridades tipados y códigos HTTP correctos. Desplegada en Render con Docker.',
      fullDescription:
        'API REST construida con Spring Boot y JPA/Hibernate para administrar tickets de soporte técnico. Expone el CRUD completo (listar, consultar, crear, actualizar y eliminar) sobre MySQL, con un perfil H2 para correr la demo sin base de datos externa. Los datos de entrada se validan con DTOs y bean validation, el estado y la prioridad son enums (OPEN, IN_PROGRESS, CLOSED y HIGH, MEDIUM, LOW) y cada operación responde con el código HTTP que corresponde. El proyecto se empaqueta con Docker y está desplegado en Render; la demo pública es de solo lectura a propósito, así que las escrituras responden 403.',
      image: proyectoApiTickets,
      imageAlt: 'Respuesta JSON de la API de tickets en vivo',
      tags: ['Spring Boot', 'Java', 'MySQL'],
      tools: ['Spring Boot', 'Java', 'JPA / Hibernate', 'MySQL', 'H2', 'Bean Validation', 'Docker', 'Render'],
      challenges:
        'El reto fue separar lo que entra de lo que se guarda: los DTOs validan el cuerpo de cada petición antes de tocar la base de datos, y las respuestas usan el código HTTP correcto en cada caso (201 al crear, 404 cuando el ticket no existe, 400 cuando la validación falla). También hubo que dejar la demo pública en solo lectura para que cualquiera pueda verla sin poder modificar los datos.',
      results:
        'API funcionando en producción: /api/tickets devuelve los tickets de ejemplo y /health responde UP. El CRUD completo con persistencia en MySQL se corre en local.',
      projectUrl: 'https://api-tickets-soporte.onrender.com/api/tickets',
      repoUrl: 'https://github.com/jhon1045/api-tickets-soporte',
    },
    {
      id: '10',
      title: 'Choco4rt - Tienda en Línea y Panel de Administración',
      description:
        'Tienda en línea y panel de administración para una chocolatería artesanal: catálogo y carrito reales, checkout con cálculo de envío, pedidos y clientes guardados en base de datos, y un panel para ver indicadores, gestionar pedidos, precios e inventario y crear productos.',
      fullDescription:
        'Choco4rt es una tienda en línea con su propio panel de administración, hecha para una chocolatería artesanal de Sabaneta. El backend es una API en Java 21 con Spring Boot que guarda productos, clientes y pedidos en PostgreSQL (Neon); el frontend está en React con TypeScript y Tailwind CSS, y todo corre desplegado en Render. En la tienda el cliente navega el catálogo por categorías, busca, arma el carrito y completa el pedido con el cálculo de envío incluido. En el panel, con inicio de sesión, se ven los indicadores del día (pedidos y ventas), se gestionan los pedidos, se cambian precios y stock y se crean productos nuevos con su foto, que aparecen de una vez en el catálogo. La pasarela de pagos está en modo de prueba, así que no cobra dinero real, y la factura que genera no tiene validez fiscal.',
      image: proyectoChoco4rt,
      imageAlt: 'Portada de la tienda Choco4rt',
      tags: ['Spring Boot', 'React', 'PostgreSQL'],
      tools: ['Java 21', 'Spring Boot', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL (Neon)', 'Render'],
      challenges:
        'El reto fue que la tienda y el panel trabajaran sobre los mismos datos: un producto creado en el panel tenía que aparecer en el catálogo con su precio y su stock, y la alerta de stock bajo solo debía mirar los productos publicados. También hubo que ajustar el carrito para que el total incluyera el envío y el pedido quedara guardado con los datos del cliente.',
      results:
        'Tienda y panel funcionando en producción sobre PostgreSQL: el catálogo sale de la base de datos, los pedidos quedan guardados con su cliente y desde el panel se administra el negocio sin tocar código. Los pagos siguen en modo de prueba: no cobran dinero real y la factura no tiene validez fiscal.',
      projectUrl: 'https://choco4rt-web.onrender.com',
      repoUrl: 'https://github.com/jhon1045/choco4rt',
    },
  ],
}));
