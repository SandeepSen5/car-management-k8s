import { useEffect, useState } from "react";
import api from "../utils/axiosInstance";

export default function App() {
  const [cars, setCars] = useState([]);
  const [name, setName] = useState("");
  const [model, setModel] = useState("");

  const fetchCars = async () => {
    const res = await api.get("/cars");
    setCars(res.data);
  };

  const addCar = async () => {
    await api.post("/cars", { name, model });
    setName("");
    setModel("");
    fetchCars();
  };

  useEffect(() => {
    fetchCars();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Car Manager 🚗</h1>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Model" value={model} onChange={e => setModel(e.target.value)} />
      <button onClick={addCar}>Add</button>

      <ul>
        {cars.map(c => (
          <li key={c.id}>{c.name} - {c.model}</li>
        ))}
      </ul>
    </div>
  );
}
