// import React from "react";
// import axios from "axios";

// function FruitList({ fruits, setEditingFruit, fetchFruits }) {
//   const handleDelete = (id) => {
//     axios.delete(`http://localhost:4000/${id}`)
//       .then(res => {
//         fetchFruits();
//       })
//       .catch(err => console.error(err));
//   };

//   return (
//     <table border="1" width="100%">
//       <thead>
//         <tr>
//           <th>ID</th><th>Name</th><th>Image</th><th>Price</th><th>Actions</th>
//         </tr>
//       </thead>
//       <tbody>
//         {fruits.map(f => (
//           <tr key={f.id}>
//             <td>{f.id}</td>
//             <td>{f.name}</td>
//             <td><img src={f.pic} alt={f.name} width="50" /></td>
//             <td>{f.price}</td>
//             <td>
//               <button onClick={() => setEditingFruit(f)}>Edit</button>
//               <button onClick={() => handleDelete(f.id)}>Delete</button>
//             </td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );
// }

// export default FruitList;










import React from "react";
import axios from "axios";

function FruitList({ fruits, setEditingFruit, fetchFruits }) {
  const handleDelete = (id) => {
    axios.delete(`http://localhost:4000/${id}`)
      .then(res => {
        fetchFruits();
      })
      .catch(err => console.error(err));
  };

  if (!fruits || fruits.length === 0) {
    return <p>No fruits found.</p>;
  }

  return (
    <table border="1" width="100%">
      <thead>
        <tr>
          <th>ID</th><th>Name</th><th>Image</th><th>Price</th><th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {fruits.map(f => (
          <tr key={f.id}>
            <td>{f.id}</td>
            <td>{f.name}</td>
            <td><img src={f.pic} alt={f.name} width="50" /></td>
            <td>{f.price}</td>
            <td>
              <button onClick={() => setEditingFruit(f)}>Edit</button>
              <button onClick={() => handleDelete(f.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default FruitList;
