import { Link } from "react-router-dom";
import PokemonList from "../PokemonList/PokemonList";
import Search from "../Search/Search";
import "./Pokedex.css";
import { useEffect, useState } from "react";
import PokemonDetails from "../PokemonDetails/PokemonDetails";
function Pokedex() {
   const [searchTerm, setSearchTerm] = useState("");

   useEffect(() => {}, [searchTerm]);
   return (
      <div className="pokedex-wrapper">
         <Search updateSearchTerm={setSearchTerm} />
         {!searchTerm ? (
            <PokemonList />
         ) : (
            <PokemonDetails key={searchTerm} pokemonName={searchTerm} />
         )}
      </div>
   );
}

export default Pokedex;
