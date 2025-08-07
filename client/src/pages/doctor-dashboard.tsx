import { motion } from "framer-motion";
import { Filter, Plus, Pill, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import PatientCard from "@/components/PatientCard";

const mockPatients = [
  {
    id: "P001",
    name: "Rajesh Kumar",
    age: 67,
    initials: "RK",
    status: "critical" as const,
    vitals: {
      bp: "165/95",
      hr: 92,
      spo2: 98,
      temp: 98.6
    },
    lastAlert: "High BP Alert",
    alertTime: "2 min ago",
    bgColor: "from-red-400 to-red-600"
  },
  {
    id: "P002",
    name: "Priya Sharma",
    age: 58,
    initials: "PS",
    status: "stable" as const,
    vitals: {
      bp: "120/80",
      hr: 78,
      spo2: 99,
      temp: 98.4
    },
    lastAlert: "All vitals normal",
    alertTime: "5 min ago",
    bgColor: "from-green-400 to-green-600"
  },
  {
    id: "P003",
    name: "Anita Gupta",
    age: 45,
    initials: "AG",
    status: "warning" as const,
    vitals: {
      bp: "135/85",
      hr: 82,
      spo2: 97,
      temp: 100.1
    },
    lastAlert: "Elevated readings",
    alertTime: "15 min ago",
    bgColor: "from-yellow-400 to-orange-500"
  }
];

export default function DoctorDashboard() {
  return (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          className="flex justify-between items-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <h1 className="font-poppins font-bold text-3xl text-gray-800">Doctor Dashboard</h1>
            <p className="text-gray-600 mt-2">Medical-grade patient monitoring and management</p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" className="glass-morphism hover:bg-blue-50" data-testid="button-filter-patients">
              <Filter className="w-4 h-4 mr-2" />
              Filter Patients
            </Button>
            <Button className="bg-vitals-primary hover:bg-blue-600" data-testid="button-add-patient">
              <Plus className="w-4 h-4 mr-2" />
              Add Patient
            </Button>
          </div>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          className="flex items-center space-x-1 bg-gray-100 rounded-xl p-1 mb-8 w-fit"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <button className="px-4 py-2 rounded-lg bg-white text-vitals-primary shadow-sm font-medium" data-testid="filter-all">
            All Patients
          </button>
          <button className="px-4 py-2 rounded-lg text-gray-600 hover:bg-white hover:shadow-sm transition-all" data-testid="filter-critical">
            Critical
          </button>
          <button className="px-4 py-2 rounded-lg text-gray-600 hover:bg-white hover:shadow-sm transition-all" data-testid="filter-alerts">
            Recent Alerts
          </button>
          <button className="px-4 py-2 rounded-lg text-gray-600 hover:bg-white hover:shadow-sm transition-all" data-testid="filter-discharged">
            Discharged
          </button>
        </motion.div>

        {/* Patient Cards Grid */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
          {mockPatients.map((patient, index) => (
            <motion.div
              key={patient.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <PatientCard patient={patient} />
            </motion.div>
          ))}
        </div>

        {/* Quick Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="glass-morphism-dark rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-vitals-primary mb-2">47</div>
            <div className="text-gray-600">Total Patients</div>
          </div>
          <div className="glass-morphism-dark rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-vitals-critical mb-2">3</div>
            <div className="text-gray-600">Critical Cases</div>
          </div>
          <div className="glass-morphism-dark rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-vitals-warning mb-2">8</div>
            <div className="text-gray-600">Monitoring</div>
          </div>
          <div className="glass-morphism-dark rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-vitals-healthy mb-2">36</div>
            <div className="text-gray-600">Stable</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
