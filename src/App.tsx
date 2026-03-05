import { useMemo, useRef, useState } from "react";
import {
  Calendar,
  Bell,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Copy,
  Columns3,
  Eye,
  Download,
  FileSpreadsheet,
  Fingerprint,
  Filter,
  Image as ImageIcon,
  LayoutDashboard,
  MapPin,
  Menu,
  MessageCircle,
  MessagesSquare,
  Printer,
  Plus,
  TriangleAlert,
  UserCheck,
  UserX,
  Wifi,
  WifiOff,
  Search,
  X,
  Wrench,
  SlidersHorizontal
} from "lucide-react";
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  CartesianGrid,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
  Cell
} from "recharts";
import { CircleMarker, MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

type NavItem = { id: string; label: string; group: string; icon?: any };
type Row = Record<string, string | number>;

type CollectionAsset = {
  id: string;
  name: string;
  total: number;
  scanned: number;
  notScanned: number;
  compliance: number;
  color: string;
};

const ZONES = ["Royapuram-5", "Thiru Vi Ka Nagar-6", "Beach"] as const;

const navItems: NavItem[] = [
  { id: "dashboard-overview", label: "Dashboard Overview", group: "Dashboard" },
  { id: "dashboard-assets", label: "Assets Dashboard", group: "Dashboard" },
  { id: "dashboard-attendance", label: "Attendance Dashboard", group: "Dashboard" },
  { id: "dashboard-grievances", label: "Grievances Dashboard", group: "Dashboard" },
  { id: "dashboard-collection", label: "Waste Collection Dashboard", group: "Dashboard" },
  { id: "dashboard-kpi", label: "KPI Dashboard", group: "Dashboard" },

  { id: "ops-complaints", label: "Citizen Grievances", group: "Operations" },
  { id: "ops-ie", label: "IE Complaints", group: "Operations" },
  { id: "ops-services", label: "Services", group: "Operations" },
  { id: "ops-feedback", label: "Feedback", group: "Operations" },
  { id: "ops-call", label: "Call Management", group: "Operations" },

  { id: "reports-attendance", label: "Attendance Reports", group: "MIS & Reports" },
  { id: "reports-complaint", label: "Complaint Analytics", group: "MIS & Reports" },
  { id: "reports-collection", label: "Collection Reports", group: "MIS & Reports" },
  { id: "reports-field", label: "Field Activity Reports", group: "MIS & Reports" },
  { id: "reports-kpi", label: "KPI Reports", group: "MIS & Reports" },

  { id: "master-asset", label: "Asset Master", group: "Masters" },
  { id: "master-employee", label: "Employee Master", group: "Masters" },
  { id: "master-attendance", label: "Shift & Attendance Master", group: "Masters" },
  { id: "master-grievance", label: "Grievance Category / SLA", group: "Masters" },
  { id: "master-route", label: "TSW Route Plan / Reference Location", group: "Masters" },

  { id: "monitoring", label: "Daily Monitoring & Hardware Live Status", group: "Monitoring" }
];
const stats = [
  { label: "Total Complaints", value: 12462, color: "#2563EB" },
  { label: "Pending", value: 1841, color: "#F59E0B" },
  { label: "Closed", value: 10621, color: "#10B981" },
  { label: "SLA Breach", value: 392, color: "#EF4444" }
];

const modeData = [
  { name: "App", value: 100, color: "#3B82F6" },
  { name: "Call", value: 500, color: "#10B981" },
  { name: "Web", value: 1500, color: "#F59E0B" },
  { name: "GCC", value: 3435, color: "#8B5CF6" }
];

const trendData = [
  { day: "Mon", complaints: 260, services: 420 },
  { day: "Tue", complaints: 392, services: 280 },
  { day: "Wed", complaints: 210, services: 310 },
  { day: "Thu", complaints: 369, services: 498 },
  { day: "Fri", complaints: 388, services: 255 },
  { day: "Sat", complaints: 351, services: 230 },
  { day: "Sun", complaints: 302, services: 210 }
];

const queueRows: Row[] = Array.from({ length: 64 }).map((_, i) => ({
  ID: 10000 + i,
  Zone: ZONES[i % ZONES.length],
  Ward: `Ward ${(i % 200) + 1}`,
  Type: i % 2 ? "Complaint" : "Service",
  Status: ["Pending", "In Progress", "Closed", "On Hold"][i % 4],
  SLA: i % 5 ? "Within SLA" : "Breached",
  Updated: `2026-03-${String((i % 28) + 1).padStart(2, "0")}`
}));

const attendanceMachines = [
  { label: "Total Machines", value: 70, tone: "#0ea5a4" },
  { label: "Active Machines", value: 61, tone: "#16a34a" },
  { label: "Offline Machines", value: 9, tone: "#ef4444" }
];

const employeeSummary = [
  { label: "Total Employees", value: 6136, tone: "#0ea5a4" },
  { label: "Present", value: 3112, tone: "#16a34a" },
  { label: "Absent", value: 3024, tone: "#ef4444" }
];

const shiftCards = [
  {
    title: "A Shift Summary",
    performance: 120,
    metrics: [
      { label: "Planned", value: 1819, tone: "#0ea5a4" },
      { label: "Present", value: 2345, tone: "#16a34a" },
      { label: "Absent", value: -526, tone: "#ef4444" }
    ]
  },
  {
    title: "General Shift Summary",
    performance: 0,
    metrics: [
      { label: "Planned", value: 0, tone: "#0ea5a4" },
      { label: "Present", value: 4, tone: "#16a34a" },
      { label: "Absent", value: -4, tone: "#ef4444" }
    ]
  },
  {
    title: "B Shift Summary",
    performance: 174,
    metrics: [
      { label: "Planned", value: 193, tone: "#0ea5a4" },
      { label: "Present", value: 285, tone: "#16a34a" },
      { label: "Absent", value: -92, tone: "#ef4444" }
    ]
  },
  {
    title: "C Shift Summary",
    performance: 0,
    metrics: [
      { label: "Planned", value: 455, tone: "#0ea5a4" },
      { label: "Present", value: 0, tone: "#16a34a" },
      { label: "Absent", value: 455, tone: "#ef4444" }
    ]
  }
];

const zoneExceptionData = [
  { zone: "Royapuram-5", shiftA: 7, shiftB: 3, shiftC: 1 },
  { zone: "Thiru Vi Ka Nagar-6", shiftA: 6, shiftB: 2, shiftC: 1 },
  { zone: "Beach", shiftA: 4, shiftB: 1, shiftC: 0 }
];

const zoneAttendanceData = [
  { zone: "Royapuram-5", planned: 2450, present: 1348, absent: 1102 },
  { zone: "Thiru Vi Ka Nagar-6", planned: 1210, present: 850, absent: 360 },
  { zone: "Beach", planned: 530, present: 400, absent: 130 }
];

const overallStatusData = [
  { name: "Present", value: 3112, color: "#10B981" }, // green
  { name: "Absent", value: 3024, color: "#EF4444" }   // red
];

const complaintSummary = [
  { label: "Total Complaints", value: 30, subA: "SLA Breach: 2", subB: "Non-SLA Breach: 28", tone: "#0ea5a4" },
  { label: "Closed Complaints", value: 28, subA: "SLA Breach: 2", subB: "Compliance: 86%", tone: "#22c55e" },
  { label: "Pending Complaints", value: 2, subA: "In Progress: 2", subB: "On Hold: 0", tone: "#ef4444" }
];

const serviceSummary = [
  { label: "Total Services", value: 0, subA: "SLA Breach: 0", subB: "Non-SLA Breach: 0", tone: "#0ea5a4" },
  { label: "Closed Services", value: 0, subA: "SLA Breach: 0", subB: "Compliance: 0%", tone: "#22c55e" },
  { label: "Pending Services", value: 0, subA: "In Progress: 0", subB: "On Hold: 0", tone: "#ef4444" }
];

const feedbackSummary = [
  { label: "Total Feedback", value: 0, tone: "#0ea5a4" },
  { label: "Excellent", value: 0, tone: "#16a34a" },
  { label: "Satisfied", value: 0, tone: "#22c55e" },
  { label: "Average", value: 0, tone: "#eab308" },
  { label: "Poor", value: 0, tone: "#ef4444" }
];

const modeOfComplaintsData = [
  { name: "GCC App", value: 24, color: "#60a5fa" },
  { name: "Web", value: 4, color: "#fda4af" },
  { name: "CC", value: 2, color: "#34d399" }
];

const overallByCategoryData = [
  { name: "BASIC", value: 17, color: "#c4b5fd" },
  { name: "SWM", value: 8, color: "#fdba74" },
  { name: "GREEN", value: 2, color: "#67e8f9" },
  { name: "DEATH OF STRAY", value: 2, color: "#f9a8d4" },
  { name: "BOUNDARY", value: 1, color: "#93c5fd" }
];

const pendingByCategoryData = [
  { name: "BASIC", value: 8, color: "#c4b5fd" },
  { name: "ANIMAL HUB", value: 4, color: "#2dd4bf" },
  { name: "BROKEN", value: 1, color: "#fda4af" },
  { name: "DEATH", value: 1, color: "#93c5fd" },
  { name: "DISPOSAL", value: 1, color: "#fdba74" }
];

const wardComplaintStatusData = [
  { ward: "51", complaints: 2 },
  { ward: "45", complaints: 1 },
  { ward: "76", complaints: 2 },
  { ward: "64", complaints: 1 },
  { ward: "74", complaints: 1 },
  { ward: "77", complaints: 2 },
  { ward: "88", complaints: 4 },
  { ward: "95", complaints: 1 },
  { ward: "24", complaints: 1 },
  { ward: "62", complaints: 1 },
  { ward: "56", complaints: 2 },
  { ward: "42", complaints: 1 }
];

const wardServiceStatusData = [
  { ward: "13", services: 1 },
  { ward: "17", services: 1 }
];

type OpsComplaintStatus = "SLA Breach" | "SLA Risk" | "In Progress" | "Closed" | "Open";

type OpsComplaint = {
  id: number;
  srNo: number;
  image: string;
  complaintNo: string;
  complainantContactNo: string;
  kpiCategory: string;
  issueType: string;
  description: string;
  zone: string;
  wardNo: string;
  location: string;
  complaintCreatedOn: string;
  complaintClosureOn: string;
  actualDuration: string;
  streetName: string;
  startTime: string;
  endTime: string;
  status: OpsComplaintStatus;
  closeTimeLocation: string;
  closingImage: string;
  actionRemarks: string;
  timeHint: string;
  branchTone: "breach" | "risk" | "progress" | "closed" | "open";
};

const opsComplaintImage = "/assets/logo.png";
const opsClosingImage = "/assets/logo.png";

const initialOpsComplaints: OpsComplaint[] = [
  {
    id: 1,
    srNo: 1,
    image: opsComplaintImage,
    complaintNo: "COMP/0000002157",
    complainantContactNo: "9632968094",
    kpiCategory: "6.1(a) Timely Street sweeping on daily basis Manual",
    issueType: "IMPROPER SWEEPING",
    description: "",
    zone: "Royapuram-5",
    wardNo: "56",
    location: "77/37, Savari Muthu St, Muthialpet, George Town, Chennai, Tamil Nadu 600001, India",
    complaintCreatedOn: "05-03-2026 12:50:39",
    complaintClosureOn: "05-03-2026 14:15:03",
    actualDuration: "1:25",
    streetName: "Sovarimuthu Street",
    startTime: "",
    endTime: "",
    status: "Closed",
    closeTimeLocation: "77/37, Savari Muthu St, Muthialpet, George Town, Chennai, Tamil Nadu 600001, India",
    closingImage: opsClosingImage,
    actionRemarks: "Complaint Cleared",
    timeHint: "Closed in 1h 25m",
    branchTone: "closed"
  },
  {
    id: 2,
    srNo: 2,
    image: opsComplaintImage,
    complaintNo: "CG-2026-001",
    complainantContactNo: "9876543210",
    kpiCategory: "6.2 Deployment of Manpower",
    issueType: "Garbage Collection",
    description: "Waste not lifted from corner bin point.",
    zone: "Royapuram-5",
    wardNo: "52",
    location: "Muthialpet Main Road, Chennai",
    complaintCreatedOn: "05-03-2026 09:20:11",
    complaintClosureOn: "",
    actualDuration: "",
    streetName: "Muthialpet Main Road",
    startTime: "05-03-2026 09:35:00",
    endTime: "",
    status: "SLA Breach",
    closeTimeLocation: "",
    closingImage: "",
    actionRemarks: "",
    timeHint: "Overdue by 2h",
    branchTone: "breach"
  },
  {
    id: 3,
    srNo: 3,
    image: opsComplaintImage,
    complaintNo: "CG-2026-002",
    complainantContactNo: "9000001234",
    kpiCategory: "7.1(a) Clearing of bins as per MIOP",
    issueType: "Overflowing Bin",
    description: "Bin overflow near market lane.",
    zone: "Thiru Vi Ka Nagar-6",
    wardNo: "45",
    location: "North Market Lane, Chennai",
    complaintCreatedOn: "05-03-2026 10:05:22",
    complaintClosureOn: "",
    actualDuration: "",
    streetName: "North Market Lane",
    startTime: "05-03-2026 10:18:00",
    endTime: "",
    status: "SLA Risk",
    closeTimeLocation: "",
    closingImage: "",
    actionRemarks: "",
    timeHint: "1h 30m remaining",
    branchTone: "risk"
  },
  {
    id: 4,
    srNo: 4,
    image: opsComplaintImage,
    complaintNo: "CG-2026-003",
    complainantContactNo: "9988776655",
    kpiCategory: "6.1(b) Mechanical sweeping",
    issueType: "Route Not Covered",
    description: "Mechanical sweeper missed street block.",
    zone: "Beach",
    wardNo: "77",
    location: "Savari Muthu St, Chennai",
    complaintCreatedOn: "05-03-2026 11:12:40",
    complaintClosureOn: "",
    actualDuration: "",
    streetName: "Savari Muthu St",
    startTime: "05-03-2026 11:24:00",
    endTime: "",
    status: "In Progress",
    closeTimeLocation: "",
    closingImage: "",
    actionRemarks: "",
    timeHint: "4h remaining",
    branchTone: "progress"
  },
  {
    id: 5,
    srNo: 5,
    image: opsComplaintImage,
    complaintNo: "CG-2026-004",
    complainantContactNo: "9345678901",
    kpiCategory: "9.1 Complaint redressal",
    issueType: "Not Attended",
    description: "Complaint not acknowledged.",
    zone: "Royapuram-5",
    wardNo: "64",
    location: "Basin Bridge Road, Chennai",
    complaintCreatedOn: "05-03-2026 08:14:30",
    complaintClosureOn: "05-03-2026 10:25:00",
    actualDuration: "2:10",
    streetName: "Basin Bridge Road",
    startTime: "05-03-2026 08:20:00",
    endTime: "05-03-2026 10:22:00",
    status: "Closed",
    closeTimeLocation: "Basin Bridge Road, Chennai",
    closingImage: opsClosingImage,
    actionRemarks: "Complaint closed after field visit",
    timeHint: "Closed",
    branchTone: "closed"
  },
  {
    id: 6,
    srNo: 6,
    image: opsComplaintImage,
    complaintNo: "CG-2026-005",
    complainantContactNo: "9384512345",
    kpiCategory: "5.2 Deployment of e-rickshaw",
    issueType: "Vehicle Delay",
    description: "Collection vehicle did not arrive on time.",
    zone: "Thiru Vi Ka Nagar-6",
    wardNo: "88",
    location: "Wall Tax Road, Chennai",
    complaintCreatedOn: "05-03-2026 12:05:51",
    complaintClosureOn: "",
    actualDuration: "",
    streetName: "Wall Tax Road",
    startTime: "",
    endTime: "",
    status: "Open",
    closeTimeLocation: "",
    closingImage: "",
    actionRemarks: "",
    timeHint: "6h remaining",
    branchTone: "open"
  }
];

const collectionAssets: CollectionAsset[] = [
  { id: "Bins", name: "RFID Tag 120L Bins", total: 5869, scanned: 3975, notScanned: 1294, compliance: 67, color: "#16a34a" },
  { id: "bov", name: "RFID Tag BOVs", total: 1672, scanned: 410, notScanned: 1262, compliance: 24, color: "#2563eb" },
  { id: "evehicle", name: "RFID Tag e-Vehicles", total: 1167, scanned: 750, notScanned: 417, compliance: 64, color: "#eab308" },
  { id: "compactor", name: "RFID Tag Compactors", total: 49, scanned: 14, notScanned: 35, compliance: 29, color: "#4f46e5" },
  { id: "tipper", name: "RFID Tag Tippers", total: 15, scanned: 9, notScanned: 6, compliance: 60, color: "#ef4444" },
  { id: "sweeper", name: "Mechanical Sweepers", total: 27, scanned: 10, notScanned: 17, compliance: 37, color: "#0ea5e9" },
  { id: "tricycle", name: "BOV vehicles", total: 26, scanned: 0, notScanned: 26, compliance: 0, color: "#14b8a6" },
  { id: "excavator", name: "Excavator Vehicles", total: 6, scanned: 1, notScanned: 5, compliance: 16, color: "#f97316" }
];

const collectionTimeline = [
  { zone: "Royapuram-5", Bins: 220, bov: 100, compactor: 6, tipper: 7 },
  { zone: "Thiru Vi Ka Nagar-6", Bins: 301, bov: 41, compactor: 11, tipper: 5 },
  { zone: "Beach", Bins: 38, bov: 58, compactor: 7, tipper: 3 }
];

const collectionHotspots: { lat: number; lng: number; asset: string; intensity: number }[] = [
  { lat: 13.091, lng: 80.287, asset: "Bins", intensity: 0.9 },
  { lat: 13.078, lng: 80.301, asset: "Bins", intensity: 0.7 },
  { lat: 13.065, lng: 80.245, asset: "bov", intensity: 0.5 },
  { lat: 13.11, lng: 80.267, asset: "compactor", intensity: 0.8 },
  { lat: 13.124, lng: 80.298, asset: "tipper", intensity: 0.6 },
  { lat: 13.048, lng: 80.272, asset: "tricycle", intensity: 0.4 }
];

const exceptionCategories = [
  { label: "D Shift A: Present", value: 9, color: "#22c55e" },
  { label: "D Shift B: Present", value: 3, color: "#ec4899" },
  { label: "D Shift C: Present", value: 4, color: "#a855f7" },
  { label: "Unidentified: Present", value: 7, color: "#f59e0b" }
];

const hrRows: Row[] = Array.from({ length: 48 }).map((_, i) => ({
  "Sr No": i + 1,
  Name: `Employee ${i + 1}`,
  "Emp Code": `EMP${2000 + i}`,
  Department: i % 2 ? "SWM" : "Operations",
  Designation: i % 3 ? "Sanitary Worker" : "Supervisor",
  Zone: ZONES[i % ZONES.length],
  Ward: `Ward ${(i % 200) + 1}`,
  "Emp Id": 50000 + i,
  Identity: i % 4 ? "Verified" : "Pending"
}));

const kpiHeadline = [
  { title: "KPI Parameters", value: 29, tone: "#2563eb" },
  { title: "On Target", value: 18, tone: "#10b981" },
  { title: "Need Attention", value: 8, tone: "#f59e0b" },
  { title: "Critical", value: 3, tone: "#ef4444" }
];

const kpiCore = [
  { name: "5.1 Manpower Deployment for Primary Collection", achieved: 83, target: 100, score: 8.3 },
  { name: "5.2 Deployment of BOVs as per MIOP", achieved: 76, target: 100, score: 7.6 },
  { name: "5.3A Household Coverage (Non TNUHDB)", achieved: 91, target: 100, score: 9.1 },
  { name: "5.3B Waste Collection from TNUHDB Area", achieved: 74, target: 100, score: 7.4 },
  { name: "5.4 Waste Collection from Market Areas", achieved: 79, target: 100, score: 7.9 },
  { name: "5.5 Supply of Segregated Waste to Decentralized Units", achieved: 68, target: 100, score: 6.8 },
  { name: "5.6 Horticultural Waste Collection", achieved: 85, target: 100, score: 8.5 },
  { name: "5.7 Domestic Hazardous Waste Deposition", achieved: 72, target: 100, score: 7.2 },
  { name: "5.8 Segregated Functional Bins in BoVs", achieved: 77, target: 100, score: 7.7 },
  { name: "5.9 Installation of Street Signage Boards", achieved: 66, target: 100, score: 6.6 }
];

const kpiOperations = [
  { name: "6.1A Manual Street Sweeping Daily", achieved: 88, target: 100, score: 8.8 },
  { name: "6.1B Mechanical Street Sweeping Daily", achieved: 71, target: 100, score: 7.1 },
  { name: "6.2 Minimum Manpower Deployment", achieved: 81, target: 100, score: 8.1 },
  { name: "6.3A Mechanical Sweeper Deployment", achieved: 63, target: 100, score: 6.3 },
  { name: "6.3B Other Vehicle Deployment", achieved: 74, target: 100, score: 7.4 },
  { name: "6.4 Deployment of Wheeled Bins & Equipment", achieved: 69, target: 100, score: 6.9 },
  { name: "6.5 Canal/Riverbank Waste Collection", achieved: 58, target: 100, score: 5.8 }
];

const kpiAsset = [
  { name: "7.1A Clearing of Bins as per MIOP", achieved: 90, target: 100, score: 9.0 },
  { name: "7.1B Bin Disinfection as per MIOP", achieved: 67, target: 100, score: 6.7 },
  { name: "7.2 Segregated Waste Transportation", achieved: 82, target: 100, score: 8.2 },
  { name: "7.3 Minimum Manpower Deployment", achieved: 76, target: 100, score: 7.6 },
  { name: "7.4 Functional Closed Bins Availability", achieved: 71, target: 100, score: 7.1 },
  { name: "7.5 Bin Replacement within 24h", achieved: 62, target: 100, score: 6.2 },
  { name: "7.6 Bin Washing as per MIOP", achieved: 65, target: 100, score: 6.5 },
  { name: "7.7 Top Cover for Secondary Vehicles", achieved: 78, target: 100, score: 7.8 },
  { name: "7.8 O&M of Static Compactors", achieved: 73, target: 100, score: 7.3 },
  { name: "7.9A Waste Supply to Centralized Facility", achieved: 84, target: 100, score: 8.4 },
  { name: "7.9B Waste Disposal to Dumpsite / SLF", achieved: 79, target: 100, score: 7.9 }
];

const kpiCompliance = [
  { name: "8.1 Submission of Reports as per MIOP", achieved: 92, target: 100, score: 9.2 },
  { name: "8.2A Minimum Manpower Provision", achieved: 86, target: 100, score: 8.6 },
  { name: "8.2B Minimum Infrastructure Provision", achieved: 81, target: 100, score: 8.1 },
  { name: "10.1 Legal Compliance", achieved: 95, target: 100, score: 9.5 },
  { name: "10.2A PPE Compliance for Manpower", achieved: 74, target: 100, score: 7.4 },
  { name: "10.2B PPE Safety Compliance", achieved: 77, target: 100, score: 7.7 },
  { name: "10.3 Non-Mixing of Waste Streams", achieved: 83, target: 100, score: 8.3 },
  { name: "10.4 Facility & System Inspections", achieved: 88, target: 100, score: 8.8 }
];

const kpiService = [
  { name: "9.1 Complaint Redressal within 6 Hours", achieved: 87, target: 100, score: 8.7 },
  { name: "9.2 Asset Complaint Resolution within 24 Hours", achieved: 79, target: 100, score: 7.9 },
  { name: "9.3 24x7 Call Centre (IVRS)", achieved: 93, target: 100, score: 9.3 }
];

const kpiAwareness = [
  { name: "11.1 IEC Activities as per Schedule", achieved: 72, target: 100, score: 7.2 },
  { name: "11.2 Door-to-Door Campaign Coverage", achieved: 68, target: 100, score: 6.8 },
  { name: "11.3 Household Segregation Achievement", achieved: 75, target: 100, score: 7.5 }
];

const attendanceMarkers: [number, number, string][] = [
  [13.082, 80.270, "Machine M-21"],
  [13.098, 80.284, "Machine M-08"],
  [13.065, 80.245, "Machine M-33"],
  [13.11, 80.295, "Machine M-44"],
  [13.13, 80.23, "Machine M-12"],
  [13.05, 80.29, "Machine M-60"]
];

type FaceDevice = {
  id: string;
  location: string;
  status: "online" | "offline";
  lastSync: string;
  scans: number;
};

const faceDetectionDevices: FaceDevice[] = [
  { id: "FD-001", location: "Main Gate", status: "online", lastSync: "2 min ago", scans: 156 },
  { id: "FD-002", location: "Zone 1 Office", status: "online", lastSync: "5 min ago", scans: 89 },
  { id: "FD-003", location: "Zone 2 Office", status: "offline", lastSync: "45 min ago", scans: 0 },
  { id: "FD-004", location: "Workshop", status: "online", lastSync: "1 min ago", scans: 45 }
];

type AttendanceStatus = "present" | "absent" | "late" | "leave" | "half-day";
type AttendanceRecord = {
  srNo: number;
  sysId: string;
  empCode: string;
  empName: string;
  designation: string;
  department: string;
  masterShift: string;
  actualShift: string;
  zone: string;
  ward: string;
  deviceId: string;
  kpiCategory: string;
  date: string;
  punchIn: string;
  punchOut: string;
  totalTime: string;
  status: AttendanceStatus;
};

const attendanceRows: AttendanceRecord[] = Array.from({ length: 50 }, (_, i) => ({
  srNo: i + 1,
  sysId: `SYS${1000 + i}`,
  empCode: `EMP${100 + i}`,
  empName: ["Rajesh Kumar", "Amit Singh", "Suresh Patel", "Mohammed Khan", "Ravi Sharma", "Priya Verma", "Ankit Gupta", "Vikram Yadav"][i % 8],
  designation: ["Supervisor", "Driver", "Sweeper", "Loader"][i % 4],
  department: ["Collection", "Sweeping", "Transportation", "Processing"][i % 4],
  masterShift: ["General", "A Shift", "B Shift", "C Shift"][i % 4],
  actualShift: ["General", "A Shift", "B Shift", "C Shift"][i % 4],
  zone: `Zone ${(i % 2) + 1}`,
  ward: `Ward ${(i % 20) + 1}`,
  deviceId: `FD-00${(i % 4) + 1}`,
  kpiCategory: ["5.1", "6.2", "6.3", "7.1"][i % 4],
  date: "2026-03-05",
  punchIn: `0${6 + (i % 3)}:${String((i * 7) % 60).padStart(2, "0")}`,
  punchOut: `${14 + (i % 4)}:${String((i * 11) % 60).padStart(2, "0")}`,
  totalTime: `${8 + (i % 2)}:${String((i * 13) % 60).padStart(2, "0")}`,
  status: (["present", "present", "present", "present", "present", "late", "absent", "leave"] as const)[i % 8]
}));

type AttendanceColumn = {
  key: keyof AttendanceRecord;
  label: string;
  width: number;
  sticky?: boolean;
};

const attendanceColumns: AttendanceColumn[] = [
  { key: "srNo", label: "Sr. No", width: 80, sticky: true },
  { key: "sysId", label: "Sys Id", width: 120, sticky: true },
  { key: "empCode", label: "Emp Code", width: 130, sticky: true },
  { key: "empName", label: "Emp Name", width: 170, sticky: true },
  { key: "designation", label: "Designation", width: 150 },
  { key: "department", label: "Department", width: 165 },
  { key: "masterShift", label: "Master Shift", width: 145 },
  { key: "actualShift", label: "Actual Shift", width: 145 },
  { key: "zone", label: "Zone", width: 120 },
  { key: "ward", label: "Ward", width: 120 },
  { key: "deviceId", label: "Device Id", width: 120 },
  { key: "kpiCategory", label: "KPI Category", width: 120 },
  { key: "date", label: "Date", width: 130 },
  { key: "punchIn", label: "Punch In", width: 110 },
  { key: "punchOut", label: "Punch Out", width: 110 },
  { key: "totalTime", label: "Total Time", width: 120 },
  { key: "status", label: "Status", width: 130 }
];

function exportCsv(data: Row[]) {
  const keys = Object.keys(data[0] ?? {});
  const csv = [keys.join(","), ...data.map((r) => keys.map((k) => String(r[k])).join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "dashboard-export.csv";
  a.click();
}

function DataGrid({ title, data = queueRows, searchPlaceholder }: { title: string; data?: Row[]; searchPlaceholder?: string }) {
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<string>(Object.keys(data[0] ?? {})[0] ?? "ID");
  const [asc, setAsc] = useState(false);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<number[]>([]);
  const pageSize = 10;

  const filtered = useMemo(
    () =>
      data
        .filter((r) => Object.values(r).some((v) => String(v).toLowerCase().includes(query.toLowerCase())))
        .sort((a, b) => {
          const av = String(a[sortKey]);
          const bv = String(b[sortKey]);
          return asc ? av.localeCompare(bv) : bv.localeCompare(av);
        }),
    [query, sortKey, asc, data]
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);
  const columns = Object.keys(data[0] ?? []);

  return (
    <div className="card">
      <div className="card-head">
        <h3>{title}</h3>
        <div className="row-actions">
          <button className="ghost" onClick={() => exportCsv(filtered)}>
            <Download size={16} /> Export
          </button>
        </div>
      </div>
      <div className="toolbar">
        <div className="searchbox">
          <Search size={16} />
          <input
            value={query}
            onChange={(e) => {
              setPage(1);
              setQuery(e.target.value);
            }}
            placeholder={searchPlaceholder ?? "Search by code, zone, ward, status..."}
          />
        </div>
        <button className="ghost">
          <Filter size={15} /> Advanced Filter
        </button>
        <button className="ghost" disabled={!selected.length}>
          Bulk Action ({selected.length})
        </button>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th />
              {columns.map((c) => (
                <th
                  key={c}
                  onClick={() => {
                    setAsc(sortKey === c ? !asc : true);
                    setSortKey(c);
                  }}
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paged.map((r) => {
              const id = Number(r.ID);
              return (
                <tr key={id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selected.includes(id)}
                      onChange={(e) =>
                        setSelected((s) => (e.target.checked ? [...s, id] : s.filter((x) => x !== id)))
                      }
                    />
                  </td>
                  {columns.map((c) => (
                    <td key={c}>{String(r[c])}</td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="pager">
        <span>
          {filtered.length} rows | page {page}/{totalPages}
        </span>
        <div>
          <button className="ghost" onClick={() => setPage(Math.max(1, page - 1))}>
            <ChevronLeft size={14} />
          </button>
          <button className="ghost" onClick={() => setPage(Math.min(totalPages, page + 1))}>
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

function DashboardPage() {
  const [selectedDevice, setSelectedDevice] = useState<string | null>(null);

  return (
    <>
      <div className="stats">
        {stats.map((s) => (
          <article key={s.label} className="stat-card">
            <p>{s.label}</p>
            <h2>{s.value.toLocaleString()}</h2>
            <span style={{ background: s.color }} />
          </article>
        ))}
      </div>
      <div className="grid-2">
        <div className="card">
  <div className="card-head">
    <h3>Weekly Zone Wise Complaint</h3>
  </div>

  <ResponsiveContainer width="100%" height={280}>
    <BarChart data={trendData}>

      <CartesianGrid strokeDasharray="3 3" />

      <XAxis dataKey="day" />
      <YAxis />

      <Tooltip />

      <Legend
        iconType="circle"
        verticalAlign="top"
        align="right"
        wrapperStyle={{ fontSize: "12px", paddingBottom: "10px" }}
      />

      <Bar
        dataKey="complaints"
        name="Z5 - Royapuram"
        fill="#2563EB"
        radius={[8, 8, 0, 0]}
      />

      <Bar
        dataKey="services"
        name="Z6 - Thiru Vi Ka Nagar"
        fill="#10B981"
        radius={[8, 8, 0, 0]}
      />

    </BarChart>
  </ResponsiveContainer>
</div>
        <div className="card">
  <div className="card-head">
    <h3>Mode of Complaints</h3>
  </div>

  <ResponsiveContainer width="100%" height={280}>
    <PieChart>

      <Pie
        data={modeData}
        dataKey="value"
        nameKey="name"
        innerRadius={65}
        outerRadius={100}
        paddingAngle={4}
        animationDuration={1000}
        label={({ percent = 0 }) => `${(percent * 100).toFixed(0)}%`}
      >
        {modeData.map((entry, index) => (
          <Cell
            key={`cell-${index}`}
            fill={entry.color}
            stroke="#fff"
            strokeWidth={2}
          />
        ))}
      </Pie>

      <Tooltip
        contentStyle={{
          borderRadius: "10px",
          border: "1px solid #e2e8f0",
          fontSize: "13px"
        }}
      />

    </PieChart>
  </ResponsiveContainer>

  {/* Modern Legend */}
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(2,1fr)",
      gap: "8px",
      marginTop: "10px"
    }}
  >
    {modeData.map((item) => (
      <div
        key={item.name}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          fontSize: "13px"
        }}
      >
        <div
          style={{
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            background: item.color
          }}
        />
        {item.name} <strong>{item.value.toLocaleString()}</strong>
      </div>
    ))}
  </div>

</div>
      </div>

      <div className="card">
        <div className="card-head">
          <h3>Face Detection Machine Summary</h3>
        </div>
        <div className="face-table-wrap">
          <table className="face-table">
            <thead>
              <tr>
                <th>Device ID</th>
                <th>Location</th>
                <th>Status</th>
                <th>Last Sync</th>
                <th className="num">Scans</th>
              </tr>
            </thead>
            <tbody>
              {faceDetectionDevices.map((device) => (
                <tr
                  key={device.id}
                  className={`${device.status === "offline" ? "offline-row" : ""} ${selectedDevice === device.id ? "selected-row" : ""}`}
                  onClick={() => setSelectedDevice(device.id)}
                >
                  <td className="device-id">{device.id}</td>
                  <td>{device.location}</td>
                  <td>
                    <span className={device.status === "online" ? "face-badge online" : "face-badge offline"}>
                      {device.status === "online" ? <Wifi size={13} /> : <WifiOff size={13} />}
                      {device.status}
                    </span>
                  </td>
                  <td>{device.lastSync}</td>
                  <td className="num scans">{device.scans}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="grid-2">
        <div className="card map-card">
          <div className="card-head">
            <h3>Live Field Map</h3>
          </div>
          <MapContainer center={[13.0827, 80.2707]} zoom={11} style={{ height: 280, borderRadius: 12 }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <Marker position={[13.08, 80.25]}>
              <Popup>Royapuram-5 - Pending: 73</Popup>
            </Marker>
            <Marker position={[13.12, 80.29]}>
              <Popup>Thiru Vi Ka Nagar-6 - Closed today: 52</Popup>
            </Marker>
          </MapContainer>
        </div>
        <div className="card">
          <div className="card-head">
            <h3>Smart Alerts</h3>
          </div>
          <div className="alerts">
            <div><Bell size={14} /> 12 wards crossed SLA breach threshold</div>
            <div><Bell size={14} /> 3 scanners inactive for 45+ minutes</div>
            <div><Bell size={14} /> Attendance dip in Royapuram-5 morning shift</div>
            <div><Bell size={14} /> Feedback score dropped below 80 in Beach</div>
          </div>
        </div>
      </div>
      <DataGrid title="Latest Operational Queue" />
    </>
  );
}

function AttendanceMiniCards({
  cards,
  icon
}: {
  cards: { label: string; value: number; tone: string }[];
  icon: "machine" | "employee";
}) {
  return (
    <div className="mini-cards">
      {cards.map((card) => (
        <div key={card.label} className="mini-card">
          <div className="mini-icon" style={{ borderColor: card.tone, color: card.tone }}>
            {icon === "machine" ? <Fingerprint size={16} /> : card.label.includes("Absent") ? <UserX size={16} /> : <UserCheck size={16} />}
          </div>
          <strong>{card.value.toLocaleString()}</strong>
          <span>{card.label}</span>
        </div>
      ))}
    </div>
  );
}

function AttendanceDashboardPage() {
  return (
    <>
      <div className="card">
        <div className="filters">
          <select>{ZONES.map((z) => <option key={z}>{z}</option>)}</select>
          <select><option>All Wards</option></select>
          <select><option>Shift: All</option></select>
          <button className="primary">Apply Filter</button>
        </div>
      </div>

      <div className="attendance-grid">
        <div className="card">
          <div className="card-head">
            <h3>Face Detection Machine Summary</h3>
          </div>
          <AttendanceMiniCards cards={attendanceMachines} icon="machine" />
        </div>

        <div className="card">
          <div className="card-head">
            <h3>Face Detection Machine Summary (Map)</h3>
          </div>
          <MapContainer center={[13.0827, 80.2707]} zoom={11} style={{ height: 330, borderRadius: 12 }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            {attendanceMarkers.map(([lat, lng, name]) => (
              <Marker key={name} position={[lat, lng]}>
                <Popup>{name}</Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        <div className="card">
          <div className="card-head">
            <h3>Overall Employee Summary</h3>
          </div>
          <AttendanceMiniCards cards={employeeSummary} icon="employee" />
        </div>

        <div className="card">
          <div className="card-head">
            <h3>Exception Attendance</h3>
          </div>
          <div className="exception-grid">
            {exceptionCategories.map((e) => (
              <article key={e.label}>
                <span style={{ background: e.color }} />
                <strong>{e.value}</strong>
                <p>{e.label}</p>
              </article>
            ))}
          </div>
        </div>

        {shiftCards.map((shift) => (
          <div className="card" key={shift.title}>
            <div className="card-head">
              <h3>
                {shift.title} <em>({shift.performance}% Performance)</em>
              </h3>
            </div>
            <AttendanceMiniCards cards={shift.metrics} icon="employee" />
          </div>
        ))}

        <div className="card">
          <div className="card-head">
            <h3>Zone Wise Exception Attendance</h3>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={zoneExceptionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="zone" angle={-25} textAnchor="end" height={70} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="shiftA" fill="#0ea5a4" radius={6} />
              <Bar dataKey="shiftB" fill="#16a34a" radius={6} />
              <Bar dataKey="shiftC" fill="#ef4444" radius={6} />
            </BarChart>
          </ResponsiveContainer>
        </div>

<div className="card">
  <div className="card-head">
    <h3>Overall Status</h3>
  </div>

  <ResponsiveContainer width="100%" height={280}>
    <PieChart>

      <Pie
        data={overallStatusData}
        dataKey="value"
        innerRadius={70}
        outerRadius={100}
        paddingAngle={4}
        animationDuration={1000}
        label={({ name, value }) => `${name}: ${value}`}
      >
        {overallStatusData.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={entry.color} />
        ))}
      </Pie>

      <Tooltip />

    </PieChart>
  </ResponsiveContainer>

  {/* Fixed Legend */}
  <div
    style={{
      display: "flex",
      justifyContent: "center",
      gap: "30px",
      marginTop: "10px"
    }}
  >
    {overallStatusData.map((item) => (
      <div
        key={item.name}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          fontSize: "14px",
          fontWeight: 500
        }}
      >
        <div
          style={{
            width: "12px",
            height: "12px",
            borderRadius: "50%",
            background: item.color
          }}
        />
        {item.name}: <strong>{item.value}</strong>
      </div>
    ))}
  </div>
</div>
        <div className="card full-width">
          <div className="card-head">
            <h3>Zone Wise Employee Attendance</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={zoneAttendanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="zone" angle={-25} textAnchor="end" height={70} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="planned" fill="#94a3b8" radius={6} />
              <Bar dataKey="present" fill="#10b981" radius={6} />
              <Bar dataKey="absent" fill="#ef4444" radius={6} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <DataGrid
        title="All HR Details"
        data={hrRows}
        searchPlaceholder="Search by employee name, code, zone, department..."
      />
    </>
  );
}

function SummaryTriplet({
  title,
  cards,
  icon
}: {
  title: string;
  cards: { label: string; value: number; subA: string; subB: string; tone: string }[];
  icon: "complaint" | "service";
}) {
  return (
    <div className="card">
      <div className="card-head">
        <h3>{title}</h3>
      </div>
      <div className="mini-cards">
        {cards.map((card) => (
          <article key={card.label} className="mini-card">
            <div className="mini-icon" style={{ borderColor: card.tone, color: card.tone }}>
              {icon === "complaint" ? <MessageCircle size={16} /> : <Wrench size={16} />}
            </div>
            <strong>{card.value}</strong>
            <span>{card.label}</span>
            <small>{card.subA}</small>
            <small>{card.subB}</small>
          </article>
        ))}
      </div>
    </div>
  );
}

function CitizenGrievanceDashboardPage() {
  return (
    <>
      <div className="card">
        <div className="filters">
          <select>{ZONES.map((z) => <option key={z}>{z}</option>)}</select>
          <select><option>All Wards</option></select>
          <select><option>Today</option></select>
          <button className="primary">Apply Filter</button>
        </div>
      </div>

      <SummaryTriplet title="Complaint Summary" cards={complaintSummary} icon="complaint" />
      <SummaryTriplet title="Service Summary" cards={serviceSummary} icon="service" />

      <div className="grid-2">
        <div className="card">
          <div className="card-head">
            <h3>Feedback Summary</h3>
          </div>
          <div className="feedback-grid">
            {feedbackSummary.map((f) => (
              <article key={f.label}>
                <div className="mini-icon" style={{ borderColor: f.tone, color: f.tone }}>
                  <CheckIcon tone={f.tone} />
                </div>
                <strong>{f.value}</strong>
                <span>{f.label}</span>
              </article>
            ))}
          </div>
        </div>
        <div className="card">
          <div className="card-head">
            <h3>Mode of Complaints</h3>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie dataKey="value" data={modeOfComplaintsData} innerRadius={68} outerRadius={96}>
                {modeOfComplaintsData.map((d) => (
                  <Cell key={d.name} fill={d.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-head">
            <h3>Overall Complaint Status By Category</h3>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie dataKey="value" data={overallByCategoryData} innerRadius={58} outerRadius={90}>
                {overallByCategoryData.map((d) => (
                  <Cell key={d.name} fill={d.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="card-head">
            <h3>Pending Complaint Status By Category</h3>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie dataKey="value" data={pendingByCategoryData} innerRadius={58} outerRadius={90}>
                {pendingByCategoryData.map((d) => (
                  <Cell key={d.name} fill={d.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
  <div className="card-head">
    <h3>Ward Wise Overall Complaints Status</h3>
  </div>

  <ResponsiveContainer width="100%" height={280}>
    <BarChart
      data={wardComplaintStatusData}
      margin={{ top: 20, right: 20, left: 0, bottom: 10 }}
    >

      <defs>
        <linearGradient id="normalBar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.9}/>
          <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.3}/>
        </linearGradient>

        <linearGradient id="highlightBar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="#f97316" stopOpacity={0.95}/>
          <stop offset="95%" stopColor="#ef4444" stopOpacity={0.7}/>
        </linearGradient>
      </defs>

      <CartesianGrid
        strokeDasharray="4 4"
        stroke="#e5e7eb"
        vertical={false}
      />

      <XAxis
        dataKey="ward"
        axisLine={false}
        tickLine={false}
        tick={{ fill: "#334155", fontSize: 12 }}
      />

      <YAxis
        axisLine={false}
        tickLine={false}
        tick={{ fill: "#334155", fontSize: 12 }}
      />

      <Tooltip
        cursor={{ fill: "rgba(148,163,184,0.15)" }}
        contentStyle={{
          borderRadius: "10px",
          border: "1px solid #e2e8f0",
          boxShadow: "0 10px 25px rgba(0,0,0,0.08)"
        }}
      />

      <Bar dataKey="complaints" radius={[8,8,0,0]} animationDuration={900}>
        {wardComplaintStatusData.map((entry, index) => {
          const maxValue = Math.max(...wardComplaintStatusData.map(d => d.complaints));
          const isMax = entry.complaints === maxValue;

          return (
            <Cell
              key={`cell-${index}`}
              fill={isMax ? "url(#highlightBar)" : "url(#normalBar)"}
            />
          );
        })}
      </Bar>

    </BarChart>
  </ResponsiveContainer>
</div>

      <div className="card">
        <div className="card-head">
          <h3>Ward Wise Overall Services Status</h3>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={wardServiceStatusData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="ward" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="services" fill="#06b6d4" radius={6} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}

function CheckIcon({ tone }: { tone: string }) {
  if (tone === "#ef4444") return <UserX size={16} />;
  if (tone === "#eab308") return <MessagesSquare size={16} />;
  return <UserCheck size={16} />;
}

function AssetSvg({ asset, color }: { asset: string; color: string }) {
  if (asset.includes("Bins")) {
    return (
      <svg viewBox="0 0 64 64" width="26" height="26" aria-hidden="true">
        <rect x="18" y="18" width="28" height="34" rx="4" fill={color} opacity="0.16" />
        <rect x="22" y="24" width="20" height="24" rx="3" stroke={color} strokeWidth="3" fill="none" />
        <rect x="20" y="14" width="24" height="6" rx="2" fill={color} />
      </svg>
    );
  }
  if (asset.includes("BOV")) {
    return (
      <svg viewBox="0 0 64 64" width="26" height="26" aria-hidden="true">
        <rect x="10" y="24" width="30" height="18" rx="4" fill={color} opacity="0.15" />
        <rect x="16" y="18" width="20" height="12" rx="2" stroke={color} strokeWidth="3" fill="none" />
        <circle cx="20" cy="45" r="4" fill={color} />
        <circle cx="36" cy="45" r="4" fill={color} />
      </svg>
    );
  }
  if (asset.includes("Compactor")) {
    return (
      <svg viewBox="0 0 64 64" width="26" height="26" aria-hidden="true">
        <rect x="8" y="26" width="24" height="14" rx="3" fill={color} opacity="0.15" />
        <rect x="28" y="22" width="20" height="18" rx="3" stroke={color} strokeWidth="3" fill="none" />
        <circle cx="19" cy="44" r="4" fill={color} />
        <circle cx="40" cy="44" r="4" fill={color} />
      </svg>
    );
  }
  if (asset.includes("tipper") || asset.includes("Tippers")) {
    return (
      <svg viewBox="0 0 64 64" width="26" height="26" aria-hidden="true">
        <polygon points="16,34 36,26 44,34 24,42" fill={color} opacity="0.2" />
        <rect x="12" y="30" width="16" height="12" rx="3" stroke={color} strokeWidth="3" fill="none" />
        <circle cx="20" cy="46" r="4" fill={color} />
        <circle cx="36" cy="46" r="4" fill={color} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" width="26" height="26" aria-hidden="true">
      <circle cx="22" cy="42" r="4" fill={color} />
      <circle cx="40" cy="42" r="4" fill={color} />
      <rect x="10" y="24" width="34" height="14" rx="3" stroke={color} strokeWidth="3" fill="none" />
      <rect x="38" y="20" width="12" height="10" rx="2" fill={color} opacity="0.2" />
    </svg>
  );
}

function WasteCollectionDashboardPage() {
  const [query, setQuery] = useState("");
  const [selectedAsset, setSelectedAsset] = useState<string>("Bins");
  const [zoneScope, setZoneScope] = useState<(typeof ZONES)[number]>(ZONES[0]);
  const [showOnlyNotScanned, setShowOnlyNotScanned] = useState(false);

  const visibleAssets = collectionAssets.filter((a) => {
    const byQuery = a.name.toLowerCase().includes(query.toLowerCase());
    const byFlag = showOnlyNotScanned ? a.notScanned > 0 : true;
    return byQuery && byFlag;
  });

  const totalCount = visibleAssets.reduce((s, a) => s + a.total, 0);

  return (
    <>
      <div className="card">
        <div className="filters">
          <select value={zoneScope} onChange={(e) => setZoneScope(e.target.value as (typeof ZONES)[number])}>
            {ZONES.map((z) => <option key={z}>{z}</option>)}
          </select>
          <input
            className="filter-input"
            placeholder="Search asset category..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <label className="toggle-row">
            <input type="checkbox" checked={showOnlyNotScanned} onChange={(e) => setShowOnlyNotScanned(e.target.checked)} />
            Show only not scanned
          </label>
          {/* <button className="primary">Search</button> */}
        </div>
      </div>

      <div className="card">
        <div className="card-head">
          <h3>Collection Summary By Asset Category</h3>
          <p className="subtle">Interactive cards: click any asset to update timeline and map highlights</p>
        </div>
        <div className="asset-grid">
          {visibleAssets.map((asset) => {
            const isActive = selectedAsset === asset.id;
            return (
              <button
                key={asset.id}
                className={isActive ? "asset-card active" : "asset-card"}
                onClick={() => setSelectedAsset(asset.id)}
              >
                <div className="asset-top">
                  <div className="asset-svg-wrap" style={{ borderColor: asset.color }}>
                    <AssetSvg asset={asset.name} color={asset.color} />
                  </div>
                  <span className="asset-count">{asset.total}</span>
                </div>
                <h4>{asset.name}</h4>
                <div className="linear-progress">
                  <div style={{ width: `${asset.compliance}%`, background: asset.color }} />
                </div>
                <div className="asset-meta">
                  <small>Scanned: {asset.scanned}</small>
                  <small>Not scanned: {asset.notScanned}</small>
                  <small>Compliance: {asset.compliance}%</small>
                </div>
              </button>
            );
          })}
        </div>
      </div>

<div className="card">
  <div className="card-head">
    <h3>Zone Wise Collection Timeline</h3>
    <span className="badge-soft">{zoneScope}</span>
  </div>

  <div style={{ display: "flex", gap: "8px", marginBottom: "12px", flexWrap: "wrap" }}>
    {["Bins", "bov", "compactor", "tipper"].map((key) => (
      <button
        key={key}
        onClick={() => setSelectedAsset(key)}
        style={{
          padding: "6px 12px",
          borderRadius: "6px",
          border: "none",
          cursor: "pointer",
          fontSize: "12px",
          background: selectedAsset === key ? "#2563eb" : "#f1f5f9",
          color: selectedAsset === key ? "#fff" : "#334155"
        }}
      >
        {key.toUpperCase()}
      </button>
    ))}
  </div>

  <ResponsiveContainer width="100%" height={300}>
    <LineChart data={collectionTimeline}>
      <CartesianGrid strokeDasharray="4 4" />
      <XAxis dataKey="zone" />
      <YAxis />
      <Tooltip />

      <Line
        key={selectedAsset}
        type="monotone"
        dataKey={selectedAsset}
        stroke="#2563eb"
        strokeWidth={4}
        dot={{ r: 5 }}
        animationDuration={1200}
      />

    </LineChart>
  </ResponsiveContainer>
</div>

      <div className="card">
        <div className="card-head">
          <h3>Metal Bin Collection Summary on Map</h3>
          <span className="badge-soft">Total Count: {totalCount.toLocaleString()}</span>
        </div>
        <MapContainer center={[13.0827, 80.2707]} zoom={11} style={{ height: 320, borderRadius: 12 }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {collectionHotspots
            .filter((m) => m.asset === selectedAsset || selectedAsset === "Bins")
            .map((m, idx) => (
              <CircleMarker
                key={`${m.asset}-${idx}`}
                center={[m.lat, m.lng]}
                radius={6 + m.intensity * 5}
                pathOptions={{
                  color: collectionAssets.find((a) => a.id === m.asset)?.color ?? "#2563eb",
                  fillOpacity: 0.35
                }}
              >
                <Popup>
                  {collectionAssets.find((a) => a.id === m.asset)?.name} hotspot
                  <br />
                  Intensity: {Math.round(m.intensity * 100)}%
                </Popup>
              </CircleMarker>
            ))}
        </MapContainer>
      </div>
    </>
  );
}

function KpiMetricCard({
  item
}: {
  item: { name: string; achieved: number; target: number; score: number };
}) {
  const ratio = Math.max(0, Math.min(100, Math.round((item.achieved / item.target) * 100)));
  const tone = ratio >= 85 ? "#10b981" : ratio >= 70 ? "#f59e0b" : "#ef4444";
  return (
    <article className="kpi-metric-card">
      <h4>{item.name}</h4>
      <div className="kpi-score-row">
        <strong>{item.score.toFixed(1)}</strong>
        <span>{ratio}%</span>
      </div>
      <div className="linear-progress">
        <div style={{ width: `${ratio}%`, background: tone }} />
      </div>
      <div className="kpi-meta">
        <small>Achieved: {item.achieved}</small>
        <small>Target: {item.target}</small>
      </div>
    </article>
  );
}

function KpiSection({
  title,
  items
}: {
  title: string;
  items: { name: string; achieved: number; target: number; score: number }[];
}) {
  const [zone, setZone] = useState<(typeof ZONES)[number]>(ZONES[0]);
  const [search, setSearch] = useState("");
  const visible = items.filter((i) => i.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="card">
      <div className="card-head">
        <h3>{title}</h3>
        <span className="badge-soft">{zone}</span>
      </div>
      <div className="kpi-toolbar">
        <select value={zone} onChange={(e) => setZone(e.target.value as (typeof ZONES)[number])}>
          {ZONES.map((z) => <option key={z}>{z}</option>)}
        </select>
        <input
          className="filter-input"
          placeholder="Search KPI..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="ghost">Reset</button>
      </div>
      <div className="kpi-grid">
        {visible.map((item) => <KpiMetricCard key={item.name} item={item} />)}
      </div>
    </div>
  );
}

function KpiDashboardPage() {
  return (
    <>
      <div className="stats">
        {kpiHeadline.map((s) => (
          <article key={s.title} className="stat-card">
            <p>{s.title}</p>
            <h2>{s.value}</h2>
            <span style={{ background: s.tone }} />
          </article>
        ))}
      </div>
      <KpiSection title="SWM Core KPI Summary" items={kpiCore} />
      <KpiSection title="Operations KPI Summary" items={kpiOperations} />
      <KpiSection title="Asset Deployment KPI Summary" items={kpiAsset} />
      <KpiSection title="Service & Compliance KPI Summary" items={kpiService} />
      <KpiSection title="Regulatory Compliance KPI Summary" items={kpiCompliance} />
      <KpiSection title="Awareness & IEC KPI Summary" items={kpiAwareness} />
    </>
  );
}

function OperationsIePage() {
  const [tab, setTab] = useState<"citizen" | "ie">("citizen");
  const [complaints, setComplaints] = useState<OpsComplaint[]>(initialOpsComplaints);
  const [selectedComplaint, setSelectedComplaint] = useState<OpsComplaint | null>(null);
  const [actionComplaint, setActionComplaint] = useState<OpsComplaint | null>(null);
  const [closingRemarks, setClosingRemarks] = useState("");
  const [closingImageUrl, setClosingImageUrl] = useState("");
  const [search, setSearch] = useState("");

  const filtered = useMemo(
    () =>
      complaints.filter((item) => {
        const q = search.toLowerCase();
        return (
          item.complaintNo.toLowerCase().includes(q) ||
          item.kpiCategory.toLowerCase().includes(q) ||
          item.zone.toLowerCase().includes(q) ||
          item.issueType.toLowerCase().includes(q) ||
          item.complainantContactNo.includes(q)
        );
      }),
    [complaints, search]
  );

  const counts = useMemo(() => {
    const total = complaints.length;
    const closed = complaints.filter((c) => c.status === "Closed").length;
    const pending = complaints.filter((c) => c.status === "In Progress" || c.status === "Open").length;
    const breach = complaints.filter((c) => c.status === "SLA Breach").length;
    return { total, closed, pending, breach };
  }, [complaints]);

  const badgeClass = (status: OpsComplaintStatus) => {
    if (status === "Closed") return "ops-status-badge success";
    if (status === "SLA Breach") return "ops-status-badge danger";
    if (status === "SLA Risk" || status === "In Progress") return "ops-status-badge warning";
    return "ops-status-badge neutral";
  };

  const closeComplaint = () => {
    if (!actionComplaint) return;
    const closeOn = new Date();
    const closeDate = `${String(closeOn.getDate()).padStart(2, "0")}-${String(closeOn.getMonth() + 1).padStart(2, "0")}-${closeOn.getFullYear()} ${String(closeOn.getHours()).padStart(2, "0")}:${String(closeOn.getMinutes()).padStart(2, "0")}:${String(closeOn.getSeconds()).padStart(2, "0")}`;
    setComplaints((prev) =>
      prev.map((item) =>
        item.id === actionComplaint.id
          ? {
              ...item,
              status: "Closed",
              complaintClosureOn: closeDate,
              actionRemarks: closingRemarks || "Complaint Cleared",
              closingImage: closingImageUrl || opsClosingImage,
              closeTimeLocation: item.location,
              timeHint: "Closed",
              branchTone: "closed"
            }
          : item
      )
    );
    setActionComplaint(null);
    setClosingRemarks("");
    setClosingImageUrl("");
  };

  return (
    <>
      <div className="ops-head-actions standalone">
        <button className="ghost"><Download size={15} /> Export</button>
        <button className="primary"><Plus size={15} /> New Complaint</button>
      </div>

      <div className="ops-tabs">
        <button
          className={tab === "citizen" ? "ops-tab active" : "ops-tab"}
          onClick={() => setTab("citizen")}
        >
          Citizen Complaints <span>{complaints.length}</span>
        </button>
        <button
          className={tab === "ie" ? "ops-tab active" : "ops-tab"}
          onClick={() => setTab("ie")}
        >
          <TriangleAlert size={14} /> IE Complaints <span>{Math.max(1, Math.floor(complaints.length / 2))}</span>
        </button>
      </div>

      <div className="card">
        <div className="ops-filter-grid">
          <select><option>All Zones</option></select>
          <select><option>All Wards</option></select>
          <input type="date" className="filter-input" />
          <input type="date" className="filter-input" />
          <select><option>All KPIs</option></select>
          <select><option>All Issues</option></select>
          <select><option>All Status</option></select>
          <div className="searchbox">
            <Search size={16} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search complaint no, name, KPI..."
            />
          </div>
        </div>
      </div>

      <div className="ops-summary">
        <article>
          <div className="ops-summary-icon blue"><Fingerprint size={18} /></div>
          <strong>{counts.total}</strong>
          <span>Total Complaints</span>
        </article>
        <article>
          <div className="ops-summary-icon green"><MessageCircle size={18} /></div>
          <strong>{counts.closed}</strong>
          <span>Closed</span>
        </article>
        <article>
          <div className="ops-summary-icon amber"><Clock3 size={18} /></div>
          <strong>{counts.pending}</strong>
          <span>Pending</span>
        </article>
        <article>
          <div className="ops-summary-icon red"><TriangleAlert size={18} /></div>
          <strong>{counts.breach}</strong>
          <span>SLA Breach</span>
        </article>
      </div>

      <div className="card ops-table-card">
        <div className="table-wrap">
          <table className="ops-table">
            <thead>
              <tr>
                <th>Sr. No</th>
                <th>Image</th>
                <th>Complaint No</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className={`ops-branch ${item.branchTone}`}>{item.srNo}</div>
                  </td>
                  <td>
                    <img src={item.image} alt={item.complaintNo} className="ops-thumb" />
                  </td>
                  <td>
                    <strong className="ops-id">{item.complaintNo}</strong>
                    <small><Clock3 size={12} /> {item.timeHint}</small>
                  </td>
                  <td><span className={badgeClass(item.status)}>{item.status}</span></td>
                  <td>
                    <div className="ops-row-actions">
                      <button className="ghost" onClick={() => setSelectedComplaint(item)}>
                        <Eye size={15} /> View
                      </button>
                      <button className="primary" onClick={() => setActionComplaint(item)}>Action</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedComplaint && (
        <section className="ops-fullscreen" role="dialog" aria-modal="true">
          <div className="ops-fullscreen-head">
            <div>
              <p>Operations &rarr; Citizen Complaints &rarr; View</p>
              <h3>Complaint Details</h3>
            </div>
            <button className="ghost icon-only" onClick={() => setSelectedComplaint(null)}><X size={16} /></button>
          </div>
          <div className="ops-fullscreen-subhead">
            <strong>{selectedComplaint.complaintNo}</strong>
            <span className={badgeClass(selectedComplaint.status)}>{selectedComplaint.status}</span>
          </div>
          <div className="ops-fullscreen-body">
            <div className="ops-details-grid">
              <p><b>Sr. No:</b> {selectedComplaint.srNo}</p>
              <p><b>Image:</b> Attached</p>
              <p><b>Complaint No:</b> {selectedComplaint.complaintNo}</p>
              <p><b>Complainant Contact No:</b> {selectedComplaint.complainantContactNo}</p>
              <p><b>KPI Category:</b> {selectedComplaint.kpiCategory}</p>
              <p><b>Issue Type:</b> {selectedComplaint.issueType}</p>
              <p><b>Description:</b> {selectedComplaint.description || "-"}</p>
              <p><b>Zone:</b> {selectedComplaint.zone}</p>
              <p><b>Ward No:</b> {selectedComplaint.wardNo}</p>
              <p><b>Location:</b> {selectedComplaint.location}</p>
              <p><b>Complaint Created On:</b> {selectedComplaint.complaintCreatedOn}</p>
              <p><b>Complaint Closure On:</b> {selectedComplaint.complaintClosureOn || "-"}</p>
              <p><b>Actual Duration(Hr:Min):</b> {selectedComplaint.actualDuration || "-"}</p>
              <p><b>Street Name:</b> {selectedComplaint.streetName || "-"}</p>
              <p><b>Start Time:</b> {selectedComplaint.startTime || "-"}</p>
              <p><b>End Time:</b> {selectedComplaint.endTime || "-"}</p>
              <p><b>Status:</b> {selectedComplaint.status}</p>
              <p><b>Close Time Location:</b> {selectedComplaint.closeTimeLocation || "-"}</p>
              <p><b>Closing Image:</b> {selectedComplaint.closingImage ? "Attached" : "-"}</p>
              <p><b>Action Remarks:</b> {selectedComplaint.actionRemarks || "-"}</p>
              <p><b>Action:</b> {selectedComplaint.status === "Closed" ? "Closed" : "Pending closure"}</p>
            </div>
            <div className="ops-image-stack">
              <div>
                <h4>Complaint Image</h4>
                <img src={selectedComplaint.image} alt="Complaint" />
              </div>
              <div>
                <h4>Closing Image</h4>
                {selectedComplaint.closingImage ? (
                  <img src={selectedComplaint.closingImage} alt="Closing" />
                ) : (
                  <div className="ops-empty-image"><ImageIcon size={18} /> Not closed yet</div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {actionComplaint && (
        <div className="ops-drawer-backdrop" onClick={() => setActionComplaint(null)}>
          <aside className="ops-drawer action" onClick={(e) => e.stopPropagation()}>
            <div className="ops-drawer-head">
              <h3>Complaint Closing</h3>
              <button className="ghost icon-only" onClick={() => setActionComplaint(null)}><X size={16} /></button>
            </div>
            <div className="ops-drawer-subhead">
              <strong>{actionComplaint.complaintNo}</strong>
              <span className={badgeClass(actionComplaint.status)}>{actionComplaint.status}</span>
            </div>
            <div className="ops-details-grid compact">
              <p><b>KPI Category:</b> {actionComplaint.kpiCategory}</p>
              <p><b>Issue Type:</b> {actionComplaint.issueType}</p>
              <p><b>Zone:</b> {actionComplaint.zone}</p>
              <p><b>Ward:</b> {actionComplaint.wardNo}</p>
            </div>
            <label className="ops-field">
              <span>Closing Image URL</span>
              <input
                value={closingImageUrl}
                onChange={(e) => setClosingImageUrl(e.target.value)}
                placeholder="Paste image URL or keep default"
              />
            </label>
            <label className="ops-field">
              <span>Action Remarks</span>
              <textarea
                value={closingRemarks}
                onChange={(e) => setClosingRemarks(e.target.value)}
                placeholder="Write complaint closure remarks"
                rows={4}
              />
            </label>
            <div className="ops-preview">
              <p>Preview</p>
              <img src={closingImageUrl || opsClosingImage} alt="Closing preview" />
            </div>
            <div className="ops-drawer-footer">
              <button className="ghost" onClick={() => setActionComplaint(null)}>Cancel</button>
              <button className="primary" onClick={closeComplaint}>
                <Calendar size={15} /> Mark As Closed
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

function AttendanceReportsPage() {
  const [status, setStatus] = useState("all");
  const [zone, setZone] = useState("all");
  const [query, setQuery] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [sortColumn, setSortColumn] = useState<keyof AttendanceRecord>("srNo");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [visibleColumns, setVisibleColumns] = useState<(keyof AttendanceRecord)[]>(
    attendanceColumns.map((c) => c.key)
  );
  const [showColumns, setShowColumns] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedImage, setCopiedImage] = useState(false);
  const columnMenuRef = useRef<HTMLDivElement | null>(null);

  const filteredRows = useMemo(() => {
    return attendanceRows
      .filter((row) => {
        const byStatus = status === "all" ? true : row.status === status;
        const byZone = zone === "all" ? true : row.zone.toLowerCase() === zone.toLowerCase();
        const bySearch =
          query.trim() === ""
            ? true
            : `${row.empName} ${row.empCode} ${row.sysId}`.toLowerCase().includes(query.toLowerCase());
        const byFrom = fromDate ? row.date >= fromDate : true;
        const byTo = toDate ? row.date <= toDate : true;
        return byStatus && byZone && bySearch && byFrom && byTo;
      })
      .sort((a, b) => {
        const av = String(a[sortColumn]);
        const bv = String(b[sortColumn]);
        return sortDirection === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
      });
  }, [status, zone, query, fromDate, toDate, sortColumn, sortDirection]);

  const handleSort = (column: keyof AttendanceRecord) => {
    if (sortColumn === column) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
      return;
    }
    setSortColumn(column);
    setSortDirection("asc");
  };

  const stickyLeft = (key: keyof AttendanceRecord) => {
    let left = 0;
    for (const col of attendanceColumns) {
      if (col.key === key) return left;
      if (col.sticky) left += col.width;
    }
    return left;
  };

  const toggleColumn = (key: keyof AttendanceRecord) => {
    const col = attendanceColumns.find((c) => c.key === key);
    if (col?.sticky) return;
    setVisibleColumns((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const exportAttendanceCsv = () => {
    const cols = attendanceColumns.filter((c) => visibleColumns.includes(c.key));
    const keys = cols.map((c) => c.key);
    const csv = [
      cols.map((c) => c.label).join(","),
      ...filteredRows.map((r) => keys.map((k) => JSON.stringify(String(r[k]))).join(","))
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "attendance-report.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const handleCopy = () => {
    const cols = attendanceColumns.filter((c) => visibleColumns.includes(c.key));
    const text = filteredRows
      .map((row) => cols.map((c) => String(row[c.key])).join("\t"))
      .join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  const handleCopyAsImage = () => {
    const cols = attendanceColumns.filter((c) => visibleColumns.includes(c.key));
    const text = [
      cols.map((c) => c.label).join("\t"),
      ...filteredRows.slice(0, 12).map((row) => cols.map((c) => String(row[c.key])).join("\t"))
    ].join("\n");
    navigator.clipboard.writeText(text);
    setCopiedImage(true);
    setTimeout(() => setCopiedImage(false), 1200);
  };

  const statusBadge = (value: AttendanceStatus) => {
    if (value === "present") return <span className="att-status present">Present</span>;
    if (value === "absent") return <span className="att-status absent">Absent</span>;
    if (value === "late") return <span className="att-status late">Late</span>;
    if (value === "leave") return <span className="att-status leave">Leave</span>;
    return <span className="att-status half">Half Day</span>;
  };

  const summary = useMemo(() => {
    const total = filteredRows.length;
    const present = filteredRows.filter((r) => r.status === "present").length;
    const absent = filteredRows.filter((r) => r.status === "absent").length;
    const late = filteredRows.filter((r) => r.status === "late").length;
    const leave = filteredRows.filter((r) => r.status === "leave").length;
    return { total, present, absent, late, leave };
  }, [filteredRows]);

  return (
    <>
      <div className="att-head-actions">
        <button className="primary"><FileSpreadsheet size={16} /> Generate Report</button>
      </div>

      <div className="card">
        <div className="att-filter-row">
          <div className="att-filter-label"><Filter size={16} /> Filters</div>
          <input type="date" className="filter-input" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
          <input type="date" className="filter-input" value={toDate} onChange={(e) => setToDate(e.target.value)} />
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">All Status</option>
            <option value="present">Present</option>
            <option value="absent">Absent</option>
            <option value="late">Late</option>
            <option value="leave">Leave</option>
            <option value="half-day">Half Day</option>
          </select>
          <select value={zone} onChange={(e) => setZone(e.target.value)}>
            <option value="all">All Zones</option>
            <option value="Zone 1">Zone 1</option>
            <option value="Zone 2">Zone 2</option>
          </select>
          <div className="searchbox">
            <Search size={16} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or code..." />
          </div>
          <button className="ghost">More <ChevronDown size={15} /></button>
        </div>
      </div>

      <div className="card att-summary-strip">
        <article><strong>{summary.total}</strong><span>Total Records</span></article>
        <article><strong className="good">{summary.present}</strong><span>Present</span></article>
        <article><strong className="bad">{summary.absent}</strong><span>Absent</span></article>
        <article><strong className="warn">{summary.late}</strong><span>Late</span></article>
        <article><strong className="muted">{summary.leave}</strong><span>On Leave</span></article>
      </div>

      <div className="card att-table-card">
        <div className="att-table-top">
          <div>Showing <b>{filteredRows.length}</b> records</div>
          <div className="att-table-actions">
            <div className="column-menu-wrap" ref={columnMenuRef}>
              <button className="ghost" onClick={() => setShowColumns((v) => !v)}><Columns3 size={15} /> Columns</button>
              {showColumns && (
                <div className="column-menu">
                  {attendanceColumns.map((col) => (
                    <label key={col.key} className={col.sticky ? "disabled" : ""}>
                      <input
                        type="checkbox"
                        checked={visibleColumns.includes(col.key)}
                        disabled={Boolean(col.sticky)}
                        onChange={() => toggleColumn(col.key)}
                      />
                      {col.label}
                    </label>
                  ))}
                </div>
              )}
            </div>
            <button className="ghost" onClick={handleCopyAsImage}>
              {copiedImage ? <Check size={15} /> : <ImageIcon size={15} />}
              {copiedImage ? "Copied!" : "Copy as Image"}
            </button>
            <button className="ghost" onClick={handleCopy}>
              {copied ? <Check size={15} /> : <Copy size={15} />}
              {copied ? "Copied!" : "Copy"}
            </button>
            <button className="ghost" onClick={exportAttendanceCsv}><Download size={15} /> Export</button>
            <button className="ghost" onClick={() => window.print()}><Printer size={15} /> Print</button>
          </div>
        </div>
        <div className="att-table-wrap">
          <table className="att-table">
            <thead>
              <tr>
                {attendanceColumns
                  .filter((col) => visibleColumns.includes(col.key))
                  .map((col) => (
                    <th
                      key={col.key}
                      onClick={() => handleSort(col.key)}
                      className={col.sticky ? "sticky-col" : ""}
                      style={col.sticky ? { left: stickyLeft(col.key), minWidth: col.width, width: col.width } : { minWidth: col.width, width: col.width }}
                    >
                      <span>{col.label}</span>
                      {sortColumn === col.key ? (sortDirection === "asc" ? " ▲" : " ▼") : ""}
                    </th>
                  ))}
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((record) => (
                <tr key={record.sysId}>
                  {attendanceColumns
                    .filter((col) => visibleColumns.includes(col.key))
                    .map((col) => (
                      <td
                        key={col.key}
                        className={col.sticky ? "sticky-col" : ""}
                        style={col.sticky ? { left: stickyLeft(col.key), minWidth: col.width, width: col.width } : { minWidth: col.width, width: col.width }}
                      >
                        {col.key === "status"
                          ? statusBadge(record.status)
                          : col.key === "actualShift"
                            ? <span className="shift-pill">{record.actualShift}</span>
                            : String(record[col.key])}
                      </td>
                    ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function ModulePage({ title }: { title: string }) {
  return (
    <>
      <div className="grid-2">
        <div className="card">
          <div className="card-head">
            <h3>{title} - Filters</h3>
          </div>
          <div className="filters">
            <select>{ZONES.map((z) => <option key={z}>{z}</option>)}</select>
            <select><option>All Wards</option></select>
            <select><option>Last 7 Days</option></select>
            <button className="primary">Apply</button>
          </div>
        </div>
        <div className="card">
          <div className="card-head">
            <h3>{title} - KPI Snapshot</h3>
          </div>
          <div className="snapshot">
            <div><strong>1,842</strong><span>Total</span></div>
            <div><strong>327</strong><span>Pending</span></div>
            <div><strong>81%</strong><span>Compliance</span></div>
            <div><strong>93</strong><span>Critical Alerts</span></div>
          </div>
        </div>
      </div>
      <DataGrid title={`${title} Data Table`} />
    </>
  );
}

const groupIcons: Record<string, any> = {
  Dashboard: LayoutDashboard,
  Operations: Wrench,
  "MIS & Reports": MessagesSquare,
  Masters: SlidersHorizontal,
  Monitoring: MapPin
};

export default function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [active, setActive] = useState("dashboard-overview");
  const [globalSearch, setGlobalSearch] = useState("");
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    Dashboard: true,
    Operations: true,
    "MIS & Reports": true,
    Masters: false,
    Monitoring: false
  });

  const groups = Array.from(new Set(navItems.map((n) => n.group)));
  const activeItem = navItems.find((n) => n.id === active);
  const activeLabel = activeItem?.label ?? "Dashboard Overview";

  const sectionHeading = useMemo(() => {
    if (active === "ops-complaints") {
      return { breadcrumb: "Operations -> Citizen Complaints", title: "Citizen Grievances" };
    }
    if (active === "ops-ie") {
      return { breadcrumb: "Operations -> IE Complaints", title: "IE Complaints" };
    }
    return {
      breadcrumb: `${activeItem?.group ?? "Dashboard"} -> ${activeItem?.label ?? "Dashboard Overview"}`,
      title: activeItem?.label ?? "Dashboard Overview"
    };
  }, [active, activeItem]);

  return (
    <div className="app">
      <aside className={collapsed ? "sidebar collapsed" : "sidebar"}>
        <div className="brand">
        <img
          src="/assets/logo.png"
          alt="Company Logo"
          className="brand-logo"
        />
        {!collapsed && <span>Chennai Enviro</span>}
      </div>
        <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)}>
          <Menu size={16} />
        </button>
        {groups.map((g) => {
  const Icon = groupIcons[g];

  return (
    <section key={g}>
      <button
        className="group-btn"
        onClick={() => setOpenGroups((v) => ({ ...v, [g]: !v[g] }))}
      >
        <div className="group-title">
          {Icon && <Icon size={18} />}
          {!collapsed && <span>{g}</span>}
        </div>

        {!collapsed && (
          <ChevronDown size={14} className={openGroups[g] ? "rot" : ""} />
        )}
      </button>

      {!collapsed && openGroups[g] && (
        <div className="links">
          {navItems
            .filter((n) => n.group === g)
            .map((n) => (
              <button
                key={n.id}
                className={active === n.id ? "link active" : "link"}
                onClick={() => setActive(n.id)}
              >
                {n.label}
              </button>
            ))}
        </div>
      )}
    </section>
  );
})}
      </aside>
      <main className="main">
        <header className="global-nav">
          <div className="global-nav-search">
            <Search size={18} />
            <input
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              placeholder="Search complaints, employees, assets..."
            />
            <span className="global-nav-shortcut">K</span>
          </div>
          <button className="primary global-nav-add"><Plus size={18} /></button>
          <div className="global-nav-right">
            <button className="ghost global-bell">
              <Bell size={18} />
              <span>3</span>
            </button>
            <div className="global-profile">
              <div className="global-avatar">RK</div>
              <div>
                <strong>XYZ</strong>
                <p>Supervisor</p>
              </div>
            </div>
          </div>
        </header>
        <div className="ops-hero">
          <div>
            <p className="ops-breadcrumb">{sectionHeading.breadcrumb}</p>
            <h2>{sectionHeading.title}</h2>
          </div>
        </div>
        {active === "dashboard-overview" && <DashboardPage />}
        {active === "dashboard-attendance" && <AttendanceDashboardPage />}
        {active === "dashboard-grievances" && <CitizenGrievanceDashboardPage />}
        {active === "dashboard-collection" && <WasteCollectionDashboardPage />}
        {active === "dashboard-kpi" && <KpiDashboardPage />}
        {active === "reports-attendance" && <AttendanceReportsPage />}
        {(active === "ops-ie" || active === "ops-complaints") && <OperationsIePage />}
        {active !== "dashboard-overview" &&
          active !== "dashboard-attendance" &&
          active !== "dashboard-grievances" &&
          active !== "dashboard-collection" &&
          active !== "dashboard-kpi" &&
          active !== "reports-attendance" &&
          active !== "ops-ie" &&
          active !== "ops-complaints" && <ModulePage title={activeLabel} />}
      </main>
    </div>
  );
}
