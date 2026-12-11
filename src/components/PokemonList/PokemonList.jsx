import { useEffect } from "react";
import axios from "axios";
import { useState } from "react";
import Pokemon from "../Pokemon/Pokemon.jsx";
import "./PokemonList.css";
function PokemonList() {
   const [pokemonList, setPokemonList] = useState([]);
   const [isLoading, setIsLoading] = useState(true);

   const [pokedexUrl, setPokedexUrl] = useState(
      "https://pokeapi.co/api/v2/pokemon/",
   );

   const [nextUrl, setNextUrl] = useState("");
   const [prevUrl, setPrevUrl] = useState("");
   async function downloadPokemons() {
      setIsLoading(true);
      const response = await axios.get(pokedexUrl);
      setIsLoading(false);
      console.log(response.data);
      setNextUrl(response.data.next);
      setPrevUrl(response.data.previous);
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
   }, [pokedexUrl]);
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
            <button
               disabled={prevUrl == null ? true : false}
               onClick={() => setPokedexUrl(prevUrl)}
            >
               Prev
            </button>
            <button
               disabled={nextUrl == null ? true : false}
               onClick={() => setPokedexUrl(nextUrl)}
            >
               Next
            </button>
         </div>
      </div>
   );
}

export default PokemonList;
