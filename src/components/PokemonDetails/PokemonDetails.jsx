import { useParams } from "react-router-dom";
import "./PokemonDetails.css";
import usePokemonList from "../../hooks/usePokemonList.js";
import usePokemonDetails from "../../hooks/usePokemonDetails.js";

function PokemonDetails({ pokemonName }) {
   // The :id in /pokemon/:id is available through useParams().
   const { id } = useParams();
   const { pokemon, isLoading, error } = usePokemonDetails(id, pokemonName);

   //fetching the pokemons on the basis of Type
   const { pokemonListState } = usePokemonList(
      `https://pokeapi.co/api/v2/type/${pokemon?.types?.[0] ?? "fire"}`,
      true,
   );

   if (isLoading)
      return <main className="pokemon-details-wrapper">Loading...</main>;
   if (error) return <main className="pokemon-details-wrapper">{error}</main>;
   if (!pokemon) return null;

   return (
      <main className="pokemon-details-wrapper">
         <section className="pokemon-details-card">
            <div className="pokemon-details-heading">
               <span className="pokemon-details-kicker">Pokédex entry</span>
               <div className="pokemon-name">{pokemon.name}</div>
            </div>

            <div className="pokemon-artwork">
               <img src={pokemon.image} alt={pokemon.name || "Pokemon"} />
            </div>

            <div className="pokemon-details">
               <div className="pokemon-stat">
                  <span className="pokemon-stat-label">Height</span>
                  <span className="pokemon-stat-value">{pokemon.height}</span>
               </div>
               <div className="pokemon-stat">
                  <span className="pokemon-stat-label">Weight</span>
                  <span className="pokemon-stat-value">{pokemon.weight}</span>
               </div>
               <div className="pokemon-stat pokemon-types">
                  <span className="pokemon-stat-label">Type</span>
                  <span className="pokemon-type-list">
                     {pokemon.types?.map((type) => (
                        <span className="pokemon-type" key={type}>
                           {type}
                        </span>
                     ))}
                  </span>
               </div>
            </div>
         </section>
         {pokemon.types && (
            <div className="related-pokemon">
               <h2 className="related-pokemon-title">
                  More {pokemon.types[0]} type Pokémon
               </h2>
               <ul className="related-pokemon-list">
                  {pokemonListState.pokemonList &&
                     pokemonListState.pokemonList.map((p) => (
                        <li
                           className="related-pokemon-item"
                           key={p.pokemon.name}
                        >
                           {p.pokemon.name}
                        </li>
                     ))}
               </ul>
            </div>
         )}
      </main>
   );
}

export default PokemonDetails;
