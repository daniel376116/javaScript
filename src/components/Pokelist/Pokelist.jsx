import { useEffect, useState } from "react";
import "./PokeList.css";

export default function PokemonList() {
  const [pokemons, setPokemons] = useState([]);
  // Novo estado para guardar os detalhes do Pokémon clicado
  const [selectedPokemon, setSelectedPokemon] = useState(null);

  useEffect(() => {
    async function loadPokemons() {
      const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
      const data = await response.json();
      setPokemons(data.results);
    }

    loadPokemons();
  }, []);

  // Nova função para buscar os detalhes do Pokémon quando clicado
  async function handleSelectPokemon(url) {
    const response = await fetch(url);
    const data = await response.json();
    setSelectedPokemon(data);
  }

  return (
    <>
      <div className="pokemon-container">
        {pokemons.map((pokemon, index) => (
          <div
            key={index}
            className="pokemon-card"
            onClick={() => handleSelectPokemon(pokemon.url)}
          >
            <h3>{pokemon.name}</h3>
            <img
              src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`}
              alt={pokemon.name}
            />
          </div>
        ))}
      </div>

      {/* Modal que cobre a tela quando um Pokémon é selecionado */}
      {selectedPokemon && (
        <div className="modal-overlay" onClick={() => setSelectedPokemon(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedPokemon(null)}>
              X
            </button>

            <span className="pokemon-id">#{selectedPokemon.id}</span>
            <h2>{selectedPokemon.name}</h2>

            {/* Imagem oficial em alta resolução */}
            <img
              src={
                selectedPokemon.sprites.other["official-artwork"].front_default ||
                selectedPokemon.sprites.front_default
              }
              alt={selectedPokemon.name}
            />

            <div className="pokemon-types">
              {selectedPokemon.types.map((item) => (
                <span key={item.type.name} className="type-badge">
                  {item.type.name}
                </span>
              ))}
            </div>

            <div className="pokemon-info">
              <p><strong>Altura:</strong> {selectedPokemon.height / 10} m</p>
              <p><strong>Peso:</strong> {selectedPokemon.weight / 10} kg</p>
            </div>

            <div className="pokemon-stats">
              <h4>Status Base</h4>
              {selectedPokemon.stats.map((stat) => (
                <div key={stat.stat.name} className="stat-row">
                  <span>{stat.stat.name}:</span>
                  <strong>{stat.base_stat}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

