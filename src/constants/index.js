import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
  dtic,
  umss,
  recotrash,
  ezrental,
  bettystore,
  cesa,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "Sobre mí",
  },
  {
    id: "experience",
    title: "Experiencia",
  },
  {
    id: "projects",
    title: "Proyectos",
  },
  {
    id: "articles",
    title: "Artículos",
  },
  {
    id: "contact",
    title: "Contacto",
  },
];

const services = [
  {
    title: "Desarrollador Full Stack",
    icon: web,
  },
  {
    title: "Desarrollador Frontend",
    icon: mobile,
  },
  {
    title: "Desarrollador Backend",
    icon: backend,
  },
  {
    title: "Analista de Datos",
    icon: creator,
  },
];

const technologies = [
  {
    name: "JavaScript",
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
  },
  {
    name: "TypeScript",
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg',
  },
  {
    name: "React JS",
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
  },
  {
    name: "Tailwind CSS",
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
  },
  {
    name: "Ant Design",
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/antdesign/antdesign-original.svg',
  },
  {
    name: "Node JS",
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original-wordmark.svg',
  },
  {
    name: "Express JS",
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg',
  },
  {
    name: "PHP",
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg',
  },
  {
    name: "Yii",
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/yii/yii-original.svg',
  },
  {
    name: "Firebase",
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg',
  },
  {
    name: "MySQL",
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
  },
  {
    name: "PostgreSQL",
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg',
  },
  {
    name: "Git",
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg',
  },
];

const experiences = [
  {
    title: "Desarrollador Full Stack",
    company_name: "Departamento de Tecnologías de la Información y Comunicación (DTIC) de la Universidad Mayor de San Simón",
    icon: dtic,
    iconBg: "#E6DEDD",
    date: "Agosto 2024 - Noviembre 2024",
    points: [
      "Desarrollar un sistema web para el Proyecto CASA (Centro de Aguas y Saneamiento Ambiental)",
      "Elaborar historias de usuario y backlogs de acuerdo a los requerimientos de los usuarios del proyecto asignado.",
      "Desarrollar los módulos en frontend con React y TypeScript.",
      "Implementar servicios en backend utilizando el framework Yii 2 con PHP.",
      "Elaborar documentación del proyecto.",
      "Participar en pruebas de calidad de software.",
      "Participar en la puesta en marcha del sistema desarrollado.",
    ],
  },
  {
    title: "Desarrollador Full Stack",
    company_name: "Universidad Mayor de San Simón",
    icon: umss,
    iconBg: "#E6DEDD",
    date: "Septiembre 2023 - Noviembre 2023",
    points: [
      "Desarrollar un sistema web de alquiler de residencias.",
      "Documentar la elicitación de requerimientos del sistema.",
      "Elaborar historias de usuario y backlogs del sistema.",
      "Realizar el diseño y desarrollar la base de datos en PostgreSQL.",
      "Implementar arquitectura cliente - servidor en backend con Node.js y Express.",
      "Desarrollar los módulos en frontend con React y JavaScript.",
      "Elaborar documentación del sistema.",
    ],
  },
  {
    title: "Desarrollador Backend",
    company_name: "Universidad Mayor de San Simón",
    icon: umss,
    iconBg: "#E6DEDD",
    date: "Marzo 2023 - Junio 2023",
    points: [
      "Desarrollar un sistema web para una tienda de barrio.",
      "Documentar la elicitación de requerimientos del sistema.",
      "Elaborar historias de usuario y backlogs del sistema.",
      "Realizar el diseño y desarrollar la base de datos en MySQL.",
      "Implementar servicios en backend con PHP.",
      "Elaborar documentación del sistema.",
    ],
  },
];

const articles = [
  {
    title:
      "Predicción de ventas mensuales utilizando modelos de series temporales aplicados al distribuidor Maconst-Diconst",
    summary:
      "Artículo académico derivado de mi proyecto de grado, orientado al análisis de datos históricos y a la comparación de modelos de series temporales como ARIMA, LSTM, Random Forest y Prophet.",
    journal:
      "Centro de Estadística Aplicada (CESA) - Universidad Mayor de San Simón",
    year: "2026",
    status: "Próxima publicación",
    image: cesa,
  },
];

const projects = [
  {
    name: "Reco Trash",
    description:
      "Sistema de gestión de residuos diseñada para optimizar los procesos de clasificación y reciclaje. Simplifica la categorización de residuos, la programación de la recolección y el seguimiento del reciclaje.",
    tags: [
      {
        name: "TypeScript",
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg',
      },
      {
        name: "React",
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
      },
      {
        name: "Tailwind CSS",
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
      },
      {
        name: "Python",
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
      },
      {
        name: "Flask",
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg',
      },
    ],
    image: recotrash,
    source_code_link: "https://github.com/agustinguzmanzenteno/project-reco-trash",
  },
  {
    name: "EzRental",
    description:
      "Sistema de gestión de alquileres diseñado para simplificar la gestión de propiedades. Con una interfaz intuitiva, puede gestionar eficientemente a sus inquilinos, pagos y contratos.",
    tags: [
      {
        name: "JavaScript",
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
      },
      {
        name: "React",
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
      },
      {
        name: "Ant Design",
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/antdesign/antdesign-original.svg',
      },
      {
        name: "Node JS",
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original-wordmark.svg',
      },
      {
        name: "Express JS",
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg',
      },
      {
        name: "PostgreSQL",
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg',
      },
    ],
    image: ezrental,
    source_code_link: "https://github.com/leonardoGit99/EzRental",
    live_site_link: "https://ez-rental-nine.vercel.app/",
  },
  {
    name: "Betty Store",
    description:
      "Betty Store es un sistema de punto de venta (POS) desarrollado para una tienda local. Está diseñado para optimizar las ventas, gestionar el inventario y gestionar las relaciones con los clientes.",
    tags: [
      {
        name: "JavaScript",
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
      },
      {
        name: "React",
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
      },
      {
        name: "Ant Design",
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/antdesign/antdesign-original.svg',
      },
      {
        name: "PHP",
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg',
      },
      {
        name: "MySQL",
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
      },
    ],
    image: bettystore,
    source_code_link: "https://github.com/agustinguzmanzenteno/betty-store",
  },
];

export { services, technologies, experiences, articles, projects };
