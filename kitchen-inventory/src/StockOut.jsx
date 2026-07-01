import { useState, useEffect } from "react";
import "./StockOut.css";
import axios from "axios";

function StockOut() {

const [inventoryItems, setInventoryItems] =
useState([]);

const [entries, setEntries] =
useState([]);


const [category, setCategory] =
useState("");

const [itemName, setItemName] =
useState("");

const [quantity, setQuantity] =
useState("");

const [unitPrice, setUnitPrice] =
useState("");

const [department, setDepartment] =
useState("");

const [date, setDate] =
useState("");

const [remarks, setRemarks] =
useState("");

const [currentStock,
setCurrentStock] =
useState(0);

const [search, setSearch] =
useState("");

const [showForm,
setShowForm] =
useState(false);

const [editIndex,
setEditIndex] =
useState(null);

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

const fetchStockOut = async () => {
  try {
    const response =
      await axios.get(
        "http://localhost:8080/stockout"
      );
    setEntries(
      response.data
    );
  } catch (error) {
    console.error(error);
  }
};

const [availableItems,
setAvailableItems] =
useState([]);

useEffect(() => {
  const loadData = async () => {
    await fetchInventory();
    await fetchStockOut();
  };
  loadData();
}, []);


const categories = [


...new Set(

  inventoryItems.map(
    (item) =>
      item.category
  )

)


];

const handleCategoryChange =
(selectedCategory) => {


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
  setCurrentStock(0);
};


const handleItemChange = (
  selectedItem
) => {

  setItemName(
    selectedItem
  );

  const item =
    inventoryItems.find(
      (i) =>
        i.itemName ===
        selectedItem
    );

  if (item) {

    setCurrentStock(
      item.currentStock
    );

    setUnitPrice(
      item.unitPrice
    );

  }

};


const saveEntry = async () => {

  if (
    !category ||
    !itemName ||
    !quantity ||
    !unitPrice ||
    !date
  ) {

    alert(
      "Please fill all required fields"
    );

    return;
  }

  if (
    Number(quantity) >
    Number(currentStock)
  ) {

    alert(
      "Stock Out quantity cannot be greater than current stock"
    );

    return;
  }

 const entry = {

  category,

  itemName,

  quantity:
    Number(quantity),

  unitPrice:
    Number(unitPrice),

  department,

  date,

  remarks

};

  try {

    await axios.post(
      "http://localhost:8080/stockout",
      entry
    );

    await fetchStockOut();

    await fetchInventory();

    resetForm();

  } catch (error) {

    console.error(error);

    alert(
      "Failed to save"
    );

  }

};

const resetForm = () => {

setCategory("");

setItemName("");

setQuantity("");

setUnitPrice("");

setDepartment("");

setDate("");

setRemarks("");

setCurrentStock(0);

setAvailableItems([]);

setShowForm(false);

};

const deleteEntry = async (
  id
) => {

  try {

    await axios.delete(
      `http://localhost:8080/stockout/${id}`
    );

    await fetchStockOut();

  } catch (error) {

    console.error(error);

  }

};

const editEntry = (
index
) => {


const entry =
  entries[index];

setCategory(
  entry.category
);

setItemName(
  entry.itemName
);

setQuantity(
  entry.quantity
);

setUnitPrice(
  entry.unitPrice
);

setDepartment(
  entry.department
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

const selectedItem =
  inventoryItems.find(
    (item) =>
      item.itemName ===
      entry.itemName
  );

if (
  selectedItem
) {

  setCurrentStock(
    selectedItem.currentStock
  );
}

setEditIndex(
  index
);

setShowForm(true);


};

const filteredEntries =
entries.filter(
(entry) =>
entry.itemName
.toLowerCase()
.includes(
search.toLowerCase()
)
);

const totalEntries =
entries.length;

const totalQuantity =
entries.reduce(
(
sum,
item
) =>
sum +
item.quantity,
0
);

const totalValue =
entries.reduce(
(
sum,
item
) =>
sum +
(
item.quantity *
item.unitPrice
),
0
);

return ( <div className="stockout-container">

  <h1>
    Stock Out Management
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
      + Stock Out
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
          handleItemChange(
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
        value={
          currentStock
        }
        readOnly
        placeholder="Current Stock"
      />

      <input
        type="number"
        placeholder="Quantity Used"
        value={quantity}
        onChange={(e) =>
          setQuantity(
            e.target.value
          )
        }
      />

      <input
        type="number"
        placeholder="Unit Price"
        value={unitPrice}
        onChange={(e) =>
          setUnitPrice(
            e.target.value
          )
        }
      />

      <input
        type="text"
        placeholder="Department / Section"
        value={department}
        onChange={(e) =>
          setDepartment(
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
        Total Consumption Value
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
        <th>Item</th>
        <th>Current Qty Used</th>
        <th>Department</th>
        <th>Unit Price</th>
        <th>Consumption Value</th>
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
              {entry.department}
            </td>

            <td>
              ₹{entry.unitPrice}
            </td>

           <td>
  ₹{
    entry.quantity *
    entry.unitPrice
  }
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

export default StockOut;


