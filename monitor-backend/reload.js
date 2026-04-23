const axios = require("axios");
const NodeMetric = require("./models/NodeMetric");
const connectDB = require("./db");
const fetch = require("node-fetch");
connectDB();

const sendQueryOnSpace = async (nodeName, cpuPercent, heapPercent) => {
    const spacesUrl = "https://chat.googleapis.com/v1/spaces/AAQASt0EeVw/messages?key=AIzaSyDdI0hCZtE6vySjMm-WEfRq3CPzqKqqsHI&token=vjQEM4I_ApgysTa-VUlvRlUn1CDbh1_aWEzBlydLVd4";
    const messages = [];

    if (cpuPercent > 50) {
        messages.push(`⚠️ Node "${nodeName}" is using ${cpuPercent}% CPU.`);
    }

    if (heapPercent > 50) {
        messages.push(`⚠️ Node "${nodeName}" is using ${heapPercent}% JVM Heap.`);
    }

    if (messages.length === 0) return;

    const postData = {
        text: messages.join('\n') + " Please have a look."
    };

    try {
        const response = await fetch(spacesUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(postData),
        });

        if (!response.ok) {
            const errorResponse = await response.text();
            console.error('Fetch error:', `HTTP error! Status: ${response.status}, Response: ${errorResponse}`);
            return {};
        }
        return await response.json();
    } catch (error) {
        console.error('Fetch error:', error);
        return {};
    }
};

const saveNodeMetrics = async () => {
    try {
        const ELASTICSEARCH_URL = "http://127.0.0.1:9200";
        const response = await axios.get(`${ELASTICSEARCH_URL}/_nodes/stats`);
        const nodes = response?.data?.nodes;

        if (nodes) {
            for (const nodeId in nodes) {
                const node = nodes[nodeId];
                const cpuPercent = node?.os?.cpu?.percent || 0;
                const heapPercent = node?.jvm?.mem?.heap_used_percent || 0;

                const newMetric = new NodeMetric({
                    nodeName: node?.name,
                    cpuPercent,
                    heapPercent,
                });

                await newMetric.save();

                if (cpuPercent > 50 || heapPercent > 50) {
                    await sendQueryOnSpace(node?.name, cpuPercent, heapPercent);
                }
            }
        }
    } catch (error) {
        console.error("Error auto-saving node metrics:", error?.message);
    }
};

saveNodeMetrics();