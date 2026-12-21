import axios from "axios";
import { useEffect, useState } from "react";


//This hook downloads and manages all the pokemons
function usePokemonList(url, type){
   console.log({url})
   const [pokemonListState, setPokemonListState] = useState({
      pokemonList: [],
      isLoading: true,
      pokedexUrl: url,
      nextUrl: "",
      prevUrl: "",
   });

   // Keep this reusable hook in sync when its caller supplies a new URL.
   // This happens on the details page after the Pokémon type has loaded.
   useEffect(() => {
      setPokemonListState((previousState) => ({
         ...previousState,
         pokedexUrl: url,
      }));
   }, [url]);

   //function to download pokemon
   async function downloadPokemons() {
      console.log("downloading pokemons");
      setPokemonListState({ ...pokemonListState, isLoading: true });
      const response= await axios.get(pokemonListState.pokedexUrl)
      console.log(response.data.pokemon)
      
      try {
         
         if(type){
            setPokemonListState((prevState)=>({
               ...prevState, pokemonList : response.data.pokemon.slice(0, 5), 
               isLoading : false
            }))
           
         }else{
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
         
         console.log("downloading pokemon finished");
      }
    
        
      } catch (error) {
         console.log(error);
      }
   }
   useEffect(()=>{
      downloadPokemons()
   },[pokemonListState.pokedexUrl])
     
   return {
      pokemonListState, setPokemonListState
   }
}
export default usePokemonList
