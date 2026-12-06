export const modelSettings = {
  model: "Road Hazard YOLO",
  secondaryModel: "Accident Detection YOLO",
  confidence: 0.75,
  iou: 0.45,
  gpu: true,
  imageSize: 640,
};

export const detectionSettings = [
  { name: "Detect Potholes", enabled: true },
  { name: "Detect Road Cracks", enabled: true },
  { name: "Detect Waterlogging", enabled: true },
  { name: "Detect Open Manholes", enabled: false },
  { name: "Detect Good Roads", enabled: true },
];

export const systemSettings = [
  { name: "Dark Mode", enabled: true },
  { name: "Auto Save Results", enabled: true },
  { name: "Live Camera", enabled: false },
  { name: "Kathmandu Map Overlay", enabled: false },
];

export const notificationSettings = [
  { name: "Detection Completed", enabled: true },
  { name: "High Severity Alerts", enabled: true },
  { name: "Weekly Report", enabled: false },
  { name: "Dataset Upload Success", enabled: true },
];