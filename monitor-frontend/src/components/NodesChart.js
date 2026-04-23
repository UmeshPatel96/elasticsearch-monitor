import React, { useState, useEffect } from "react";
import axios from "axios";
import "../style/NodeCharts.css";
import Select from 'react-select';
import moment from "moment-timezone";
import {
  subDays, subHours, subWeeks, subMonths, subYears, format
} from 'date-fns';
import {
  LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, Label,
} from "recharts";
import {
  TextField, Box, Typography, Button, CircularProgress
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import service from "../config";

const API_URL = service?.API_URL;
const token = localStorage.getItem('token');  

const NodeCharts = ({ nodes }) => {
  const [selectedOption, setSelectedOption] = useState({ value: '1h', label: 'Last 1 Hour' });
  const [loading, setLoading] = useState(false);
  const [fromDateTime, setFromDateTime] = useState("");
  const [toDateTime, setToDateTime] = useState("");
  const [chartData, setChartData] = useState([]);
  const [redCount, setRedCount] = useState(0);

  const formatDateTime = (date) => format(date, "yyyy-MM-dd'T'HH:mm");

  useEffect(() => {
    const now = new Date();
    setFromDateTime(formatDateTime(subHours(now, 1)));
    setToDateTime(formatDateTime(now));
  }, []);

  const aggregateData = (data, rangeType) => {
    const groups = {};

    data?.forEach(item => {
      const date = new Date(item.time);
      let key;
      switch (rangeType) {
        case '1w': key = format(date, 'yyyy-MM-dd HH:00'); break;
        case '1m': key = format(date, 'yyyy-MM-dd'); break; 
        default: key = item.time;
      }

      if (!groups[key]) {
        groups[key] = { cpu: 0, heap: 0, count: 0, time: key };
      }
      groups[key].cpu += item?.cpu;
      groups[key].heap += item?.heap;
      groups[key].count += 1;
    });

    return Object.values(groups).map(group => ({
      time: group.time,
      cpu: parseFloat((group.cpu / group.count).toFixed(2)),
      heap: parseFloat((group.heap / group.count).toFixed(2)),
      fullTime: group.time,
    }));
  };

  useEffect(() => {
    let intervalId;

    const fetchMetrics = async () => {
      if (!nodes) return;
      setLoading(true);
      try {
        const response = await axios.get(`${API_URL}/metrics`, {headers: {'token': `${token}`,}}, {
          params: { nodeName: nodes },
        });

        let metrics = response?.data || [];

        if (fromDateTime && toDateTime) {
          const from = new Date(fromDateTime);
          const to = new Date(toDateTime);
          metrics = metrics.filter((metric) => {
            const created = new Date(metric.createdAt);
            return created >= from && created <= to;
          });
        }

        const rawData = metrics.map((metric) => ({
          time: metric.createdAt,
          cpu: metric.cpuPercent || 0,
          heap: metric.heapPercent || 0,
          fullTime: new Date(metric.createdAt).toLocaleString(),
        }));

        const aggregated = aggregateData(rawData, selectedOption.value);
        setChartData(aggregated);
      } catch (error) {
        console.error("Failed to fetch node metrics:", error.response?.data || error.message);
        setChartData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMetrics();
    intervalId = setInterval(fetchMetrics, 60000);
    return () => clearInterval(intervalId);
  }, [nodes, fromDateTime, toDateTime, selectedOption]);

  useEffect(() => {
    let count = 0;
    chartData.forEach(({ cpu, heap }) => {
      if (cpu > 50) count++;
      if (heap > 50) count++;
    });
    setRedCount(count);
  }, [chartData]);

  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(chartData.map(({ fullTime, cpu, heap }) => ({
      Timestamp: fullTime,
      "CPU Usage (%)": cpu,
      "Heap Usage (%)": heap,
    })));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "NodeMetrics");
    const buf = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const blob = new Blob([buf], { type: "application/octet-stream" });
    saveAs(blob, `NodeMetrics_${nodes}_${fromDateTime || "All"}_to_${toDateTime || "Now"}.xlsx`);
  };

  const dateOptions = [
    { value: '1h', label: 'Last 1 Hour' },
    { value: '1d', label: 'Last 1 Day' },
    { value: '1w', label: 'Last 1 Week' },
    { value: '1m', label: 'Last 1 Month' },
    { value: 'custom', label: 'Custom Range' },
  ];

  const handleSelectChange = (selected) => {
    setSelectedOption(selected);
    const now = new Date();
    const setRange = (from, to) => {
      setFromDateTime(formatDateTime(from));
      setToDateTime(formatDateTime(to));
    };

    switch (selected.value) {
      case '1h': setRange(subHours(now, 1), now); break;
      case '1d': setRange(subDays(now, 1), now); break;
      case '1w': setRange(subWeeks(now, 1), now); break;
      case '1m': setRange(subMonths(now, 1), now); break;
      case 'custom': setFromDateTime(''); setToDateTime(''); break;
      default: break;
    }
  };

  const getCellClassName = (params) =>
    (params.field === "cpu" || params.field === "heap") && params.value > 50 ? "red-cell" : "";

  const renderLineChart = (key, color, label) => (
    <Box sx={{ mb: 4 }}>
      <Typography variant="subtitle1" gutterBottom>
        {label} for <b>{nodes}</b> from <b>{new Date(fromDateTime).toLocaleString()}</b> to <b>{new Date(toDateTime).toLocaleString()}</b>
      </Typography>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <XAxis
            dataKey="time"
            tickFormatter={(t) => {
              if (selectedOption.value === '1w') return t.split(' ')[1] + 'h';
              if (selectedOption.value === '1m') return t;
              return moment(t).tz("Asia/Kolkata").format("hh:mm A");
            }}
            interval="preserveStartEnd"
            minTickGap={30}
          >
            <Label value="Time (IST)" position="insideBottom" offset={-5} />
          </XAxis>
          <YAxis domain={[0, 100]}>
            <Label value={`${label} (%)`} angle={-90} position="insideLeft" />
          </YAxis>
          <Tooltip
            formatter={(value) => [`${value}%`, label]}
            labelFormatter={(label, payload) =>
              `Timestamp: ${payload?.[0]?.payload?.fullTime || label}`
            }
          />
          <Legend />
          <Line type="monotone" dataKey={key} stroke={color} dot={{ r: 3 }} name={label} />
        </LineChart>
      </ResponsiveContainer>
    </Box>
  );

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Node CPU & Heap Usage Graphs
      </Typography>
      <div style={{ display: 'flex', gap: "15px" }}>
        <Box sx={{ maxWidth: 250, mb: 2 }}>
          <Select
            options={dateOptions}
            value={selectedOption}
            onChange={handleSelectChange}
            placeholder="Select Date Range"
          />
        </Box>

        {selectedOption.value === 'custom' && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap', mb: 2 }}>
            <TextField
              type="datetime-local"
              size="small"
              value={fromDateTime}
              onChange={(e) => setFromDateTime(e.target.value)}
            />
            <TextField
              type="datetime-local"
              size="small"
              value={toDateTime}
              onChange={(e) => setToDateTime(e.target.value)}
            />
          </Box>
        )}
      </div>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: 400 }}>
          <CircularProgress size={100} thickness={4} color="secondary" />
        </Box>
      ) : chartData.length > 0 ? (
        <>
          {renderLineChart("cpu", "#8884d8", "CPU Usage")}
          {renderLineChart("heap", "#82ca9d", "Heap Usage")}

          <Box sx={{ width: "100%", overflowX: "auto", mb: 4 }}>
            <Box sx={{ minWidth: 600, height: 400 }}>
              <div style={{display: "flex", justifyContent:"space-between"}}>
                <h4>Raw Metrics Data for <b>{nodes}</b></h4>
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2, gap : "15px" }}>
                  <div style={{
                    border: "1px solid #ccc",
                    borderRadius: "8px",
                    padding: "10px 16px",
                    backgroundColor: "#F77A7A",
                    display: "inline-block",
                  }}>
                    <h5>{redCount} red cells</h5>
                  </div>
                  <Button style={{ maxHeight:"50px" }} variant="contained" color="primary" onClick={exportToExcel}>
                    Download as Excel
                  </Button>
                </Box>
              </div>
              <DataGrid
                rows={chartData.map((row, id) => ({ id, ...row }))}
                columns={[
                  { field: "fullTime", headerName: "Timestamp", flex: 1 },
                  { field: "cpu", headerName: "CPU Usage (%)", type: "number", flex: 1 },
                  { field: "heap", headerName: "Heap Usage (%)", type: "number", flex: 1 },
                ]}
                pageSize={10}
                rowsPerPageOptions={[5, 10, 25]}
                disableSelectionOnClick
                getCellClassName={getCellClassName}
              />
            </Box>
          </Box>
        </>
      ) : (
        <Typography variant="body1" color="textSecondary">
          No data available for the selected node and time range.
        </Typography>
      )}
    </Box>
  );
};

export default NodeCharts;
