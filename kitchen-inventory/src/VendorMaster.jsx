import { useState, useEffect } from "react";
import "./VendorMaster.css";
import axios from "axios";

function VendorMaster() {

  /* =========================
     STATES
  ========================= */

  const [vendors, setVendors] = useState([]);

  const [inventoryItems, setInventoryItems] = useState([]);

  const [showForm, setShowForm] = useState(false);

  const [search, setSearch] = useState("");

  const [filterCategory, setFilterCategory] = useState("All");

  const [editIndex, setEditIndex] = useState(null);

  const [vendorName, setVendorName] = useState("");

  const [category, setCategory] = useState("");

  const [contactPerson, setContactPerson] = useState("");

  const [phone, setPhone] = useState("");

  const [email, setEmail] = useState("");

  const [address, setAddress] = useState("");

  const [gstNo, setGstNo] = useState("");

  const [status, setStatus] = useState("Active");


  /* =========================
     CATEGORY LIST FROM INVENTORY
  ========================= */

  const categories = [

    ...new Set(

      inventoryItems.map(
        (item) => item.category
      )

    )

  ];


  /* =========================
     FETCH VENDORS
  ========================= */

  const fetchVendors = async () => {

    try {

      const response = await axios.get(
        "http://localhost:8080/vendors"
      );

      if (
        response.data &&
        Array.isArray(response.data)
      ) {

        setVendors(response.data);

      } else {

        setVendors([]);

      }

    } catch (error) {

      console.error(
        "Error fetching vendors:",
        error
      );

      setVendors([]);

    }

  };


  /* =========================
     FETCH INVENTORY
  ========================= */

  const fetchInventory = async () => {

    try {

      const response = await axios.get(
        "http://localhost:8080/inventory"
      );

      setInventoryItems(
        response.data
      );

    } catch (error) {

      console.error(
        "Error fetching inventory:",
        error
      );

    }

  };


  /* =========================
     LOAD DATA
  ========================= */

  useEffect(() => {

    fetchVendors();

    fetchInventory();

  }, []);


  /* =========================
     RESET FORM
  ========================= */

  const resetForm = () => {

    setVendorName("");

    setCategory("");

    setContactPerson("");

    setPhone("");

    setEmail("");

    setAddress("");

    setGstNo("");

    setStatus("Active");

    setEditIndex(null);

    setShowForm(false);

  };


  /* =========================
     SAVE / UPDATE
  ========================= */

  const saveVendor = async () => {

    if (
      !vendorName ||
      !contactPerson ||
      !phone
    ) {

      alert(
        "Please fill required fields"
      );

      return;

    }

    const vendor = {

      vendorName,

      category,

      contactPerson,

      phone,

      email,

      address,

      gstNo,

      status

    };

    try {

      if (editIndex !== null) {

        await axios.put(

          `http://localhost:8080/vendors/${vendors[editIndex].id}`,

          vendor

        );

      } else {

        await axios.post(

          "http://localhost:8080/vendors",

          vendor

        );

      }

      await fetchVendors();

      resetForm();

    } catch (error) {

      console.error(error);

      alert(
        "Failed to save vendor"
      );

    }

  };


  /* =========================
     EDIT
  ========================= */

  const editVendor = (index) => {

    const vendor = vendors[index];

    if (!vendor) return;

    setVendorName(
      vendor.vendorName || ""
    );

    setCategory(
      vendor.category || ""
    );

    setContactPerson(
      vendor.contactPerson || ""
    );

    setPhone(
      vendor.phone || ""
    );

    setEmail(
      vendor.email || ""
    );

    setAddress(
      vendor.address || ""
    );

    setGstNo(
      vendor.gstNo || ""
    );

    setStatus(
      vendor.status || "Active"
    );

    setEditIndex(index);

    setShowForm(true);

  };


  /* =========================
     DELETE
  ========================= */

  const deleteVendor = async (index) => {

    if (!vendors[index]) return;

    const confirmDelete =
      window.confirm(
        "Delete this vendor?"
      );

    if (!confirmDelete) return;

    try {

      await axios.delete(

        `http://localhost:8080/vendors/${vendors[index].id}`

      );

      await fetchVendors();

    } catch (error) {

      console.error(error);

      alert(
        "Failed to delete vendor"
      );

    }

  };


  /* =========================
     FILTER
  ========================= */

  const safeVendors =
    Array.isArray(vendors)
      ? vendors
      : [];

  const filteredVendors =
    safeVendors.filter(
      (vendor) => {

        if (!vendor) return false;

        const name =
          vendor.vendorName || "";

        const phone =
          vendor.phone || "";

        const cat =
          vendor.category || "";

        const matchSearch =

          name
            .toLowerCase()
            .includes(
              search.toLowerCase()
            ) ||

          phone.includes(search);

        const matchCategory =

          filterCategory === "All" ||

          cat === filterCategory;

        return (
          matchSearch &&
          matchCategory
        );

      }
    );

  const totalVendors =
    safeVendors.length;

  const activeVendors =
    safeVendors.filter(
      (v) =>
        v &&
        v.status === "Active"
    ).length;

  const inactiveVendors =
    safeVendors.filter(
      (v) =>
        v &&
        v.status === "Inactive"
    ).length;

  const categoryCount =

    [...new Set(

      safeVendors

        .map(
          (v) =>
            v &&
            v.category
        )

        .filter(Boolean)

    )].length;
      return (
    <div className="vendor-container">

      <h1>Vendor Management</h1>

      {/* TOP BAR */}
      <div className="top-bar">

        <button
          className="add-btn"
          onClick={() => setShowForm(!showForm)}
        >
          + Add Vendor
        </button>

        <select
          value={filterCategory}
          onChange={(e) =>
            setFilterCategory(e.target.value)
          }
        >
          <option value="All">
            All Categories
          </option>

          {categories.map((cat) => (

            <option
              key={cat}
              value={cat}
            >
              {cat}
            </option>

          ))}

        </select>

        <input
          type="text"
          placeholder="Search Vendor..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>


      {/* SUMMARY CARDS */}

      <div className="summary-cards">

        <div className="summary-card">
          <h3>Total Vendors</h3>
          <h2>{totalVendors}</h2>
        </div>

        <div className="summary-card">
          <h3>Active Vendors</h3>
          <h2>{activeVendors}</h2>
        </div>

        <div className="summary-card">
          <h3>Inactive Vendors</h3>
          <h2>{inactiveVendors}</h2>
        </div>

        <div className="summary-card">
          <h3>Categories</h3>
          <h2>{categoryCount}</h2>
        </div>

      </div>


      {/* VENDOR FORM */}

      {showForm && (

        <div className="vendor-form">

          <input
            type="text"
            placeholder="Vendor Name"
            value={vendorName}
            onChange={(e) =>
              setVendorName(e.target.value)
            }
          />

          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value)
            }
          >

            <option value="">
              Select Category
            </option>

            {categories.map((cat) => (

              <option
                key={cat}
                value={cat}
              >
                {cat}
              </option>

            ))}

          </select>

          <input
            type="text"
            placeholder="Contact Person"
            value={contactPerson}
            onChange={(e) =>
              setContactPerson(e.target.value)
            }
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value)
            }
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <textarea
            placeholder="Address"
            value={address}
            onChange={(e) =>
              setAddress(e.target.value)
            }
          />

          <input
            type="text"
            placeholder="GST Number"
            value={gstNo}
            onChange={(e) =>
              setGstNo(e.target.value)
            }
          />

          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
          >

            <option value="Active">
              Active
            </option>

            <option value="Inactive">
              Inactive
            </option>

          </select>

          <button
            className="save-btn"
            onClick={saveVendor}
          >

            {editIndex !== null
              ? "Update Vendor"
              : "Save Vendor"}

          </button>

        </div>

      )}


      {/* TABLE */}

      <table>

        <thead>

          <tr>

            <th>Vendor Name</th>

            <th>Category</th>

            <th>Contact Person</th>

            <th>Phone</th>

            <th>Status</th>

            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {filteredVendors.map((vendor, index) => (

            <tr key={vendor.id}>

              <td>{vendor.vendorName}</td>

              <td>{vendor.category}</td>

              <td>{vendor.contactPerson}</td>

              <td>{vendor.phone}</td>

              <td>{vendor.status}</td>

              <td>

                <button
                  className="edit-btn"
                  onClick={() =>
                    editVendor(index)
                  }
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteVendor(index)
                  }
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );

}

export default VendorMaster;