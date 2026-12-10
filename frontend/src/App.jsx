
import { Header } from "./components/Header";
import Inicio from "./pages/Inicio";
import SobreNosotros from "./pages/Sobrenosotros";
import MisionVision from "./pages/MisionVision";
import ServiciosProductos from "./pages/Serviciosproductos";
import ClientesAliados from "./pages/Clientesaliados";
import Galeria from "./pages/Galeria";
import Footer from "./components/Footer";
import Testimonios from "./pages/Testimonios";
import Contacto from "./pages/Contacto";
import RedesSociales from "./pages/Redessociales";
import AvisoPrivacidad from "./pages/Avisoprivacidad";

function App() {
  return (
    <>
      <Header />
      <Inicio />
      <SobreNosotros />
      <MisionVision />
      <ServiciosProductos />
      <ClientesAliados />
      <Galeria />
      <Testimonios />
      <Contacto />
      <RedesSociales />
      <AvisoPrivacidad />
      <Footer />
    </>
  );
}

export default App;
