import StatCard from "./StatCard";

const parseSizeToBytes = (sizeStr) => {
  if (!sizeStr) return 0;
  const units = { b: 1, kb: 1024, mb: 1024**2, gb: 1024**3, tb: 1024**4 };
  const match = sizeStr.toLowerCase().match(/^([\d.]+)([a-z]+)$/);
  if (!match) return 0;
  const [_, num, unit] = match;
  return parseFloat(num) * (units[unit] || 1);
};

const formatBytes = (bytes) => {
  if (bytes < 1024) return bytes + " B";
  const units = ["KB", "MB", "GB", "TB"];
  let i = -1;
  do {
    bytes /= 1024;
    i++;
  } while (bytes >= 1024 && i < units.length - 1);
  return bytes.toFixed(1) + " " + units[i];
};

const StatsPanel = ({ nodes, indices, indicesData }) => {
  const docCount = indices?.reduce((a, i) => a + parseInt(i["docs.count"] || 0, 10), 0);
  const totalBytes = indices?.reduce((a, i) => a + parseSizeToBytes(i["store.size"]), 0);
  const formattedSize = formatBytes(totalBytes);

  return (
    <div className="stats"> 
      <StatCard label="Nodes" value={nodes?.length} />
      <StatCard label="Indices" value={indicesData?.total} />
      <StatCard label="Documents" value={indicesData?.docCount || docCount} />
      <StatCard label="Size" value={formattedSize} />
    </div>
  );
};

export default StatsPanel;
