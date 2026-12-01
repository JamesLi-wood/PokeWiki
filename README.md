# PokeWiki

A comprehensive Pokémon encyclopedia developed with **Next.js** and powered by **PokéAPI**. Browse National and Regional Pokédexes across multiple game generations, or explore the complete collection of 1,025+ Pokémon.

Challenge yourself with an interactive **Pokémon guessing game**, where you identify Pokémon based on their respective regions.

Discover detailed Pokémon stats, abilities, movesets, evolution chains, and type effectiveness.

## Features

- **Pokédex Page** with 4 features:
  - Pokémon Display — Displays 49 pokémon per page, featuring their game-specific sprites, names, and types
  - Pokédex Selection — Toggle between the national and regional pokédex for the selected game version
  - Game Version Selection — Switch between supported pokémon game versions
  - Sprite Toggle — Switch between static and animated pokémon sprites when available
- **Pokémon Detail Page** with 7 features:
  - Basic Details — Pokémon name, national number, regular sprite and shiny varient, and type
  - Abilities — Displays all abilities and hidden ability
  - Evolution Chain — Visual interactive evolution chain
  - Info — Displays base happiness, capture rate, egg groups, experience growth, gender rate, base egg steps, height and weight
  - Stats — Stat table of respective pokémon
  - Type Chart — Display type effectiveness
  - Movesets — Full move table displaying learned moves and moves learned by tm. Includes power and accuracy, type and damage category
- **Guessing Game Page** with 3 features:
  - Region Selection — Select from all available regions
  - Card Reveal — Reveals pokémon by guessing it correctly, clicking on the card, or the reveal all button
  - Statistics Modal — Shows how many pokémon you guessed correctly and how many you revealed with a ring chart
- **Search** — Instant name search across the full list before details are even loaded
- **Pagination** — 49 pokémon per page with page number navigation
- **Responsive Design** — Works on desktop, laptop and mobile

## Tech Stack

| Layer      | Technology |
| ---------- | ---------- |
| Framework  | Next.js    |
| Language   | TypeScript |
| UI Library | Mantine    |
| Styling    | Tailwind   |
| Data       | PokéAPI    |
| Font       | Asap      |

## Getting Started

<p><strong><big>Prerequisites</big></strong></p>

- Node.js 20+
- npm

<p><strong><big>Installation</big></strong></p>

Install PokeWiki with npm

```bash
# Clone the repository
git clone <your-repo-url>

# Install dependencies
cd PokeWiki --> cd frontend
npm install
```

<p><strong><big>Deployment</big></strong></p>

To deploy this project run

```bash
cd frontend
npm run dev
```

The app will be available at http://localhost:3000

## Acknowledgements

- Pokémon sprite and data provided by [PokéAPI](https://pokeapi.co/)
- This is an unofficial fan project and is not affiliated with Nintendo, Game Freak, or The Pokémon Company.
