import { useState, useEffect } from "react";
import "./Reports.css";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function Reports() {
  /* =========================
     LIVE BACKEND DATA STATES
  ========================= */
  const [dashboardCounts, setDashboardCounts] = useState({
    totalItems: 0,
    totalStockIn: 0,
    totalStockOut: 0,
    totalPurchaseOrders: 0
  });

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reportType, setReportType] = useState("Inventory Report");
  const [reportData, setReportData] = useState([]);

  const reportTypes = [
    "Inventory Report",
    "Low Stock Report",
    "Stock In Report",
    "Stock Out Report",
    "Purchase Order Report",
    "Vendor Report"
  ];

  /* =========================
     FETCH LIVE DASHBOARD COUNTS
  ========================= */
  const fetchDashboardData = async () => {
    try {
      const response = await fetch("http://localhost:8080/reports/dashboard");
      if (response.ok) {
        const data = await response.json();
        setDashboardCounts(data);
      }
    } catch (error) {
      console.error("Error fetching dashboard reports:", error);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  /* =========================
     DYNAMIC LIVE REPORT GENERATION
  ========================= */
  const generateReport = async () => {
    try {
      if (reportType === "Inventory Report" || reportType === "Low Stock Report") {
        const response = await fetch("http://localhost:8080/inventory");
        if (response.ok) {
          const data = await response.json();
          if (reportType === "Inventory Report") {
            setReportData(data);
          } else {
            const lowStock = data.filter(item => item.currentStock <= item.minimumStock);
            setReportData(lowStock);
          }
        }
      } 
      else if (reportType === "Stock In Report") {
        setReportData([]);
      } 
      else if (reportType === "Stock Out Report") {
        setReportData([]);
      } 
      else if (reportType === "Purchase Order Report") {
        const response = await fetch("http://localhost:8080/purchaseorders");
        if (response.ok) {
          const data = await response.json();
          setReportData(data);
        }
      } 
      else if (reportType === "Vendor Report") {
        const response = await fetch("http://localhost:8080/vendors");
        if (response.ok) {
          const data = await response.json();
          setReportData(data);
        }
      }
    } catch (error) {
      console.error("Error generating report:", error);
      alert("Failed to fetch live data from backend.");
    }
  };

    /* =========================
     EXPORT ACTIONS
  ========================= */
  const exportExcel = () => {
    if (reportData.length === 0) {
      alert("Generate Report First");
      return;
    }
    const worksheet = XLSX.utils.json_to_sheet(reportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Report");
    XLSX.writeFile(workbook, `${reportType}.xlsx`);
  };

  const exportPDF = () => {
    if (reportData.length === 0) {
      alert("Generate Report First");
      return;
    }
    const doc = new jsPDF();
    doc.text(reportType, 14, 15);
    const headers = Object.keys(reportData[0]);
    const rows = reportData.map((item) =>
      headers.map((header) => String(item[header] !== null ? item[header] : ""))
    );

    autoTable(doc, {
      head: [headers],
      body: rows,
      startY: 25
    });

    doc.save(`${reportType}.pdf`);
  };

  const printReport = () => {
    window.print();
  };
  return (
    <div className="reports-container">
      <h1>Reports</h1>

      {/* =========================
          LIVE DASHBOARD COUNTER CARDS
      ========================= */}
      <div className="summary-cards">
        <div className="summary-card">
          <h3>Total Inventory Items</h3>
          <h2>{dashboardCounts.totalItems || 0}</h2>
        </div>
        <div className="summary-card">
          <h3>Total Stock In Records</h3>
          <h2>{dashboardCounts.totalStockIn || 0}</h2>
        </div>
        <div className="summary-card">
          <h3>Total Stock Out Records</h3>
          <h2>{dashboardCounts.totalStockOut || 0}</h2>
        </div>
        <div className="summary-card">
          <h3>Total Purchase Orders</h3>
          <h2>{dashboardCounts.totalPurchaseOrders || 0}</h2>
        </div>
      </div>

      {/* =========================
          REPORT FILTERS CONTROLS
      ========================= */}
      <div className="report-filters">
        <div>
          <label>Start Date</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>

        <div>
          <label>End Date</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>

        <div>
          <label>Report Type</label>
          <select
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
          >
            {reportTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <button className="generate-btn" onClick={generateReport}>
          Generate Report
        </button>
      </div>

      {/* =========================
          ACTION EXPORT BUTTONS
      ========================= */}
      <div className="action-buttons">
        <button className="excel-btn" onClick={exportExcel}>
          Export Excel
        </button>
        <button className="pdf-btn" onClick={exportPDF}>
          Export PDF
        </button>
        <button className="print-btn" onClick={printReport}>
          Print
        </button>
      </div>

      {/* =========================
          REPORT LIVE TABLE DISPLAY
      ========================= */}
      <div className="report-table">
        {/* INVENTORY REPORT TABLE */}
        {reportType === "Inventory Report" && (
          <table>
            <thead>
              <tr>
                <th>Item Name</th>
                <th>Category</th>
                <th>Unit</th>
                <th>Stock</th>
                <th>Price</th>
                <th>Value</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {reportData.map((item, index) => (
                <tr key={index}>
                  <td>{item.itemName}</td>
                  <td>{item.category}</td>
                  <td>{item.unit}</td>
                  <td>{item.currentStock || 0}</td>
                  <td>₹{item.unitPrice || 0}</td>
                  <td>₹{(item.currentStock || 0) * (item.unitPrice || 0)}</td>
                  <td>
                    {(item.currentStock || 0) <= (item.minimumStock || 0)
                      ? "Low Stock"
                      : "Normal"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* LOW STOCK REPORT TABLE */}
        {reportType === "Low Stock Report" && (
          <table>
            <thead>
              <tr>
                <th>Item Name</th>
                <th>Category</th>
                <th>Current Stock</th>
                <th>Minimum Stock</th>
                <th>Shortage</th>
              </tr>
            </thead>
            <tbody>
              {reportData.map((item, index) => (
                <tr key={index}>
                  <td>{item.itemName}</td>
                  <td>{item.category}</td>
                  <td>{item.currentStock || 0}</td>
                  <td>{item.minimumStock || 0}</td>
                  <td>
                    {Math.max(0, (item.minimumStock || 0) - (item.currentStock || 0))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* STOCK IN REPORT TABLE */}
        {reportType === "Stock In Report" && (
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Item Name</th>
                <th>Quantity</th>
                <th>Purchase Rate</th>
                <th>Total Value</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              {reportData.map((item, index) => (
                <tr key={index}>
                  <td>{item.date}</td>
                  <td>{item.itemName}</td>
                  <td>{item.quantity}</td>
                  <td>₹{item.purchaseRate}</td>
                  <td>₹{item.quantity * item.purchaseRate}</td>
                  <td>{item.remarks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* STOCK OUT REPORT TABLE */}
        {reportType === "Stock Out Report" && (
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Item Name</th>
                <th>Department</th>
                <th>Quantity</th>
                <th>Unit Price</th>
                <th>Value</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              {reportData.map((item, index) => (
                <tr key={index}>
                  <td>{item.date}</td>
                  <td>{item.itemName}</td>
                  <td>{item.department}</td>
                  <td>{item.quantity}</td>
                  <td>₹{item.unitPrice || 0}</td>
                  <td>₹{item.value || (item.quantity * (item.unitPrice || 0))}</td>
                  <td>{item.remarks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* PURCHASE ORDER REPORT TABLE */}
        {reportType === "Purchase Order Report" && (
          <table>
            <thead>
              <tr>
                <th>PO Number</th>
                <th>Category</th>
                <th>Vendor</th>
                <th>Created Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {reportData.map((po, index) => (
                <tr key={index}>
                  <td>{po.poNumber}</td>
                  <td>{po.category}</td>
                  <td>{po.vendor || "-"}</td>
                  <td>{po.createdDate}</td>
                  <td>{po.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* VENDOR REPORT TABLE */}
        {reportType === "Vendor Report" && (
          <table>
            <thead>
              <tr>
                <th>Vendor Name</th>
                <th>Category</th>
                <th>Contact Person</th>
                <th>Phone</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {reportData.map((vendor, index) => (
                <tr key={index}>
                  <td>{vendor.vendorName}</td>
                  <td>{vendor.category}</td>
                  <td>{vendor.contactPerson}</td>
                  <td>{vendor.phone}</td>
                  <td>{vendor.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Reports;
