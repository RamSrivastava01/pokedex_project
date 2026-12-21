import axios from "axios";
import { useEffect, useState } from "react";


function usePokemonDetails(id, pokemonName) {
   const [pokemon, setPokemon] = useState(null);
   const [isLoading, setIsLoading] = useState(true);
   const [error, setError] = useState(null);

   useEffect(() => {
      let isCurrent = true;

      async function downloadPokemon() {
         try {
            setIsLoading(true);
            setError(null);
            let response;
            if(pokemonName){
               response = await axios.get(
                  `https://pokeapi.co/api/v2/pokemon/${pokemonName}`,
               );
            }
            else{
               response = await axios.get(
               `https://pokeapi.co/api/v2/pokemon/${id}`);
            }

            if (isCurrent) {
               setPokemon({
                  name: response.data.name,
                  image:
                     response.data.sprites.other.dream_world.front_default ??
                     response.data.sprites.front_default,
                  weight: response.data.weight,
                  height: response.data.height,
                  types: response.data.types.map((t) => t.type.name),
               });
            }
         } catch (requestError) {
            if (isCurrent) {
               setError("Pokemon could not be found.");
               setPokemon(null);
            }
         } finally {
            if (isCurrent) setIsLoading(false);
         }
      }

      downloadPokemon();
      return () => {
         isCurrent = false;
      };
   }, [id]);

   return { pokemon, isLoading, error };
}

export default usePokemonDetails;

