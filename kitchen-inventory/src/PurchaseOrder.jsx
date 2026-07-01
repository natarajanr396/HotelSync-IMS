import { useState, useEffect } from "react";
import "./PurchaseOrder.css";

const API_BASE_URL = "http://localhost:8080/purchaseorders";
const API_INVENTORY_URL = "http://localhost:8080/inventory";

function PurchaseOrder() {
  /* =========================
     STATES FOR LIVE DATA
  ========================= */
  const [allInventoryItems, setAllInventoryItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [vendors, setVendors] = useState([]);

  const [showForm, setShowForm] = useState(false);
  const [category, setCategory] = useState("");
  const [items, setItems] = useState([]);
  const [purchaseOrders, setPurchaseOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedPO, setSelectedPO] = useState(null);

   /* =========================
     FETCH LIVE DATA FROM BACKEND
  ========================= */
  const fetchInventoryAndCategories = async () => {
    try {
      const response = await fetch(API_INVENTORY_URL);
      if (response.ok) {
        const data = await response.json();
        setAllInventoryItems(data);
        
        const uniqueCats = [...new Set(data.map((item) => item.category))];
        setCategories(uniqueCats);
      }
    } catch (error) {
      console.error("Error fetching live inventory for PO:", error);
    }
  };

  const fetchPurchaseOrders = async () => {
    try {
      const response = await fetch(API_BASE_URL);
      if (response.ok) {
        const data = await response.json();
        if (data && Array.isArray(data)) {
          const reversedData = [...data].reverse();
          setPurchaseOrders(reversedData);

          if (selectedPO) {
            const updatedSelected = reversedData.find((po) => po.id === selectedPO.id);
            if (updatedSelected) {
              setSelectedPO(updatedSelected);
            }
          }
        }
      }
    } catch (error) {
      console.error("Error fetching purchase orders:", error);
    }
  };

  const fetchLiveVendors = async () => {
    try {
      const response = await fetch("http://localhost:8080/vendors");
      if (response.ok) {
        const data = await response.json();
        const activeVendors = data.filter(v => v.status === "Active");
        setVendors(activeVendors);
      }
    } catch (error) {
      console.error("Error fetching live vendors for PO:", error);
    }
  };

  useEffect(() => {
    fetchInventoryAndCategories();
    fetchPurchaseOrders();
    fetchLiveVendors(); 
  }, []);


  /* =========================
     CATEGORY CHANGE (LIVE FETCH)
  ========================= */
  const handleCategoryChange = (selectedCategory) => {
    setCategory(selectedCategory);

    const filteredItems = allInventoryItems
      .filter((item) => item.category === selectedCategory)
      .map((item) => ({
        inventoryId: item.id,
        itemName: item.itemName,
        currentStock: item.currentStock || 0.0,
        unit: item.unit,
        minimumStock: item.minimumStock,
        unitPrice: item.unitPrice,
        requirement: "",
        approvedQty: ""
      }));

    setItems(filteredItems);
  };

  /* =========================
     UPDATE STOCK IN FORM STATE
  ========================= */
  const updateStock = (index, value) => {
    const updated = [...items];
    updated[index].currentStock = value !== "" ? parseFloat(value) : "";
    setItems(updated);
  };

  /* =========================
     UPDATE REQUIREMENT
  ========================= */
  const updateRequirement = (index, value) => {
    const updated = [...items];
    updated[index].requirement = value !== "" ? parseFloat(value) : "";
    setItems(updated);
  };

  /* =========================
     CREATE PO & SYNC STOCK TO INVENTORY DB
  ========================= */
  const createPurchaseOrder = async () => {
    if (!category) {
      alert("Please Select Category");
      return;
    }

    const hasRequirement = items.some(
      (item) => item.requirement !== "" && item.requirement > 0
    );

    const processedItems = items.map(item => ({
      itemName: item.itemName,
      currentStock: item.currentStock ? parseFloat(item.currentStock) : 0.0,
      requirement: item.requirement ? parseFloat(item.requirement) : null,
      approvedQty: item.approvedQty ? parseFloat(item.approvedQty) : null
    }));

    const newPO = {
      poNumber: "PO" + Date.now().toString().slice(-5),
      category,
      status: hasRequirement ? "Waiting Approval" : "Waiting Requirement",
      vendor: "",
      approvedBy: "",
      remarks: "",
      items: processedItems
    };

    try {

      const response = await fetch(API_BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newPO),
      });

      if (response.ok) {

        for (const item of items) {
          const originalInventoryItem = allInventoryItems.find(
            (inv) => inv.id === item.inventoryId
          );
          
          if (originalInventoryItem) {
            const updatedInventoryPayload = {
              ...originalInventoryItem,
              currentStock: parseFloat(item.currentStock) || 0.0
            };

            await fetch(`${API_INVENTORY_URL}/${item.inventoryId}`, {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(updatedInventoryPayload),
            });
          }
        }

        setShowForm(false);
        setCategory("");
        setItems([]);
        
        await fetchInventoryAndCategories();
        await fetchPurchaseOrders();
        alert("Purchase Order created and Inventory Stock synchronized successfully!");
      } else {
        alert("Failed to save Purchase Order to backend database.");
      }
    } catch (error) {
      console.error("Error creating purchase order and updating inventory:", error);
    }
  };

  /* =========================
     BUILD CLEAN PAYLOAD FOR PUT
  ========================= */
  const buildPOUpdatePayload = (po) => ({
    id: po.id,
    poNumber: po.poNumber,
    category: po.category,
    status: po.status,
    vendor: po.vendor || "",
    approvedBy: po.approvedBy || "",
    remarks: po.remarks || "",
    createdDate: po.createdDate,
    items: (po.items || []).map((item) => ({
      id: item.id ?? null,
      itemName: item.itemName,
      currentStock: item.currentStock != null ? parseFloat(item.currentStock) : 0,
      requirement: item.requirement != null && item.requirement !== ""
        ? parseFloat(item.requirement)
        : null,
      approvedQty: item.approvedQty != null && item.approvedQty !== ""
        ? parseFloat(item.approvedQty)
        : null,
    })),
  });

    /* =========================
     SAVE & PUT OPERATION WRAPPER
  ========================= */
  const updatePOInBackend = async (updatedPO, successMessage) => {
    try {
      const payload = buildPOUpdatePayload(updatedPO);

      const response = await fetch(
        `${API_BASE_URL}/${updatedPO.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      if (response.ok) {
        const savedPO = await response.json();
        await fetchPurchaseOrders();
        if (selectedPO && selectedPO.id === savedPO.id) {
          setSelectedPO(savedPO);
        }
        if (successMessage) {
          alert(successMessage);
        }
        return savedPO;
      }

      alert("Failed to update Purchase Order");
      return null;
    } catch (error) {
      console.error("Error updating purchase order:", error);
      alert("Failed to update Purchase Order");
      return null;
    }
  };

  const saveRequirement = (poId, index, value) => {
    const targetPO = purchaseOrders.find(po => po.id === poId);
    if (!targetPO) return;

    const updatedItems = [...(targetPO.items || [])];
    if(updatedItems[index]) {
      updatedItems[index] = {
        ...updatedItems[index],
        requirement: value !== "" ? parseFloat(value) : null
      };
    }

    const updatedPO = { ...targetPO, items: updatedItems };
    updatePOInBackend(updatedPO);
  };

  const saveApprovedQty = (poId, index, value) => {
    const targetPO = purchaseOrders.find(po => po.id === poId);
    if (!targetPO) return;

    const updatedItems = [...(targetPO.items || [])];
    if(updatedItems[index]) {
      updatedItems[index] = {
        ...updatedItems[index],
        approvedQty: value !== "" ? parseFloat(value) : null
      };
    }

    const updatedPO = { ...targetPO, items: updatedItems };
    updatePOInBackend(updatedPO);
  };

  const submitRequirement = (poId) => {
    const targetPO = purchaseOrders.find(po => po.id === poId);
    if (!targetPO) return;

    const validRequirements = (targetPO.items || []).filter(
      (item) => item.requirement !== null && item.requirement !== "" && item.requirement > 0
    );

    if (validRequirements.length === 0) {
      alert("Please enter at least one requirement");
      return;
    }

    const updatedPO = { ...targetPO, status: "Waiting Approval" };
    updatePOInBackend(updatedPO, "Purchase Order submitted for approval.");
  };

  /* =========================
     APPROVE PURCHASE ORDER (DYNAMIC LOGGED-IN USER)
  ========================= */
 
const approvePO = (poId) => {
  const targetPO = purchaseOrders.find((po) => po.id === poId);
  if (!targetPO) return;

const storedUser = localStorage.getItem("loggedInUser");

const loggedInUser = storedUser
  ? JSON.parse(storedUser).username
  : "Admin";

  const updatedItems = (targetPO.items || []).map((item) => ({
    ...item,
    approvedQty:
      item.approvedQty !== null && item.approvedQty !== undefined
        ? item.approvedQty
        : item.requirement
  }));

  const updatedPO = {
    ...targetPO,
    status: "Approved",
    approvedBy: loggedInUser,
    items: updatedItems
  };

  updatePOInBackend(
    updatedPO,
    "Purchase Order approved successfully!"
  );
};


  const rejectPO = (poId) => {
    const targetPO = purchaseOrders.find(po => po.id === poId);
    if (!targetPO) return;

    const updatedPO = { ...targetPO, status: "Rejected" };
    updatePOInBackend(updatedPO, "Purchase Order rejected.");
  };

  const cancelPO = (poId) => {
    const targetPO = purchaseOrders.find(po => po.id === poId);
    if (!targetPO) return;

    const updatedPO = { ...targetPO, status: "Cancelled" };
    updatePOInBackend(updatedPO, "Purchase Order cancelled.");
  };

  const sendToVendor = (poId) => {
    const targetPO = purchaseOrders.find(po => po.id === poId);
    if (!targetPO || !targetPO.vendor) {
      alert("Please Select Vendor");
      return;
    }

    const updatedPO = { ...targetPO, status: "Ordered" };
    updatePOInBackend(updatedPO);
  };

  const sendPOWhatsApp = (poId) => {
    const po = purchaseOrders.find((p) => p.id === poId);
    if (!po || !po.vendor) {
      alert("Please Select Vendor");
      return;
    }

    const vendor = vendors.find((v) => v.vendorName === po.vendor);
    if (!vendor) {
      alert("Vendor Not Found");
      return;
    }

    let message = `Purchase Order\n\nPO Number: ${po.poNumber}\nCategory: ${po.category}\nRequired Items:\n\n`;
    const activeItems = (po.items || []).filter(item => item.requirement > 0);

    activeItems.forEach((item, index) => {
      message += `${index + 1}. ${item.itemName}\nQty: ${item.approvedQty || item.requirement}\n\n`;
    });

    message += "\nPlease confirm availability.";
    const url = `https://wa.me/${vendor.phone}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
    sendToVendor(poId);
  };

  const assignVendor = (poId, selectedVendor) => {
    const targetPO = purchaseOrders.find(po => po.id === poId);
    if (!targetPO) return;

    const updatedPO = { ...targetPO, vendor: selectedVendor };
    updatePOInBackend(updatedPO);
  };

  const markReceived = (poId) => {
    const targetPO = purchaseOrders.find(po => po.id === poId);
    if (!targetPO) return;

    const updatedPO = { ...targetPO, status: "Received" };
    updatePOInBackend(updatedPO);
  };

  const deletePO = async (poId) => {
    const po = purchaseOrders.find((p) => p.id === poId);
    if (po?.status !== "Waiting Requirement" && po?.status !== "Waiting Approval") {
      alert("Approved / Ordered / Received Purchase Orders cannot be deleted.");
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/${poId}`, { method: "DELETE" });
      if (response.ok) {
        if (selectedPO && selectedPO.id === poId) {
          setSelectedPO(null);
        }
          await fetchPurchaseOrders();
      }
    } catch (error) {
      console.error("Error deleting purchase order:", error);
    }
  };

  const safeOrders = Array.isArray(purchaseOrders) ? purchaseOrders : [];

  const filteredOrders = safeOrders.filter((po) =>
    po && po.category ? po.category.toLowerCase().includes(search.toLowerCase()) : false
  );

  const waitingRequirement = safeOrders.filter((po) => po && po.status === "Waiting Requirement").length;
  const waitingApproval = safeOrders.filter((po) => po && po.status === "Waiting Approval").length;
  const approved = safeOrders.filter((po) => po && po.status === "Approved").length;
  const ordered = safeOrders.filter((po) => po && po.status === "Ordered").length;
  const received = safeOrders.filter((po) => po && po.status === "Received").length;

    return (
    <div className="purchase-container">
      <h1>Purchase Order Management</h1>

      <div className="top-bar">
        <button className="add-btn" onClick={() => setShowForm(!showForm)}>
          + Add Purchase Order
        </button>
        <input
          type="text"
          placeholder="Search Category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="summary-cards">
        <div className="summary-card">
          <h3>Waiting Requirement</h3>
          <h2>{waitingRequirement}</h2>
        </div>
        <div className="summary-card">
          <h3>Waiting Approval</h3>
          <h2>{waitingApproval}</h2>
        </div>
        <div className="summary-card">
          <h3>Approved</h3>
          <h2>{approved}</h2>
        </div>
        <div className="summary-card">
          <h3>Ordered</h3>
          <h2>{ordered}</h2>
        </div>
        <div className="summary-card">
          <h3>Received</h3>
          <h2>{received}</h2>
        </div>
      </div>

      {showForm && (
        <div className="purchase-form">
          <select value={category} onChange={(e) => handleCategoryChange(e.target.value)}>
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          {items.length > 0 && (
            <table>
              <thead>
                <tr>
                  <th>Item Name</th>
                  <th>Current Stock</th>
                  <th>Requirement</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, index) => (
                  <tr key={index}>
                    <td>{item.itemName}</td>
                    <td>
                      <input
                        type="number"
                        value={item.currentStock}
                        onChange={(e) => updateStock(index, e.target.value)}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        placeholder="Optional"
                        value={item.requirement}
                        onChange={(e) => updateRequirement(index, e.target.value)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          <button className="post-btn" onClick={createPurchaseOrder}>
            Post Purchase Order
          </button>
        </div>
      )}

            <table>
        <thead>
          <tr>
            <th>PO Number</th>
            <th>Category</th>
            <th>Status</th>
            <th>Created Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredOrders.map((po) => (
            <tr key={po.id || po.poNumber}>
              <td>{po.poNumber}</td>
              <td>{po.category}</td>
              <td>{po.status}</td>
              <td>{po.createdDate}</td>
              <td>
                <button onClick={() => setSelectedPO(po)}>More Details</button>
                {po.status === "Waiting Approval" && (
                  <>
                    <button onClick={() => approvePO(po.id)}>Approve</button>
                    <button onClick={() => rejectPO(po.id)}>Reject</button>
                  </>
                )}
                {po.status !== "Received" && po.status !== "Cancelled" && (
                  <button onClick={() => cancelPO(po.id)}>Cancel</button>
                )}
                {(po.status === "Waiting Requirement" || po.status === "Waiting Approval") && (
                  <button onClick={() => deletePO(po.id)}>Delete</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

            {selectedPO && (
        <div className="purchase-form details-box">
          <h2>Purchase Order : {selectedPO.poNumber}</h2>
          <p><strong>Category :</strong> {selectedPO.category}</p>
          <p><strong>Status :</strong> {selectedPO.status}</p>
          <p><strong>Created Date :</strong> {selectedPO.createdDate}</p>

          {selectedPO.status === "Waiting Requirement" && (
            <>
              <h3>Fill Requirements</h3>
              <table>
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Current Stock</th>
                    <th>Requirement</th>
                  </tr>
                </thead>
                <tbody>
                  {(selectedPO.items || []).map((item, index) => (
                    <tr key={index}>
                      <td>{item.itemName}</td>
                      <td>
                        <input type="number" value={item.currentStock || 0} disabled />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={item.requirement || ""}
                          onChange={(e) => saveRequirement(selectedPO.id, index, e.target.value)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <button className="post-btn" onClick={() => submitRequirement(selectedPO.id)}>
                Submit For Approval
              </button>
            </>
          )}

          {selectedPO.status === "Waiting Approval" && (
            <>
              <h3>Approval Items</h3>
              <table>
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Current Stock</th>
                    <th>Requirement</th>
                    <th>Approved Qty</th>
                  </tr>
                </thead>
                <tbody>
                  {(selectedPO.items || []).map((item, index) => (
                    <tr key={index}>
                      <td>{item.itemName}</td>
                      <td>
                        <input type="number" value={item.currentStock || 0} disabled />
                      </td>
                      <td>{item.requirement}</td>
                      <td>
                        <input
                          type="number"
                          value={item.approvedQty || ""}
                          onChange={(e) => saveApprovedQty(selectedPO.id, index, e.target.value)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          {selectedPO.status === "Approved" && (
            <>
              <h3>Approved Purchase Order</h3>
              <table>
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Requirement</th>
                    <th>Approved Qty</th>
                  </tr>
                </thead>
                <tbody>
                  {(selectedPO.items || []).map((item, index) => (
                    <tr key={index}>
                      <td>{item.itemName}</td>
                      <td>{item.requirement}</td>
                      <td>{item.approvedQty}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <h3>Vendor Assignment</h3>
              <select
                value={selectedPO.vendor || ""}
                onChange={(e) => assignVendor(selectedPO.id, e.target.value)}
              >
                <option value="">Select Vendor</option>
                {vendors.map((vendor, index) => (
                  <option key={index} value={vendor.vendorName}>{vendor.vendorName}</option>
                ))}
              </select>

              <p><strong>Approved By :</strong> {selectedPO.approvedBy}</p>
              <button className="post-btn" onClick={() => sendPOWhatsApp(selectedPO.id)}>
                📱 Send To Vendor
              </button>
            </>
          )}

          {selectedPO.status === "Ordered" && (
            <>
              <h3>Order Sent To Vendor</h3>
              <p><strong>Vendor :</strong> {selectedPO.vendor}</p>
              <button className="post-btn" onClick={() => markReceived(selectedPO.id)}>
                Receive Goods
              </button>
            </>
          )}

          {selectedPO.status === "Received" && (
            <>
              <h3>Goods Received</h3>
              <p><strong>Vendor :</strong> {selectedPO.vendor}</p>
            </>
          )}

          {selectedPO.status === "Rejected" && <h3>Purchase Order Rejected</h3>}
          {selectedPO.status === "Cancelled" && <h3>Purchase Order Cancelled</h3>}

          <button className="add-btn" style={{ marginTop: "20px" }} onClick={() => setSelectedPO(null)}>
            Close
          </button>
        </div>
      )}
    </div>
  );
}

export default PurchaseOrder;



