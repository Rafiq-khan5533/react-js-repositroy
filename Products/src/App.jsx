import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Products from "./pages/Products";
import CategoryPage from "./Categories/Category";

function App() {
  return (
    <Products>
      <Navbar />
      <Routes>
        <Route path="/category/:name" element={<CategoryPage />} />
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      {/* <Products/> */}

    </Products>
  );
}

export default App;





// import { useState } from "react";

// function App() {
//   const [products, setProducts] = useState([
//     { id: 1, name: "Laptop", price: 800 },
//     { id: 2, name: "Phone", price: 400 }
//   ]);

//   const [editingId, setEditingId] = useState(null);
//   const [newName, setNewName] = useState("");

//   // when click edit
//   const handleEdit = (product) => {
//     setEditingId(product.id);
//     setNewName(product.price);
//   };

//   // save updated value
//   const handleSave = (id) => {
//     setProducts((prev) =>
//       prev.map((item) =>
//         item.id === id ? { ...item, name: newName } : item
//       )
//     );
//     setEditingId(null);
//   };

//   return (
//     <div>
//       <h1>Products</h1>

//       {products.map((product) => (
//         <div key={product.id} style={{ marginBottom: "10px" }}>
          
//           {editingId === product.id ? (
//             <>
//               <input
//                 value={newName}
//                 onChange={(e) => setNewName(e.target.value)}
//               />
//               <button onClick={() => handleSave(product.id)}>Save</button>
//             </>
//           ) : (
//             <>
//               <span>{product.name} - ${product.price}</span>
//               <button onClick={() => handleEdit(product)}>Edit</button>
//             </>
//           )}

//         </div>
//       ))}
//     </div>
//   );
// }

// export default App;