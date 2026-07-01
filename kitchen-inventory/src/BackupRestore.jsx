import "./BackupRestore.css";

const API_BACKUP_URL = "http://localhost:8080/backup/export";

function BackupRestore() {

  /* =========================
     LIVE BACKEND SYSTEM EXPORT
  ========================= */
  const exportBackup = async () => {
    try {
      
      const response = await fetch(API_BACKUP_URL);
      
      if (!response.ok) {
        alert("Failed to generate system backup from server database.");
        return;
      }

      const backupData = await response.json();
      const dataStr = JSON.stringify(backupData, null, 2);
      const blob = new Blob([dataStr], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `hotel_inventory_db_backup_${new Date().toISOString().slice(0, 10)}.json`;
      link.click();

      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Backup generation failed:", error);
      alert("Network communication failure with Spring Boot backup service.");
    }
  };

  /* =========================
     SYSTEM DATA RESTORE LOGIC
  ========================= */
  const restoreBackup = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const backupData = JSON.parse(e.target.result);

        if (backupData.users) localStorage.setItem("users", JSON.stringify(backupData.users));
        if (backupData.inventory) localStorage.setItem("inventoryItems", JSON.stringify(backupData.inventory));
        if (backupData.vendors) localStorage.setItem("vendors", JSON.stringify(backupData.vendors));
        if (backupData.purchaseOrders) localStorage.setItem("purchaseOrders", JSON.stringify(backupData.purchaseOrders));
        if (backupData.stockIn) localStorage.setItem("stockInEntries", JSON.stringify(backupData.stockIn));
        if (backupData.stockOut) localStorage.setItem("stockOutEntries", JSON.stringify(backupData.stockOut));
        if (backupData.settings) localStorage.setItem("hotelSettings", JSON.stringify(backupData.settings));

        alert("Backup Restored Successfully. Please Refresh the Page.");
      } catch (error) {
        console.error("Restore error:", error);
        alert("Invalid Backup File Format.");
      }
    };

    reader.readAsText(file);
  };
  return (
    <div className="backup-container">
      <h1>Backup & Restore</h1>

      <div className="backup-card">
        <h2>Export Backup</h2>
        <p>Download all live system data into a secure backup file.</p>
        
        <button className="backup-btn" onClick={exportBackup}>
          📥 Export Backup
        </button>
      </div>

      <div className="backup-card">
        <h2>Restore Backup</h2>
        <p>Select a verified backup file to restore system configurations.</p>
        
        <input
          type="file"
          accept=".json"
          onChange={restoreBackup}
        />
      </div>
    </div>
  );
}

export default BackupRestore;
