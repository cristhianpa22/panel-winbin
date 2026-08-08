import {
  faGauge,
  faClipboardList,
  faStar,
  faBook,
  faClock,
  faTrophy,
  faBox,
  faChartBar,
  faPhotoFilm,
  faRobot,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";

export const sidebarNavItems = [
  {
    path: "/dashboard",
    label: "Dashboard",
    icon: faGauge,
  },
  {
    path: "/auditoria",
    label: "Auditoría",
    icon: faClipboardList,
  },
  {
    path: "/categoria-puntaje",
    label: "Categoría Puntaje",
    icon: faStar,
  },
  {
    path: "/cursos",
    label: "Cursos",
    icon: faBook,
  },
  {
    path: "/detalle-session",
    label: "Detalle Sesión",
    icon: faClock,
  },
  {
    path: "/historial-ganadores",
    label: "Historial Ganadores",
    icon: faTrophy,
  },
  {
    path: "/material",
    label: "Material",
    icon: faBox,
  },
  {
    path: "/periodo-ranking",
    label: "Periodo Ranking",
    icon: faChartBar,
  },
  {
    path: "/recursos-multimedia",
    label: "Recursos Multimedia",
    icon: faPhotoFilm,
  },
  {
    path: "/registro-ia",
    label: "Registro IA",
    icon: faRobot,
  },
  {
    path: "/usuarios",
    label: "Usuarios",
    icon: faUsers,
  },
];
