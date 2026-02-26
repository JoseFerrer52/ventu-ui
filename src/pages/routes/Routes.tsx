import { useNavigate, useLocation } from "react-router-dom";
import { Layout } from "../../shared/components/Layout";
import MainRoutes from "./components/MainRoutes";

const Routes = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleSelect = (item: string) => {
    if (item.match(/Proyectos-\d+/)) {
      const projectId = item.split("-")[1];
      navigate(`/main/Proyectos/${projectId}/tasks`);
    } else {
      const routePath = item.toLowerCase().replace(/\s+/g, "-");
      navigate(`/main/${routePath}`);
    }
  };
  

  const handleProjectAdded = (project: any) => {
    // Implement your logic for when a project is added
    console.log("Project added:", project);
  };

  return (
    <Layout
      onSelect={handleSelect}
      selectedItem={convertRouteToName(location.pathname)}
      onProjectAdded={handleProjectAdded}
    >
      <div className=" min-h-[calc(100vh-56px)]">
        <MainRoutes />
      </div>
    </Layout>
  );
};

const convertRouteToName = (pathname: string): string => {
  const parts = pathname.split("/").filter(Boolean);
  
  if (parts.length < 2) return "Home";
  
  const mainRoute = parts[1];
  
  // Manejar rutas de proyectos (se mantiene igual)
  if (mainRoute === "proyectos") {
    if (parts.length >= 3 && !isNaN(Number(parts[2]))) {
      return `Proyectos-${parts[2]}`;
    }
    return "Proyectos";
  }
  
  const routeMap: Record<string, string> = {
    home: "Home",
    // Asegúrate que esta clave coincida con el resultado de .toLowerCase().replace(/\s+/g, "-")
    "sale-receivable": "Ventas a Plazos", // ⬅️ Clave ajustada
    dashboard: "Dashboard", // ⬅️ Nueva clave para Dashboard
  };
  
  // Manejar el caso de 'details/:id' dentro de 'home'
  if (mainRoute === "home" && parts[2] === "details") {
      return "Home"; // Mantiene el menú activo en Home
  }

  return routeMap[mainRoute] || "Home";
};

export default Routes; 