import { useState, useEffect } from "react";
import "./Inventory.css";
import axios from "axios";

function Inventory() {
  const [items, setItems] = useState([]);
  const categories = [
  ...new Set(items.map(item => item.category))
];

  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");

  const [itemName, setItemName] = useState("");

  const [category, setCategory] = useState("Grocery");
  const [newCategory, setNewCategory] = useState("");
  const [showCategoryInput, setShowCategoryInput] = useState(false);

  const [unit, setUnit] = useState("Kg");
  const [stock, setStock] = useState("");
  const [minStock, setMinStock] = useState("");
  const [price, setPrice] = useState("");

  const [editIndex, setEditIndex] = useState(null);

  /* =========================
     FETCH LIVE DATA
  ========================= */
  const fetchItems = async () => {
    try {
      const response = await axios.get("http://localhost:8080/inventory");
      setItems(response.data);
    } catch (error) {
      console.error("Error fetching items:", error);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  /* =========================
     ADD OR UPDATE ITEM
  ========================= */
  const addOrUpdateItem = async () => {
    if (!itemName || !category || !unit || !stock || !minStock || !price) {
      alert("Please fill all fields");
      return;
    }

    const item = {
      itemName,
      category,
      unit,
      currentStock: Number(stock),
      minimumStock: Number(minStock),
      unitPrice: Number(price),
    };

    try {
      if (editIndex !== null) {
        await axios.put(`http://localhost:8080/inventory/${items[editIndex].id}`, item);
        setEditIndex(null);
      } else {
        await axios.post("http://localhost:8080/inventory", item);
      }
      await fetchItems();
      resetForm();
    } catch (error) {
      console.error(error);
      alert("Failed to save item");
    }
  };

  const resetForm = () => {
    setItemName("");
    setCategory("");
    setUnit("Kg");
    setStock("");
    setMinStock("");
    setPrice("");
    setEditIndex(null);
    setShowForm(false);
  };

  /* =========================
     DELETE & EDIT ACTION HANDLERS
  ========================= */
  const deleteItem = async (index) => {
    try {
      await axios.delete(`http://localhost:8080/inventory/${items[index].id}`);
      await fetchItems();
    } catch (error) {
      console.error(error);
    }
  };

 const addCategory = () => {
    if (newCategory.trim() !== "") {
        setCategory(newCategory);
        setNewCategory("");
        setShowCategoryInput(false);
    }
};

  const editItem = (index) => {
    const item = items[index];
    setItemName(item.itemName);
    setCategory(item.category);
    setUnit(item.unit);
    setStock(item.currentStock);
    setMinStock(item.minimumStock);
    setPrice(item.unitPrice);
    setEditIndex(index);
    setShowForm(true);
  };

    /* =========================
     FILTERS & CALCULATIONS
  ========================= */
  const filteredItems = items.filter((item) => {
    const matchSearch = (item.itemName || "").toLowerCase().includes(search.toLowerCase());
    const matchCategory = filterCategory === "All" || item.category === filterCategory;
    return matchSearch && matchCategory;
  });

  const totalItems = items.length;
  const lowStockItems = items.filter((item) => item.currentStock <= item.minimumStock).length;
  const inventoryValue = items.reduce((sum, item) => sum + (item.currentStock || 0) * (item.unitPrice || 0), 0);

  return (
    <div className="inventory-container">
      <h1>Inventory Management</h1>

      {/* TOP BAR Controls */}
      <div className="top-bar">
        <button className="add-btn" onClick={() => setShowForm(!showForm)}>
          + Add Item
        </button>

        <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
          <option value="All">All Categories</option>
          {categories.map((cat, index) => (
            <option key={index} value={cat}>{cat}</option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Search Item..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* ITEM FORM BOX */}
      {showForm && (
        <div className="form-box">
          <input type="text" placeholder="Item Name" value={itemName} onChange={(e) => setItemName(e.target.value)} />
          
          <div className="category-wrapper">
<select
    value={category}
    onChange={(e)=>setCategory(e.target.value)}
>
    <option value="">
        Select Category
    </option>

    {categories.map(cat=>(
        <option key={cat} value={cat}>
            {cat}
        </option>
    ))}
</select>
            <button type="button" className="small-btn" onClick={() => setShowCategoryInput(!showCategoryInput)}>
              + Category
            </button>
          </div>

          {showCategoryInput && (
            <div className="new-category-box">
              <input type="text" placeholder="New Category" value={newCategory} onChange={(e) => setNewCategory(e.target.value)} />
              <button type="button" className="small-btn" onClick={addCategory}>Add</button>
            </div>
          )}

          <select value={unit} onChange={(e) => setUnit(e.target.value)}>
            <option>Kg</option>
            <option>Litre</option>
            <option>Nos</option>
            <option>Packet</option>
            <option>Box</option>
          </select>

          <input type="number" placeholder="Current Stock" value={stock} onChange={(e) => setStock(e.target.value)} />
          <input type="number" placeholder="Minimum Stock" value={minStock} onChange={(e) => setMinStock(e.target.value)} />
          <input type="number" placeholder="Unit Price" value={price} onChange={(e) => setPrice(e.target.value)} />

          <button onClick={addOrUpdateItem}>
            {editIndex !== null ? "Update Item" : "Save Item"}
          </button>
        </div>
      )}

      {/* METRIC CARD DASHBOARD */}
      <div className="summary-cards">
        <div className="summary-card">
          <h3>Total Items</h3>
          <h2>{totalItems}</h2>
        </div>
        <div className="summary-card">
          <h3>Low Stock</h3>
          <h2>{lowStockItems}</h2>
        </div>
        <div className="summary-card">
          <h3>Categories</h3>
          <h2>{categories.length}</h2>
        </div>
        <div className="summary-card">
          <h3>Inventory Value</h3>
          <h2>₹{inventoryValue}</h2>
        </div>
      </div>

      {/* DATA GRID TABLE */}
      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th>Category</th>
            <th>Unit</th>
            <th>Stock</th>
            <th>Min Stock</th>
            <th>Price</th>
            <th>Value</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredItems.map((item, index) => (
            <tr key={index}>
              <td>{item.itemName}</td>
              <td>{item.category}</td>
              <td>{item.unit}</td>
              <td>{item.currentStock}</td>
              <td>{item.minimumStock}</td>
              <td>₹{item.unitPrice}</td>
              <td>₹{(item.currentStock || 0) * (item.unitPrice || 0)}</td>
              <td>{item.currentStock <= item.minimumStock ? "🔴 Low" : "🟢 Normal"}</td>
              <td>
                <button className="edit-btn" onClick={() => editItem(index)}>Edit</button>
                <button className="delete-btn" onClick={() => deleteItem(index)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Inventory;
