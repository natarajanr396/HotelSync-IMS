import { useState, useEffect } from "react";
import "./UserManagement.css";

const API_BASE_URL = "http://localhost:8080/users";

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const [permissions, setPermissions] = useState({
    dashboard: false,
    inventory: false,
    stockIn: false,
    stockOut: false,
    purchaseOrder: false,
    vendors: false,
    reports: false,
    userManagement: false,
    backupRestore: false
  });

  /* =========================
     FETCH USERS FROM BACKEND
  ========================= */
  const fetchUsers = async () => {
    try {
      const response = await fetch(API_BASE_URL);
      if (response.ok) {
        const data = await response.json();
        setUsers(Array.isArray(data) ? data : []);
      }
    } catch (error) {
      console.error("Error fetching live users:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  /* =========================
     SAVE / UPDATE OPERATION TO DATABASE
  ========================= */

  const updateUserInBackend = async (updatedUser) => {
    try {
      const response = await fetch(API_BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedUser),
      });
      if (response.ok) {
        fetchUsers();
      } else {
        alert("Failed to update user status in database.");
      }
    } catch (error) {
      console.error("Error updating user status:", error);
    }
  };

  /* =========================
     ADMIN STATUS ACTIONS
  ========================= */
  const approveUser = (userId) => {
    const targetUser = users.find(u => u.id === userId);
    if (!targetUser) return;

    const updatedUser = {
      ...targetUser,
      status: "Approved",
      approvedBy: "Admin",
      approvedDate: new Date().toISOString().split("T")[0]
    };
     console.log(updatedUser);
    updateUserInBackend(updatedUser);
  };

  const rejectUser = (userId) => {
    const targetUser = users.find(u => u.id === userId);
    if (!targetUser) return;

const updatedUser = {
  ...targetUser,
  status: "Approved",
  approvedBy: "Admin",
  approvedDate: new Date().toISOString().split("T")[0]
};
     console.log(updatedUser);
    updateUserInBackend(updatedUser);
  };

  const deleteUser = async (userId) => {
    const confirmDelete = window.confirm("Delete this user?");
    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_BASE_URL}/${userId}`, {
        method: "DELETE"
      });
      if (response.ok) {
        fetchUsers();
      } else {
        alert("Failed to delete user from database.");
      }
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };
  /* =========================
     PERMISSIONS FLOW MANAGEMENT
  ========================= */
  const openPermissions = (user) => {
    setSelectedUser(user);

    const savedPermissions = localStorage.getItem(`perm_${user.id}`);
    setPermissions(
      savedPermissions ? JSON.parse(savedPermissions) : {
        dashboard: false,
        inventory: false,
        stockIn: false,
        stockOut: false,
        purchaseOrder: false,
        vendors: false,
        reports: false,
        userManagement: false
      }
    );
  };

  const handlePermissionChange = (permission) => {
    setPermissions({
      ...permissions,
      [permission]: !permissions[permission]
    });
  };

const savePermissions = async () => {
  if (!selectedUser) return;

  const updatedUser = {
    ...selectedUser,
    ...permissions,
  };

  try {
    const response = await fetch(API_BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedUser),
    });

    if (response.ok) {
      await fetchUsers();
      alert("Permissions Saved Successfully");
      setSelectedUser(null);
    } else {
      alert("Failed to save permissions.");
    }
  } catch (error) {
    console.error(error);
    alert("Database Error");
  }
};

  /* =========================
     SAFE FILTERS & DASHBOARD COUNTS
  ========================= */
  const safeUsers = Array.isArray(users) ? users : [];

  const totalUsers = safeUsers.length;
  const approvedUsers = safeUsers.filter((u) => u && u.status === "Approved").length;
  const pendingUsers = safeUsers.filter((u) => u && u.status === "Pending").length;
  const rejectedUsers = safeUsers.filter((u) => u && u.status === "Rejected").length;

  const filteredUsers = safeUsers.filter((user) => {
    if (!user) return false;
    const uName = user.username || "";
    const uStatus = user.status || "Pending";

    const matchesSearch = uName.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filterStatus === "All" || uStatus === filterStatus;

    return matchesSearch && matchesStatus;
  });
  return (
    <div className="user-container">
      <h1>User Management</h1>

      {/* =========================
          SUMMARY DASHBOARD CARDS
      ========================= */}
      <div className="summary-cards">
        <div className="summary-card">
          <h3>Total Users</h3>
          <h2>{totalUsers}</h2>
        </div>

        <div className="summary-card">
          <h3>Approved</h3>
          <h2>{approvedUsers}</h2>
        </div>

        <div className="summary-card">
          <h3>Pending</h3>
          <h2>{pendingUsers}</h2>
        </div>

        <div className="summary-card">
          <h3>Rejected</h3>
          <h2>{rejectedUsers}</h2>
        </div>
      </div>

      {/* =========================
          SEARCH & FILTER CONTROLS
      ========================= */}
      <div className="user-filters">
        <input
          type="text"
          placeholder="Search User..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {/* =========================
          USERS DATA GRID TABLE
      ========================= */}
      <table>
        <thead>
          <tr>
            <th>Username</th>
            <th>Role</th>
            <th>Status</th>
            <th>Created Date</th>
            <th>Approved By</th>
            <th>Approval Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.length === 0 ? (
            <tr>
              <td colSpan="7" className="empty-row">
                No Users Found
              </td>
            </tr>
          ) : (
            filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.username}</td>
                <td>{user.role}</td>
                <td>{user.status}</td>
                <td>{user.createdDate}</td>
                <td>{user.approvedBy || "-"}</td>
                <td>{user.approvedDate || "-"}</td>
                <td>
                  {user.role !== "Admin" && (
                    <>
                      {user.status === "Pending" && (
                        <>
                          <button
                            className="approve-btn"
                            onClick={() => approveUser(user.id)}
                          >
                            Approve
                          </button>
                          <button
                            className="reject-btn"
                            onClick={() => rejectUser(user.id)}
                          >
                            Reject
                          </button>
                        </>
                      )}
                      <button
                        className="permission-btn"
                        onClick={() => openPermissions(user)}
                      >
                        Permissions
                      </button>
                      <button
                        className="delete-btn"
                        onClick={() => deleteUser(user.id)}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      {/* =========================
          DYNAMIC PERMISSIONS MODAL PANEL
      ========================= */}
      {selectedUser && (
        <div className="permission-panel">
          <h2>Permissions : {selectedUser.username}</h2>

          <label>
            <input
              type="checkbox"
              checked={permissions.dashboard}
              onChange={() => handlePermissionChange("dashboard")}
            />
            Dashboard
          </label>

          <label>
            <input
              type="checkbox"
              checked={permissions.inventory}
              onChange={() => handlePermissionChange("inventory")}
            />
            Inventory
          </label>

          <label>
            <input
              type="checkbox"
              checked={permissions.stockIn}
              onChange={() => handlePermissionChange("stockIn")}
            />
            Stock In
          </label>

          <label>
            <input
              type="checkbox"
              checked={permissions.stockOut}
              onChange={() => handlePermissionChange("stockOut")}
            />
            Stock Out
          </label>

          <label>
            <input
              type="checkbox"
              checked={permissions.purchaseOrder}
              onChange={() => handlePermissionChange("purchaseOrder")}
            />
            Purchase Order
          </label>

          <label>
            <input
              type="checkbox"
              checked={permissions.vendors}
              onChange={() => handlePermissionChange("vendors")}
            />
            Vendors
          </label>

          <label>
            <input
              type="checkbox"
              checked={permissions.reports}
              onChange={() => handlePermissionChange("reports")}
            />
            Reports
          </label>

          <label>
            <input
              type="checkbox"
              checked={permissions.userManagement}
              onChange={() => handlePermissionChange("userManagement")}
            />
            User Management
          </label>

          <label>
             <input
               type="checkbox"
               checked={permissions.backupRestore}
               onChange={() => handlePermissionChange("backupRestore")}
            />
               Backup & Restore
          </label>

          <div className="permission-actions">
            <button className="save-btn" onClick={savePermissions}>
              Save Permissions
            </button>
            <button className="cancel-btn" onClick={() => setSelectedUser(null)}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserManagement;
