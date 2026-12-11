import { useEffect } from "react";
import axios from "axios";
import { useState } from "react";
import Pokemon from "../Pokemon/Pokemon.jsx";
import "./PokemonList.css";
function PokemonList() {
   //state variables
   // const [pokemonList, setPokemonList] = useState([]);
   // const [isLoading, setIsLoading] = useState(true);

   // const [pokedexUrl, setPokedexUrl] = useState(
   //    "https://pokeapi.co/api/v2/pokemon/",
   // );

   // const [nextUrl, setNextUrl] = useState("");
   // const [prevUrl, setPrevUrl] = useState("");

   const [pokemonListState, setPokemonListState] = useState({
      pokemonList: [],
      isLoading: true,
      pokedexUrl: "https://pokeapi.co/api/v2/pokemon/",
      nextUrl: "",
      prevUrl: "",
   });
   console.log({ pokemonListState });
   //function to download pokemon
   async function downloadPokemons() {
      console.log("downloading pokemons");
      // setPokemonListState({ ...pokemonListState, isLoading: true });
      try {
         const response = await axios.get(pokemonListState.pokedexUrl);

         setPokemonListState({
            ...pokemonListState,
            nextUrl: response.data.next,
            prevUrl: response.data.previous,
         });

         const pokemonResult = response.data.results;
         const pokemonResultPromise = pokemonResult.map((pokemon) =>
            axios.get(pokemon.url),
         );

         const pokemonData = await axios.all(pokemonResultPromise);

         const pokeResults = pokemonData.map((pokeData) => {
            const pokemon = pokeData.data;

            return {
               name: pokemon.name,
               image: pokemon.sprites.other.dream_world.front_default,
               type: pokemon.types,
               id: pokemon.id,
            };
         });

         setPokemonListState((previousState) => ({
            ...previousState,
            pokemonList: pokeResults,
            isLoading: false,
            nextUrl: response.data.next,
            prevUrl: response.data.previous,
         }));
         console.log({ pokemonListState });
         console.log("downloading pokemon finished");
      } catch (error) {
         console.log(error);
      }
   }
   useEffect(() => {
      downloadPokemons();
   }, [pokemonListState.pokedexUrl]);

   return (
      <div className="pokemon-list-wrapper">
         <h1 className="pokemon-list-title">List of pokemons</h1>
         <div className="pokemon-wrapper">
            {pokemonListState.isLoading
               ? "Loading..."
               : pokemonListState.pokemonList.map((pokemon) => {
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
               disabled={pokemonListState.prevUrl == null ? true : false}
               onClick={() =>
                  setPokemonListState({
                     ...pokemonListState,
                     pokedexUrl: pokemonListState.prevUrl,
                  })
               }
            >
               Prev
            </button>
            <button
               disabled={pokemonListState.nextUrl == null ? true : false}
               onClick={() =>
                  setPokemonListState({
                     ...pokemonListState,
                     pokedexUrl: pokemonListState.nextUrl,
                  })
               }
            >
               Next
            </button>
         </div>
      </div>
   );
}

export default PokemonList;
