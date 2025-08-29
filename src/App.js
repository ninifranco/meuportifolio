import { BrowserRouter, Route, Routes } from "react-router-dom"
import Menu from "./componentes/Menu";
import Home from "./paginas/Home";
import SobreMim from "./componentes/SobreMim";
import Projetos from "./componentes/Projetos";
import Contato from "./componentes/Contato";
import Rodape from "./componentes/Rodape";
 
 
 
function App(){
  return(
    <BrowserRouter >
     <Menu />
   <Home />
 
   
   <Routes>
   <Route path="Menu" element={<Menu />} />
   <Route path="SobreMim" element={<SobreMim />} />
   <Route path="Projetos" element={<Projetos />} />
   <Route path="Contatos" element={<Contato />} />
</Routes>
 <Rodape />
    </BrowserRouter>
  )
}
 
export default App