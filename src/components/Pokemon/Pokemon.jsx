import React from "react";
import "./Pokemon.css";
import { Link } from "react-router-dom";
function Pokemon({ name, image, id }) {
   console.log({ message: `id from pokemon id : ${id}` });

   return (
      <div className="pokemon">
         <Link className="pokemon-link" to={`/pokemon/${id}`}>
            <div className="pokemon-card-name"> {name} </div>
            <div>
               <img src={image} alt="pokemon" />
            </div>
         </Link>
      </div>
   );
}

export default Pokemon;
