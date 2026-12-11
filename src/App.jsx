import { Link } from "react-router-dom";
import "./App.css";

import CustomRoutes from "./Routes/customRoutes";

function App() {
   return (
      <>
         <h1 className="pokedex-heading">
            {" "}
            <Link to={"/"}>Pokedex</Link>
         </h1>
         <CustomRoutes />
      </>
   );
}

export default App;
