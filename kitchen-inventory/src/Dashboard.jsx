import { useEffect, useState } from "react";
import "./Dashboard.css";

const API_URL = "http://localhost:8080/dashboard";

function Dashboard({ setCurrentPage }) {

  const [dashboard, setDashboard] = useState({
    totalInventoryItems: 0,
    lowStockItems: 0,
    outOfStockItems: 0,

    totalPurchaseOrders: 0,
    pendingPurchaseOrders: 0,
    approvedPurchaseOrders: 0,
    receivedPurchaseOrders: 0,

    totalVendors: 0,

    todayStockIn: 0,
    todayStockOut: 0,

    todayConsumption: 0,
    yesterdayConsumption: 0,
    weekConsumption: 0,
    monthConsumption: 0
  });

  /* =========================
     FETCH DASHBOARD DATA
  ========================= */

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch dashboard");
      }

      const data = await response.json();

      setDashboard(data);

    } catch (error) {
      console.error(error);
    }
  };

  return (

    <div className="content">

      <h1>Dashboard</h1>

      {/* =========================
          CONSUMPTION
      ========================= */}

      <div className="cards">

        <div className="card blue">
          <h3>Today's Consumption</h3>
          <h2>₹{dashboard.todayConsumption.toFixed(2)}</h2>
        </div>

        <div className="card green">
          <h3>Yesterday Consumption</h3>
          <h2>₹{dashboard.yesterdayConsumption.toFixed(2)}</h2>
        </div>

        <div className="card orange">
          <h3>This Week Consumption</h3>
          <h2>₹{dashboard.weekConsumption.toFixed(2)}</h2>
        </div>

        <div className="card purple">
          <h3>This Month Consumption</h3>
          <h2>₹{dashboard.monthConsumption.toFixed(2)}</h2>
        </div>

      </div>

      {/* =========================
          INVENTORY
      ========================= */}

      <div className="cards">

        <div className="card">
          <h3>Total Inventory Items</h3>
          <h2>{dashboard.totalInventoryItems}</h2>
        </div>

        <div className="card">
          <h3>Low Stock Items</h3>
          <h2>{dashboard.lowStockItems}</h2>
        </div>

        <div className="card">
          <h3>Out Of Stock Items</h3>
          <h2>{dashboard.outOfStockItems}</h2>
        </div>

        <div className="card">
          <h3>Total Vendors</h3>
          <h2>{dashboard.totalVendors}</h2>
        </div>

      </div>

      {/* =========================
          PURCHASE ORDER
      ========================= */}

      <div className="cards">

        <div className="card">
          <h3>Total Purchase Orders</h3>
          <h2>{dashboard.totalPurchaseOrders}</h2>
        </div>

        <div className="card">
          <h3>Pending Purchase Orders</h3>
          <h2>{dashboard.pendingPurchaseOrders}</h2>
        </div>

        <div className="card">
          <h3>Approved Purchase Orders</h3>
          <h2>{dashboard.approvedPurchaseOrders}</h2>
        </div>

        <div className="card">
          <h3>Received Purchase Orders</h3>
          <h2>{dashboard.receivedPurchaseOrders}</h2>
        </div>

      </div>

      {/* =========================
          STOCK MOVEMENT
      ========================= */}

      <div className="cards">

        <div className="card">
          <h3>Today's Stock In</h3>
          <h2>{dashboard.todayStockIn}</h2>
        </div>

        <div className="card">
          <h3>Today's Stock Out</h3>
          <h2>{dashboard.todayStockOut}</h2>
        </div>

      </div>

      {/* =========================
          QUICK ACTIONS
      ========================= */}

<h2 className="section-title">
    Quick Actions
</h2>

<div className="quick-actions">

    <div
        className="action-card"
        onClick={() => setCurrentPage("stockIn")}
    >
        <h3>📦 Stock In</h3>
        <p>Add New Stock</p>
    </div>

    <div
        className="action-card"
        onClick={() => setCurrentPage("stockOut")}
    >
        <h3>📤 Stock Out</h3>
        <p>Issue Stock</p>
    </div>

    <div
        className="action-card"
        onClick={() => setCurrentPage("purchaseOrder")}
    >
        <h3>🛒 Purchase Order</h3>
        <p>Create Purchase Order</p>
    </div>

    <div
        className="action-card"
        onClick={() => setCurrentPage("reports")}
    >
        <h3>📊 Reports</h3>
        <p>View Reports</p>
    </div>

</div>

</div>

);

}

export default Dashboard;