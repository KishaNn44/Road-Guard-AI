export const dashboardStats = [
  {
    title: "Images Processed",
    value: "2,340",
    color: "text-blue-400",
  },
  {
    title: "Potholes",
    value: "583",
    color: "text-red-400",
  },
  {
    title: "Road Cracks",
    value: "311",
    color: "text-yellow-400",
  },
  {
    title: "AI Accuracy",
    value: "97.6%",
    color: "text-green-400",
  },
  {
    title: "Average Confidence",
    value: "96.8%",
    color: "text-cyan-400",
  },
  {
    title: "Processing Time",
    value: "0.42 sec",
    color: "text-purple-400",
  },
];

export const trendData = [
  { day: "Mon", detections: 32 },
  { day: "Tue", detections: 46 },
  { day: "Wed", detections: 58 },
  { day: "Thu", detections: 41 },
  { day: "Fri", detections: 72 },
  { day: "Sat", detections: 63 },
  { day: "Sun", detections: 55 },
];

export const damageDistribution = [
  { name: "Potholes", value: 35 },
  { name: "Open Manhole", value: 20 },
  { name: "Closed Manhole", value: 15 },
  { name: "Road Cracks", value: 30 },
];

export const comparisonData = [
  { type: "Potholes", total: 583 },
  { type: "Open Manhole", total: 140 },
  { type: "Closed Manhole", total: 95 },
  { type: "Road Cracks", total: 311 },
];

export const recentDetections = [
  {
    image: "Road_001.jpg",
    issue: "Potholes",
    confidence: "98%",
    severity: "High",
    location: "Koteshwor",
  },
  {
    image: "Road_002.jpg",
    issue: "Road Cracks",
    confidence: "96%",
    severity: "Medium",
    location: "Baneshwor",
  },
  {
    image: "Road_003.jpg",
    issue: "Open Manhole",
    confidence: "95%",
    severity: "High",
    location: "Kalanki",
  },
  {
    image: "Road_004.jpg",
    issue: "Closed Manhole",
    confidence: "97%",
    severity: "High",
    location: "Maitighar",
  },
];