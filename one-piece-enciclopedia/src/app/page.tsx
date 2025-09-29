"use client";
import { useState } from "react";
import api from "./lib/api";

interface Character {
  id: string;
  name: string;
  image: string;
  officialEnglishName: string;
  status: string;
  affiliations: string;
  occupations: string;
  devilFruit: string;
  devilFruitType: string;
  devilFruitMeaning: string;
  debut: string;
  age: string;
  height: string;
  weight: string;
}

export default function CharactersPage() {
  const [name, setName] = useState("");
  const [character, setCharacter] = useState<Character | null>(null);

  const [allCharacters, setAllCharacters] = useState<Character[]>([]);
  const [showAll, setShowAll] = useState(false);
  const [selectedAllCharacter, setSelectedAllCharacter] = useState<Character | null>(null);

  const [randomCharacter, setRandomCharacter] = useState<Character | null>(null);

  const [stats, setStats] = useState<any>(null);

  const [status, setStatus] = useState("");
  const [affiliations, setAffiliations] = useState("");
  const [devilFruit, setDevilFruit] = useState("");
  const [searchResults, setSearchResults] = useState<Character[]>([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [selectedSearchCharacter, setSelectedSearchCharacter] = useState<Character | null>(null);

  const fetchCharacter = async () => {
    try {
      const response = await api.get(`/Character/name/${encodeURIComponent(name)}`);
      const data = response.data[0];
      if (data) {
        setCharacter(data);
      } else {
        setCharacter(null);
      }
    } catch {
      setCharacter(null);
    }
  };

  const fetchAllCharacters = async () => {
    const response = await api.get("/Character");
    setAllCharacters(response.data);
    setShowAll(true);
  };

  const fetchRandomCharacter = async () => {
    const response = await api.get("/Character/random");
    setRandomCharacter(response.data);
  };

  const fetchStats = async () => {
    const response = await api.get("/Character/stats");
    setStats(response.data);
  };

  const searchCharacters = async () => {
    const response = await api.get("/Character/search", {
      params: { status: status || undefined, affiliations: affiliations || undefined, devilFruit: devilFruit || undefined },
    });
    setSearchResults(response.data);
    setShowSearchResults(true);
  };

  const renderCharacterDetails = (c: Character) => (
    <div style={{ marginTop: "1rem", marginBottom: "1rem" }}>
      <img src={c.image.split("/revision")[0]} alt={c.name} width={200} />
      <h2>{c.name}</h2>
      {c.officialEnglishName && <p>Official English Name: {c.officialEnglishName}</p>}
      <p>Status: {c.status}</p>
      {c.affiliations && <p>Affiliations: {c.affiliations}</p>}
      {c.occupations && <p>Occupations: {c.occupations}</p>}
      {c.devilFruit && (
        <p>
          Devil Fruit: {c.devilFruit} ({c.devilFruitType}) — {c.devilFruitMeaning}
        </p>
      )}
      {c.debut && <p>Debut: {c.debut}</p>}
      {c.age && <p>Age: {c.age}</p>}
      {c.height && <p>Height: {c.height}</p>}
      {c.weight && <p>Weight: {c.weight}</p>}
    </div>
  );

  return (

    
    <div style={{ padding: "2rem" }}>

      <div> 
        <h1>Character Page</h1>
      </div>
      <hr />
      <div style={{ marginTop: "2rem" }}>
        <h2>Random Character</h2>
        <button onClick={fetchRandomCharacter}>Get Random</button>
        {randomCharacter && renderCharacterDetails(randomCharacter)}
      </div>
      <hr />
      <h2>Search Character</h2>
      <input
        type="text"
        placeholder="Enter character name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ marginRight: "1rem" }}
      />
      <button onClick={fetchCharacter}>Search</button>
      {character && renderCharacterDetails(character)}
       <hr />
      <h2>Search by Filters</h2>
        <input
          type="text"
          placeholder="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={{ marginRight: "0.5rem" }}
        />
        <input
          type="text"
          placeholder="Affiliations"
          value={affiliations}
          onChange={(e) => setAffiliations(e.target.value)}
          style={{ marginRight: "0.5rem" }}
        />
        <input
          type="text"
          placeholder="Devil Fruit"
          value={devilFruit}
          onChange={(e) => setDevilFruit(e.target.value)}
          style={{ marginRight: "0.5rem" }}
        />
        <button onClick={searchCharacters}>Search</button>
        <button onClick={() => setShowSearchResults(!showSearchResults)}>
          {showSearchResults ? "Hide" : "Show"}
        </button>
        {showSearchResults && (
          <ul>
            {searchResults.map((c) => (
              <li
                key={c.id}
                style={{ cursor: "pointer" }}
                onClick={() => setSelectedSearchCharacter(c)}
              >
                {c.name}
              </li>
            ))}
          </ul>
        )}
      <hr />
      <div style={{ marginTop: "2rem" }}>
        <h2>Get All</h2>
        <button onClick={fetchAllCharacters}>Fetch All</button>
        <button onClick={() => setShowAll(!showAll)}>{showAll ? "Hide" : "Show"}</button>
        {showAll && (
          <ul>
            {allCharacters.map((c) => (
              <li key={c.id} style={{ cursor: "pointer" }} onClick={() => setSelectedAllCharacter(c)}>
                {c.name}
              </li>
            ))}
          </ul>
        )}
        {selectedAllCharacter && renderCharacterDetails(selectedAllCharacter)}
      </div>

      <hr />

      <div style={{ marginTop: "2rem" }}>
        <h1>Stats</h1>
        <button onClick={fetchStats}>Get Stats</button>
        {stats && (
          <pre style={{ background: "#f0f0f0", padding: "1rem" }}>{JSON.stringify(stats, null, 2)}</pre>
        )}
      </div>

      <div style={{ marginTop: "2rem" }}>
        {selectedSearchCharacter && (
          <div style={{ marginBottom: "2rem" }}>
            {renderCharacterDetails(selectedSearchCharacter)}
          </div>
        )}

        
      </div>
    </div>
  );
}
