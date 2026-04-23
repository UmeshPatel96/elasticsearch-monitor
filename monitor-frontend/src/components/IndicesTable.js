import React, { useState, useEffect, useMemo } from "react";
import "../style/IndicesTable.css";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { Button } from "@mui/material";
import axios from "axios";
import service from "../config";
import { debounce } from "lodash";

const API_URL = service?.API_URL;
const token = localStorage.getItem('token');  

function IndicesTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [indices, setIndices] = useState([]);
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const [limit, setLimit] = useState(10);
  const [sortConfig, setSortConfig] = useState({ key: "index", direction: "asc" });
  const [error, setError] = useState(null);

  const debounceSearchInput = useMemo(
    () =>
      debounce((val) => {
        setOffset(0);
        setDebouncedSearch(val);
      }, 1000),
    []
  );

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    debounceSearchInput(e.target.value);
  };

  const fetchIndices = async (offset) => {
    try {
      const res = await axios.get(
        `${API_URL}/indices?offset=${offset}&limit=${limit}&search=${encodeURIComponent(debouncedSearch)}`,{headers: {'token': `${token}`,}}
      );
      setIndices(res.data?.data || []);
      setTotal(res.data?.extraData?.total || 0);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Failed to load indices data");
    }
  };
  useEffect(() => {
    fetchIndices(offset, debouncedSearch);
  }, [debouncedSearch, limit]);
  const getSortableValue = (item, key) => {
    if (key === "shards") {
      return Number(item["pri"] || 0) + Number(item["rep"] || 0);
    }
    const value = item[key];
    return isNaN(value) ? String(value) : Number(value);
  };

  const sortedIndices = [...indices].sort((a, b) => {
    const healthPriority = { red: 0, yellow: 1, green: 2, undefined: 3 };
    const aHealth = healthPriority[a.health] ?? 3;
    const bHealth = healthPriority[b.health] ?? 3;
    if (aHealth !== bHealth) return aHealth - bHealth;
    const aVal = getSortableValue(a, sortConfig.key);
    const bVal = getSortableValue(b, sortConfig.key);
    if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
    if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });


  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev?.key === key && prev?.direction === "asc" ? "desc" : "asc",
    }));
  };

  const exportToExcel = () => {
    const exportData = indices?.map((index) => ({
      Index: index?.index,
      Health: index?.health,
      Status: index?.status,
      "Docs Count": index["docs.count"],
      "Docs Deleted": index["docs.deleted"],
      "Store Size": index["store.size"],
      "Shards (Pri/Rep)": `${index.pri} / ${index.rep}`,
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Indices");

    const excelBuffer = XLSX.write(workbook, { type: "array", bookType: "xlsx" });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, "indices_data.xlsx");
  };

  const totalPages = Math.ceil(total / limit);
  const currentPage = Math.floor(offset / limit) + 1;

  if (error) return <p className="error">{error}</p>;
  const handleNext = () => {
    if (offset + limit < total) {
      const newOffset = offset + limit;
      setOffset(newOffset);
      fetchIndices(newOffset);
    }
  };

  const handlePrevious = () => {
    if (offset - limit >= 0) {
      const newOffset = offset - limit;
      setOffset(newOffset);
      fetchIndices(newOffset);
    }
  };
  return (
    <div className="panel">
      <div className="card-container">
        <h1 className="title" style={{ margin: 0 }}>Indices Overview</h1>
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <input
            type="text"
            placeholder="Search by index name...."
            value={searchTerm}
            onChange={handleSearchChange}
            className="search-input"
          />
          <Button type="button" variant="contained" color="primary" onClick={exportToExcel}>
            Download
          </Button>
        </div>
      </div>

      <div className="indices-table-wrapper">
        <table className="indices-table">
          <thead>
            <tr>
              {[
                { key: "index", label: "Index" },
                { key: "health", label: "Health" },
                { key: "status", label: "Status" },
                { key: "docs.count", label: "Docs Count" },
                { key: "docs.deleted", label: "Docs Deleted" },
                { key: "store.size", label: "Store Size" },
                { key: "shards", label: "Shards (Pri/Rep)" },
              ].map(({ key, label }) => (
                <th key={key} onClick={() => handleSort(key)}>
                  {label}
                  {sortConfig.key === key ? (sortConfig.direction === "asc" ? " ▲" : " ▼") : ""}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedIndices.map((index, i) => (
              <tr key={i}>
                <td>{index?.index}</td>
                <td className={`health-${index?.health}`}>{index?.health}</td>
                <td>{index?.status}</td>
                <td>{index["docs.count"]}</td>
                <td>{index["docs.deleted"]}</td>
                <td>{index["store.size"]}</td>
                <td>{index["pri"]} / {index["rep"]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination-controls" style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "12px", marginTop: "10px" }}>
        <Button
          type="button"
          variant="outlined"
          disabled={offset === 0}
          onClick={handlePrevious}
        >
          Previous
        </Button>

        <span style={{ margin: "0 10px" }}>
          Page {currentPage} of {totalPages}
        </span>

        <Button
          type="button"
          variant="outlined"
          disabled={offset + limit >= total}
          onClick={handleNext}
        >
          Next
        </Button>

        <select
          value={limit}
          onChange={(e) => {
            setLimit(Number(e.target.value));
            setOffset(0);
          }}
          style={{ padding: "8px", borderRadius: "4px" }}
        >
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
          <option value={100}>100</option>
        </select>
      </div>

    </div>
  );
}

export default IndicesTable;
