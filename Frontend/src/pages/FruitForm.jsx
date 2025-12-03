import React, { useState, useEffect } from "react";
import axios from "axios";

function FruitForm({ fetchFruits, editingFruit, setEditingFruit }) {
  const [name, setName] = useState("");
  const [pic, setPic] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    if (editingFruit) {
      setName(editingFruit.name);
      setPic(editingFruit.pic);
      setPrice(editingFruit.price);
    }
  }, [editingFruit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { name, pic, price };

    if (editingFruit) {
      axios.put(`http://localhost:4000/${editingFruit.id}`, payload)
        .then(res => {
          fetchFruits();
          setEditingFruit(null);
          setName(""); setPic(""); setPrice("");
        })
        .catch(err => console.error(err));
    } else {
      axios.post("http://localhost:4000/", payload)
        .then(res => {
          fetchFruits();
          setName(""); setPic(""); setPrice("");
        })
        .catch(err => console.error(err));
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
      <input placeholder="Image URL" value={pic} onChange={e => setPic(e.target.value)} required />
      <input placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} required />
      <button type="submit">{editingFruit ? "Update" : "Add"} Fruit</button>
      {editingFruit && <button type="button" onClick={() => {
        setEditingFruit(null);
        setName(""); setPic(""); setPrice("");
      }}>Cancel</button>}
    </form>
  );
}

export default FruitForm;
