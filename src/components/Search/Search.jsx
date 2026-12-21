import { useState } from "react";
import "./Search.css";

import useDebounce from "../../hooks/useDebounce.js";
function Search({ updateSearchTerm }) {
   const debouncedCallback = useDebounce((e) =>
      updateSearchTerm(e.target.value),
   );
   console.log(debouncedCallback());
   return (
      <div className="search-wrapper">
         <input
            id="pokemon-name-search" 
            type="text"
            placeholder="Search Your Pokemon"
            onChange={debouncedCallback}
         />
      </div>
   );
}

export default Search;
