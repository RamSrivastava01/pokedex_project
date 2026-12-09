import { useEffect } from "react";
import axios from "axios";
import { useState } from "react";
import Pokemon from "../Pokemon/Pokemon.jsx";
import "./PokemonList.css";
function PokemonList() {
   const [pokemonList, setPokemonList] = useState([]);
   const [isLoading, setIsLoading] = useState(true);
   async function downloadPokemons() {
      const response = await axios.get("https://pokeapi.co/api/v2/pokemon/");
      setIsLoading(false);
      const pokemonResult = response.data.results;
      const pokemonResultPromise = pokemonResult.map((pokemon) =>
         axios.get(pokemon.url),
      );
      const pokemonData = await axios.all(pokemonResultPromise);
      // console.log(pokemonData);

      const res = pokemonData.map((pokeData) => {
         const pokemon = pokeData.data;

         return {
            name: pokemon.name,
            image: pokemon.sprites.other.dream_world.front_default,
            type: pokemon.types,
            id: pokemon.id,
         };
      });

      setPokemonList(res);
   }
   useEffect(() => {
      downloadPokemons();
   }, []);
   return (
      <div className="pokemon-list-wrapper">
         <h1 className="pokemon-list-title">List of pokemons</h1>
         <div className="pokemon-wrapper">
            {isLoading
               ? "Loading..."
               : pokemonList.map((pokemon) => {
                    return (
                       <Pokemon
                          name={pokemon.name}
                          image={pokemon.image}
                          key={pokemon.id}
                          id={pokemon.id}
                       />
                    );
                 })}
         </div>
         <div className="controls">
            <button>Prev</button>
            <button>Next</button>
         </div>
      </div>
   );
}

export default PokemonList;
