"use client";
import { useState } from "react";
import api from "../lib/api";

interface FanMadeDevilFruit {
  id?: string;
  name: string;
  japaneseName: string;
  romanizedName: string;
  officialEnglishName: string;
  meaning: string;
  type: string;
  creator: string;
  description: string;
  abilities: string[];
  weaknesses: string[];
  image: string;
  url: string;
}

export default function FanMadeFruitsPage() {
  const [searchType, setSearchType] = useState("");
  const [searchCreator, setSearchCreator] = useState("");
  const [newFruit, setNewFruit] = useState<FanMadeDevilFruit>({
    name: "",
    japaneseName: "",
    romanizedName: "",
    officialEnglishName: "",
    meaning: "",
    type: "",
    creator: "",
    description: "",
    abilities: [],
    weaknesses: [],
    image: "",
    url: "",
  });
  const [abilityInput, setAbilityInput] = useState("");
  const [weaknessInput, setWeaknessInput] = useState("");

  const [searchResults, setSearchResults] = useState<FanMadeDevilFruit[]>([]);
  const [allFruits, setAllFruits] = useState<FanMadeDevilFruit[]>([]);
  const [randomFruit, setRandomFruit] = useState<FanMadeDevilFruit | null>(null);

  const [expandedAll, setExpandedAll] = useState(false);
  const [expandedSearch, setExpandedSearch] = useState(false);

  const fetchFruits = async () => {
    try {
      const response = await api.get("/FanMadeDevilFruit/search", {
        params: { type: searchType || undefined, creator: searchCreator || undefined },
      });
      setSearchResults(response.data);
      setExpandedSearch(true);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchAllFruits = async () => {
    try {
      const response = await api.get("/FanMadeDevilFruit");
      setAllFruits(response.data);
      setExpandedAll(true);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchRandomFruit = async () => {
    try {
      const response = await api.get("/FanMadeDevilFruit/random");
      setRandomFruit(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const createFruit = async () => {
    try {
      const response = await api.post("/FanMadeDevilFruit", newFruit);
      setAllFruits([...allFruits, response.data]);
      setNewFruit({
        name: "",
        japaneseName: "",
        romanizedName: "",
        officialEnglishName: "",
        meaning: "",
        type: "",
        creator: "",
        description: "",
        abilities: [],
        weaknesses: [],
        image: "",
        url: "",
      });
      setAbilityInput("");
      setWeaknessInput("");
    } catch (error) {
      console.error(error);
    }
  };

  const addAbility = () => {
    if (abilityInput.trim()) {
      setNewFruit({ ...newFruit, abilities: [...newFruit.abilities, abilityInput] });
      setAbilityInput("");
    }
  };

  const removeAbility = (index: number) => {
    setNewFruit({
      ...newFruit,
      abilities: newFruit.abilities.filter((_, i) => i !== index),
    });
  };

  const addWeakness = () => {
    if (weaknessInput.trim()) {
      setNewFruit({ ...newFruit, weaknesses: [...newFruit.weaknesses, weaknessInput] });
      setWeaknessInput("");
    }
  };

  const removeWeakness = (index: number) => {
    setNewFruit({
      ...newFruit,
      weaknesses: newFruit.weaknesses.filter((_, i) => i !== index),
    });
  };

  const renderFruit = (fruit: FanMadeDevilFruit) => (
    <div key={fruit.id} style={{ border: "1px solid #ccc", padding: 10, margin: 10 }}>
      {fruit.image && <img src={fruit.image} alt={fruit.name} width={150} />}
      <h3>{fruit.officialEnglishName || fruit.name}</h3>
      <p><strong>Type:</strong> {fruit.type}</p>
      <p><strong>Creator:</strong> {fruit.creator}</p>
      <p><strong>Meaning:</strong> {fruit.meaning}</p>
      <p><strong>Description:</strong> {fruit.description}</p>
      <p><strong>Abilities:</strong> {fruit.abilities.join(", ")}</p>
      <p><strong>Weaknesses:</strong> {fruit.weaknesses.join(", ")}</p>
      <p><a href={fruit.url} target="_blank" rel="noopener noreferrer">More Info</a></p>
    </div>
  );

  return (
    <div>
      <h1>Fan-Made Akuma no Mi</h1>

      <hr />

      <div style={{ marginBottom: "2rem" }}>

      <h2>Random Fruit</h2>
      <button onClick={fetchRandomFruit}>Get Random</button>
      {randomFruit && renderFruit(randomFruit)}

      <hr />

      <h2>Search by Filters</h2>
        <input
          type="text"
          placeholder="Type"
          value={searchType}
          onChange={(e) => setSearchType(e.target.value)}
        />
        <input
          type="text"
          placeholder="Creator"
          value={searchCreator}
          onChange={(e) => setSearchCreator(e.target.value)}
        />
        <button onClick={fetchFruits}>Search</button>
      </div>

      {expandedSearch && (
        <div>
          <button onClick={() => setExpandedSearch(false)}>Hide Search Results</button>
          {searchResults.map(renderFruit)}
        </div>
      )}
      <hr />
      <h2>All Fruits</h2>
      <button onClick={fetchAllFruits}>Get All</button>
      {expandedAll && (
        <div>
          <button onClick={() => setExpandedAll(false)}>Hide All Fruits</button>
          {allFruits.map(renderFruit)}
        </div>
      )}
      <hr />

      <div style={{ marginBottom: "2rem", border: "1px solid #ccc", padding: "1rem" }}>
        <h2>Create New Fruit</h2>
        <input
          type="text"
          placeholder="Name"
          value={newFruit.name}
          onChange={(e) => setNewFruit({ ...newFruit, name: e.target.value })}
        />
        <input
          type="text"
          placeholder="Creator"
          value={newFruit.creator}
          onChange={(e) => setNewFruit({ ...newFruit, creator: e.target.value })}
        />
        <input
          type="text"
          placeholder="Type"
          value={newFruit.type}
          onChange={(e) => setNewFruit({ ...newFruit, type: e.target.value })}
        />
        <input
          type="text"
          placeholder="Meaning"
          value={newFruit.meaning}
          onChange={(e) => setNewFruit({ ...newFruit, meaning: e.target.value })}
        />
        <input
          type="text"
          placeholder="Image URL"
          value={newFruit.image}
          onChange={(e) => setNewFruit({ ...newFruit, image: e.target.value })}
        />
        <input
          type="text"
          placeholder="URL"
          value={newFruit.url}
          onChange={(e) => setNewFruit({ ...newFruit, url: e.target.value })}
        />
        <textarea
          placeholder="Description"
          value={newFruit.description}
          onChange={(e) => setNewFruit({ ...newFruit, description: e.target.value })}
        />

        <div>
          <h3>Abilities</h3>
          <input
            type="text"
            placeholder="Add ability"
            value={abilityInput}
            onChange={(e) => setAbilityInput(e.target.value)}
          />
          <button onClick={addAbility}>Add</button>
          <ul>
            {newFruit.abilities.map((ability, idx) => (
              <li key={idx}>
                {ability} <button onClick={() => removeAbility(idx)} style={{ color: "red" }}>❌</button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Weaknesses</h3>
          <input
            type="text"
            placeholder="Add weakness"
            value={weaknessInput}
            onChange={(e) => setWeaknessInput(e.target.value)}
          />
          <button onClick={addWeakness}>Add</button>
          <ul>
            {newFruit.weaknesses.map((weakness, idx) => (
              <li key={idx}>
                {weakness} <button onClick={() => removeWeakness(idx)} style={{ color: "red" }}>❌</button>
              </li>
            ))}
          </ul>
        </div>

        <button onClick={createFruit}>Create Fruit</button>
      </div>

    </div>
  );
}
