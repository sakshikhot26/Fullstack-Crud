// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import FruitList from "./pages/FruitList";
// import FruitForm from "./pages/FruitForm";

// function App() {
//   const [fruits, setFruits] = useState([]);
//   const [search, setSearch] = useState("");
//   const [editingFruit, setEditingFruit] = useState(null);

//   const fetchFruits = () => {
//     axios.get("http://localhost:4000/")   
//       .then(res => {
//         setFruits(res.data);
//       })
//       .catch(err => console.error(err));
//   };

//   useEffect(() => {
//     fetchFruits();
//   }, []);

//   const filtered = fruits.filter(f => 
//     f.name.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="container">
//       <h1>Fruits Store</h1>
//       <input
//         type="text"
//         placeholder="Search by name..."
//         value={search}
//         onChange={e => setSearch(e.target.value)}
//       />
//       <FruitForm
//         fetchFruits={fetchFruits}
//         editingFruit={editingFruit}
//         setEditingFruit={setEditingFruit}
//       />
//       <FruitList
//         fruits={filtered}
//         setEditingFruit={setEditingFruit}
//         fetchFruits={fetchFruits}
//       />
//     </div>
//   );
// }

// export default App;










import React, { useState, useEffect } from "react";
import axios from "axios";
import FruitList from "./pages/FruitList";
import FruitForm from "./pages/FruitForm";
import './App.css';

function App() {
  const [fruits, setFruits] = useState(null);  
  const [search, setSearch] = useState("");
  const [editingFruit, setEditingFruit] = useState(null);

  const fetchFruits = () => {
    axios.get("http://localhost:4000/")
      .then(res => {
        console.log("Fetched fruits:", res.data); 
        setFruits(res.data);
      })
      .catch(err => {
        console.error("Error fetching fruits:", err);
      });
  };

  useEffect(() => {
    fetchFruits();
  }, []);


  const filtered = fruits
    ? fruits.filter(f => f.name.toLowerCase().includes(search.toLowerCase()))
    : [];

  if (fruits === null) {
    return <div>Loading...</div>;  
  }

  return (
    <div className="container">
      <h1>Fruits Store 🍉🍇</h1>
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <FruitForm
        fetchFruits={fetchFruits}
        editingFruit={editingFruit}
        setEditingFruit={setEditingFruit}
      />
      <FruitList
        fruits={filtered}
        setEditingFruit={setEditingFruit}
        fetchFruits={fetchFruits}
      />
    </div>
  );
}

export default App;









// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import "./App.css";  

// function App() {
//   const [fruits, setFruits] = useState(null);
//   const [search, setSearch] = useState("");
//   const [editingFruit, setEditingFruit] = useState(null);
//   const [name, setName] = useState("");
//   const [pic, setPic] = useState("");
//   const [price, setPrice] = useState("");

//   const fetchFruits = () => {
//     axios.get("http://localhost:4000/")
//       .then(res => {
//         console.log("Fetched fruits:", res.data);
//         setFruits(res.data);
//       })
//       .catch(err => {
//         console.error("Error fetching fruits:", err);
//       });
//   };

//   useEffect(() => {
//     fetchFruits();
//   }, []);

//   const filtered = fruits
//     ? fruits.filter(f => f.name.toLowerCase().includes(search.toLowerCase()))
//     : [];

//   const resetForm = () => {
//     setName("");
//     setPic("");
//     setPrice("");
//     setEditingFruit(null);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const payload = { name, pic, price };

//     if (editingFruit) {
    
//       axios.put(`http://localhost:4000/${editingFruit.id}`, payload)
//         .then(res => {
//           fetchFruits();
//           resetForm();
//         })
//         .catch(err => console.error(err));
//     } else {
     
//       axios.post("http://localhost:4000/", payload)
//         .then(res => {
//           fetchFruits();
//           resetForm();
//         })
//         .catch(err => console.error(err));
//     }
//   };

//   const handleEdit = (fruit) => {
//     setEditingFruit(fruit);
//     setName(fruit.name);
//     setPic(fruit.pic);
//     setPrice(fruit.price);
//   };

//   const handleDelete = (id) => {
//     axios.delete(`http://localhost:4000/${id}`)
//       .then(res => {
//         fetchFruits();
//       })
//       .catch(err => console.error(err));
//   };

//   if (fruits === null) {
//     return <div className="container"><h2>Loading...</h2></div>;
//   }

//   return (
//     <div className="container">
//       <h1>Fruits Store</h1>

//       {/* Search */}
//       <input
//         type="text"
//         placeholder="Search by name..."
//         value={search}
//         onChange={e => setSearch(e.target.value)}
//       />

//       {/* Fruit List */}
//       <table>
//         <thead>
//           <tr>
//             <th>ID</th><th>Name</th><th>Image</th><th>Price</th><th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {filtered.map(f => (
//             <tr key={f.id}>
//               <td>{f.id}</td>
//               <td>{f.name}</td>
//               <td><img src={f.pic} alt={f.name} width="50" /></td>
//               <td>{f.price}</td>
//               <td>
//                 <button className="edit-btn" onClick={() => handleEdit(f)}>Edit</button>
//                 <button className="delete-btn" onClick={() => handleDelete(f.id)}>Delete</button>
//               </td>
//             </tr>
//           ))}
//           {filtered.length === 0 && (
//             <tr>
//               <td colSpan="5">No fruits found</td>
//             </tr>
//           )}
//         </tbody>
//       </table>

//       <hr />

//       {/* Add / Edit Form */}
//       <h2>{editingFruit ? "Edit Fruit" : "Add Fruit"}</h2>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           placeholder="Name"
//           value={name}
//           onChange={e => setName(e.target.value)}
//           required
//         />
//         <input
//           type="text"
//           placeholder="Image URL"
//           value={pic}
//           onChange={e => setPic(e.target.value)}
//           required
//         />
//         <input
//           type="text"
//           placeholder="Price"
//           value={price}
//           onChange={e => setPrice(e.target.value)}
//           required
//         />
//         <button type="submit">{editingFruit ? "Update" : "Add"} Fruit</button>
//         {editingFruit && (
//           <button type="button" onClick={resetForm}>Cancel</button>
//         )}
//       </form>
//     </div>
//   );
// }

// export default App;
