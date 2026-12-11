# Pokédex

A responsive React Pokédex that lets you browse Pokémon from the [PokéAPI](https://pokeapi.co/), move through result pages, and open a detailed entry for each Pokémon.

## Features

- Browse Pokémon in a card-based list
- Navigate between API result pages with Previous and Next controls
- Disabled pagination controls when no previous or next page is available
- Open an individual Pokémon entry at `/pokemon/:id`
- View a Pokémon's artwork, height, weight, and types
- Shared Pokédex heading that links back to the home page
- Search input ready for search functionality

## Tech stack

- React 19
- Vite
- React Router
- Axios
- PokéAPI

## Getting started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm

### Installation

```bash
git clone <your-repository-url>
cd pokedex
npm install
```

### Run locally

```bash
npm run dev
```

Vite will print the local URL in the terminal, usually `http://localhost:5173`.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Creates an optimized production build in `dist/`. |
| `npm run preview` | Serves the production build locally. |
| `npm run lint` | Runs ESLint across the project. |

## Project structure

```text
src/
├── components/
│   ├── Pokedex/          # Home-page layout
│   ├── Pokemon/          # Pokémon list card
│   ├── PokemonDetails/   # Individual Pokémon entry
│   ├── PokemonList/      # API fetching and pagination
│   └── Search/           # Search input UI
├── Routes/               # Application routes
├── App.jsx               # Shared application shell and heading
└── main.jsx              # React and router bootstrap
```

## Data source

Pokémon data and artwork are retrieved from the public [PokéAPI](https://pokeapi.co/). An internet connection is required while using the app.
