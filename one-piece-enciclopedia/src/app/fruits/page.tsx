"use client";
import { useState } from "react";
import api from "../lib/api";

interface DevilFruit {
  id: string;
  name: string;
  japaneseName: string;
  romanizedName: string;
  officialEnglishName: string;
  meaning: string;
  debut: string;
  usageDebut: string;
  type: string;
  previousUser: string;
  currentUser: string;
  image: string;
  url: string;
}

export default function DevilFruitsPage() {
  const [name, setName] = useState("");
  const [searchFruit, setSearchFruit] = useState<DevilFruit | null>(null);
  const [randomFruit, setRandomFruit] = useState<DevilFruit | null>(null);
  const [fruits, setFruits] = useState<DevilFruit[]>([]);
  const [searchType, setSearchType] = useState("");
  const [searchUser, setSearchUser] = useState("");
  const [stats, setStats] = useState<any>(null);
  const [expanded, setExpanded] = useState(false);
  const [searchExpanded, setSearchExpanded] = useState(false);

  // 🔍 Busca por nome
  const fetchFruit = async () => {
    try {
      const response = await api.get(`/DevilFruit/name/${encodeURIComponent(name)}`);
      setSearchFruit(Array.isArray(response.data) ? response.data[0] : response.data);
    } catch (error) {
      console.error(error);
      setSearchFruit(null);
    }
  };

  // 📜 GetAll
  const fetchAll = async () => {
    try {
      const response = await api.get("/DevilFruit");
      setFruits(response.data);
      setExpanded(true);
    } catch (error) {
      console.error(error);
    }
  };

  // 🎲 Aleatório
  const fetchRandom = async () => {
    try {
      const response = await api.get("/DevilFruit/random");
      setRandomFruit(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  // 📊 Stats
  const fetchStats = async () => {
    try {
      const response = await api.get("/DevilFruit/stats");
      setStats(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  // 🔎 Search por filtros
  const fetchSearch = async () => {
    try {
      const response = await api.get(
        `/DevilFruit/search?type=${encodeURIComponent(searchType)}&user=${encodeURIComponent(searchUser)}`
      );
      setFruits(response.data);
      setSearchExpanded(true);
    } catch (error) {
      console.error(error);
    }
  };

  // renderização de card
  const renderFruit = (f: DevilFruit) => (
    <div key={f.id} style={{ border: "1px solid #ccc", padding: 10, margin: 10 }}>
      {f.image && (
        <img src={f.image.split("/revision")[0]} alt={f.name} width={150} />
      )}
      <h3>{f.officialEnglishName || f.name}</h3>
      <p><strong>Type:</strong> {f.type}</p>
      <p><strong>Meaning:</strong> {f.meaning}</p>
      <p><strong>Debut:</strong> {f.debut}</p>
      <p><strong>Usage Debut:</strong> {f.usageDebut}</p>
      <p><strong>Previous User:</strong> {f.previousUser}</p>
      <p><strong>Current User:</strong> {f.currentUser}</p>
      <p><a href={f.url} target="_blank" rel="noopener noreferrer">More Info</a></p>
    </div>
  );

  return (
    <div>
      <h1>Akuma no Mi (Canon)</h1>

      <div>
      <hr />

      <h2>Random Fruit</h2>
      <button onClick={fetchRandom}>Get Random</button>
      {randomFruit && (
        <div>{renderFruit(randomFruit)}</div>
      )}

      <hr />

      <h2>All Fruits</h2>
      <button onClick={fetchAll}>Get All</button>
      {expanded && (
        <div>
          <button onClick={() => setExpanded(false)}>Hide List</button>
          <div>{fruits.map(renderFruit)}</div>
        </div>
      )}


      <hr />
        <h2>Search by Name</h2>
        <input
          type="text"
          placeholder="Enter Devil Fruit name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={fetchFruit}>Search</button>
      </div>

      {searchFruit && (
        <div>{renderFruit(searchFruit)}</div>
      )}

      <hr />

      

      <h2>Stats</h2>
      <button onClick={fetchStats}>Get Stats</button>
      {stats && (
        <pre>{JSON.stringify(stats, null, 2)}</pre>
      )}

      <hr />

      <h2>Search by Filters</h2>
      <div>
        <input
          type="text"
          placeholder="Type"
          value={searchType}
          onChange={(e) => setSearchType(e.target.value)}
        />
        <input
          type="text"
          placeholder="User"
          value={searchUser}
          onChange={(e) => setSearchUser(e.target.value)}
        />
        <button onClick={fetchSearch}>Search</button>
      </div>

      {searchExpanded && (
        <div>
          <button onClick={() => setSearchExpanded(false)}>Hide Results</button>
          <div>{fruits.map(renderFruit)}</div>
        </div>
      )}
    </div>
  );
}
