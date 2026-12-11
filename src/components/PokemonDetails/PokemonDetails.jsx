import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./PokemonDetails.css";

function PokemonDetails() {
   const [pokemon, setPokemon] = useState({});
   const { id } = useParams();

   async function downloadPokemon() {
      const response = await axios.get(
         `https://pokeapi.co/api/v2/pokemon/${id}`,
      );

      // console.log(response.data);
      setPokemon({
         name: response.data.name,
         image: response.data.sprites.other.dream_world.front_default,
         weight: response.data.weight,
         height: response.data.height,
         types: response.data.types.map((t) => {
            return t.type.name;
         }),
      });
   }

   useEffect(() => {
      downloadPokemon();
   }, []);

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
      </main>
   );
}

export default PokemonDetails;
