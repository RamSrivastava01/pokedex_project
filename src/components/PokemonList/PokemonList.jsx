import Pokemon from "../Pokemon/Pokemon.jsx";
import "./PokemonList.css";
import usePokemonList from "../../hooks/usePokemonList.js";
function PokemonList() {
   const { pokemonListState, setPokemonListState } = usePokemonList(
      "https://pokeapi.co/api/v2/pokemon/",
   );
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
