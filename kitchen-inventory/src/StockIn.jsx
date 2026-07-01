import { useState, useEffect } from "react";
import "./StockIn.css";
import axios from "axios";

function StockIn() {

 const [stockEntries, setStockEntries] =
  useState([]);

const [inventoryItems, setInventoryItems] =
  useState([]);

const categories = [
  ...new Set(
    inventoryItems.map(
      (item) => item.category
    )
  )
];

const fetchStockIn = async () => {

  try {

    const response =
      await axios.get(
        "http://localhost:8080/stockin"
      );

    setStockEntries(
      response.data
    );

  } catch (error) {

    console.error(error);

  }

};

const fetchInventory = async () => {

  try {

    const response =
      await axios.get(
        "http://localhost:8080/inventory"
      );

    setInventoryItems(
      response.data
    );

  } catch (error) {

    console.error(error);

  }

};

useEffect(() => {

  fetchStockIn();  //this is not a real React error. It is an ESLint warning from the React plugin.

  fetchInventory();

}, []);

const [category, setCategory] =
  useState("");

const [itemName, setItemName] =
  useState("");

const [availableItems,
  setAvailableItems] =
  useState([]);

const [quantity,
  setQuantity] =
  useState("");

const [purchaseRate,
  setPurchaseRate] =
  useState("");

const [date,
  setDate] =
  useState("");

const [remarks,
  setRemarks] =
  useState("");

const [search,
  setSearch] =
  useState("");

const [showForm,
  setShowForm] =
  useState(false);

const [editIndex,
  setEditIndex] =
  useState(null);


  const handleCategoryChange = (
    selectedCategory
  ) => {

    setCategory(
      selectedCategory
    );

    const filtered =
      inventoryItems.filter(
        (item) =>
          item.category ===
          selectedCategory
      );

    setAvailableItems(
      filtered
    );

    setItemName("");
  };


const saveEntry = async () => {

  const entry = {
    category,
    itemName,
    quantity: Number(quantity),
    purchaseRate: Number(purchaseRate),
    remarks,
    date
  };

  try {

    if (editIndex !== null) {

      await axios.put(
        `http://localhost:8080/stockin/${editIndex}`,
        entry
      );

      setEditIndex(null);

    } else {

      await axios.post(
        "http://localhost:8080/stockin",
        entry
      );

    }

    await fetchStockIn();

    resetForm();

  } catch (error) {

    console.error(error);

    alert("Failed to save");

  }

};



  const resetForm = () => {

    setCategory("");

    setItemName("");

    setAvailableItems([]);

    setQuantity("");

    setPurchaseRate("");

    setDate("");

    setRemarks("");

    setShowForm(false);
  };



  const deleteEntry =
  async (id) => {
  try {
    await axios.delete(
      `http://localhost:8080/stockin/${id}`
    );
    await fetchStockIn();
  } catch (error) {
    console.error(error);
  }
  };


const editEntry = (
  index
) => {

  const entry =
    stockEntries[index];

  setCategory(
    entry.category
  );

  setItemName(
    entry.itemName
  );

  setQuantity(
    entry.quantity
  );

  setPurchaseRate(
    entry.purchaseRate
  );

  setDate(
    entry.date
  );

  setRemarks(
    entry.remarks
  );

  const filtered =
    inventoryItems.filter(
      (item) =>
        item.category ===
        entry.category
    );

  setAvailableItems(
    filtered
  );

  setEditIndex(
    entry.id
  );

  setShowForm(true);

};

 const filteredEntries =
  stockEntries.filter(
    (entry) =>
      (entry.itemName || "")
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
  );

const totalEntries =
  stockEntries.length;

  const totalQuantity =
  stockEntries.reduce(
      (
        sum,
        item
      ) =>
        sum +
        item.quantity,
      0
    );

  const totalValue =
    stockEntries.reduce(
      (
        sum,
        item
      ) =>
        sum +
        item.quantity *
          item.purchaseRate,
      0
    );
      return (
    <div className="stockin-container">

      <h1>
        Stock In Management
      </h1>

      <div className="top-bar">

        <button
          className="add-btn"
          onClick={() =>
            setShowForm(
              !showForm
            )
          }
        >
          + Stock In
        </button>

        <input
          type="text"
          placeholder="Search Item..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
        />

      </div>

      {showForm && (

        <div className="form-box">

          <select
            value={category}
            onChange={(e) =>
              handleCategoryChange(
                e.target.value
              )
            }
          >

            <option value="">
              Select Category
            </option>

            {categories.map(
              (cat) => (
                <option
                  key={cat}
                  value={cat}
                >
                  {cat}
                </option>
              )
            )}

          </select>

          <select
            value={itemName}
            onChange={(e) =>
              setItemName(
                e.target.value
              )
            }
          >

            <option value="">
              Select Item
            </option>

            {availableItems.map(
              (
                item,
                index
              ) => (

                <option
                  key={index}
                  value={
                    item.itemName
                  }
                >
                  {item.itemName}
                </option>

              )
            )}

          </select>

          <input
            type="number"
            placeholder="Quantity Received"
            value={quantity}
            onChange={(e) =>
              setQuantity(
                e.target.value
              )
            }
          />

          <input
            type="number"
            placeholder="Purchase Rate"
            value={purchaseRate}
            onChange={(e) =>
              setPurchaseRate(
                e.target.value
              )
            }
          />

          <input
            type="date"
            value={date}
            onChange={(e) =>
              setDate(
                e.target.value
              )
            }
          />

          <input
            type="text"
            placeholder="Remarks"
            value={remarks}
            onChange={(e) =>
              setRemarks(
                e.target.value
              )
            }
          />

          <button
            onClick={
              saveEntry
            }
          >
            {editIndex !==
            null
              ? "Update Entry"
              : "Save Entry"}
          </button>

        </div>

      )}

      <div className="summary-cards">

        <div className="summary-card">

          <h3>
            Total Entries
          </h3>

          <h2>
            {totalEntries}
          </h2>

        </div>

        <div className="summary-card">

          <h3>
            Total Quantity
          </h3>

          <h2>
            {totalQuantity}
          </h2>

        </div>

        <div className="summary-card">

          <h3>
            Total Purchase Value
          </h3>

          <h2>
            ₹{totalValue}
          </h2>

        </div>

      </div>
            <table>

        <thead>

          <tr>
            <th>Date</th>
            <th>Category</th>
            <th>Item Name</th>
            <th>Quantity</th>
            <th>Purchase Rate</th>
            <th>Total Value</th>
            <th>Remarks</th>
            <th>Actions</th>
          </tr>

        </thead>

        <tbody>

          {filteredEntries.map(
            (
              entry,
              index
            ) => (

              <tr key={index}>

                <td>
                  {entry.date}
                </td>

                <td>
                  {entry.category}
                </td>

                <td>
                  {entry.itemName}
                </td>

                <td>
                  {entry.quantity}
                </td>

                <td>
                  ₹
                  {entry.purchaseRate}
                </td>

                <td>
                  ₹
                  {entry.quantity *
                    entry.purchaseRate}
                </td>

                <td>
                  {entry.remarks}
                </td>

                <td>

                  <button
                    className="edit-btn"
                    onClick={() =>
                      editEntry(
                        index
                      )
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteEntry(
                        entry.id
                      )
                    }
                  >
                    Delete
                  </button>

                </td>

              </tr>

            )
          )}

        </tbody>

      </table>

    </div>
  );
}

export default StockIn;