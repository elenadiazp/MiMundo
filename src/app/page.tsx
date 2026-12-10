
import Cine from "@/components/Cine/Cine";
import Header from "@/components/Header/Header";
import Inicio from "@/components/Inicio/Inicio";
import Proyectos from "@/components/Proyectos/Proyectos";

export default function Home() {
  return (
   <>
   <Header></Header>
   <Inicio></Inicio>
   <Proyectos></Proyectos>
   <Cine></Cine>
   </>
  );
}
