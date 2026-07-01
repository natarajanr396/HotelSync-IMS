import { useState } from "react";

import Login from "./Login";
import Register from "./Register";

import Dashboard from "./Dashboard";
import Inventory from "./Inventory";
import StockIn from "./StockIn";
import StockOut from "./StockOut";
import PurchaseOrder from "./PurchaseOrder";
import VendorMaster from "./VendorMaster";
import Reports from "./Reports";
import UserManagement from "./UserManagement";
import BackupRestore from "./BackupRestore";

import "./App.css";

function App() {
  const [loggedInUser, setLoggedInUser] = useState(
    JSON.parse(localStorage.getItem("loggedInUser"))
  );

  const [currentPage, setCurrentPage] = useState("dashboard");
  const [showRegister, setShowRegister] = useState(false);

  const handleLogin = (user) => {
    setLoggedInUser(user);
    setCurrentPage("dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setLoggedInUser(null);
    setCurrentPage("dashboard");
    setShowRegister(false);
  };

  if (!loggedInUser) {
    return showRegister ? (
      <Register onBackToLogin={() => setShowRegister(false)} />
    ) : (
      <Login onLoginSuccess={handleLogin} onRegisterClick={() => setShowRegister(true)} />
    );
  }

  const isAdmin = loggedInUser.role === "Admin";

  // Flat mapping properties straight out of your User.java fields
  const canAccess = (permissionName) => {
    return isAdmin || !!loggedInUser[permissionName];
  };

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="logo">🏨 Hotel Inventory</div>

        <div className="user-card">
          <div className="avatar">👤</div>
          <div>
            <h3>{loggedInUser.username}</h3>
            <p>{loggedInUser.role}</p>
            <span className="online">● Online</span>
          </div>
        </div>

        {(isAdmin || canAccess("dashboard")) && (
          <button className="menu" onClick={() => setCurrentPage("dashboard")}>
            🏠 Dashboard
          </button>
        )}

        {(isAdmin || canAccess("inventory")) && (
          <button className="menu" onClick={() => setCurrentPage("inventory")}>
            📦 Inventory
          </button>
        )}

        {(isAdmin || canAccess("stockIn")) && (
          <button className="menu" onClick={() => setCurrentPage("stockIn")}>
            ⬇️ Stock In
          </button>
        )}

        {(isAdmin || canAccess("stockOut")) && (
          <button className="menu" onClick={() => setCurrentPage("stockOut")}>
            ⬆️ Stock Out
          </button>
        )}

        {(isAdmin || canAccess("purchaseOrder")) && (
          <button className="menu" onClick={() => setCurrentPage("purchaseOrder")}>
            🛒 Purchase Order
          </button>
        )}

        {(isAdmin || canAccess("vendors")) && (
          <button className="menu" onClick={() => setCurrentPage("vendors")}>
            🚚 Vendors
          </button>
        )}

        {(isAdmin || canAccess("reports")) && (
          <button className="menu" onClick={() => setCurrentPage("reports")}>
            📊 Reports
          </button>
        )}

        {(isAdmin || canAccess("userManagement")) && (
          <button className="menu" onClick={() => setCurrentPage("userManagement")}>
            👥 User Management
          </button>
        )}

{(isAdmin || canAccess("backupRestore")) && (
  <button
    className="menu"
    onClick={() => setCurrentPage("backupRestore")}
  >
    💾 Backup & Restore
  </button>
)}

        <button className="logout-btn" onClick={handleLogout}>
          🚪 Logout
        </button>
      </div>

      {/* Main Content Viewport */}
      <div className="main-content">
        {currentPage === "dashboard" && (<Dashboard setCurrentPage={setCurrentPage} />)}
        {currentPage === "inventory" && <Inventory />}
        {currentPage === "stockIn" && <StockIn />}
        {currentPage === "stockOut" && <StockOut />}
        {currentPage === "purchaseOrder" && <PurchaseOrder />}
        {currentPage === "vendors" && <VendorMaster />}
        {currentPage === "reports" && <Reports />}
        {currentPage === "userManagement" && <UserManagement />}
        {currentPage === "backupRestore" && <BackupRestore />}
      </div>
    </div>
  );
}

export default App;