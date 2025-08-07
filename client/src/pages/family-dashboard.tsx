import { motion } from "framer-motion";
import { ShoppingCart, Calendar, Shield, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import VitalsCard from "@/components/VitalsCard";

const familyMembers = [
  {
    id: "mom",
    name: "Mom",
    fullName: "Priya Sharma",
    age: 58,
    status: "healthy" as const,
    avatar: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
    vitals: {
      heartRate: { value: 78, emoji: "❤️", status: "Normal", color: "text-vitals-healthy" },
      bloodPressure: { value: "120/80", emoji: "🩸", status: "Optimal", color: "text-vitals-healthy" },
      oxygen: { value: "99%", emoji: "🫁", status: "Excellent", color: "text-vitals-healthy" },
      temperature: { value: "98.4°F", emoji: "🌡️", status: "Normal", color: "text-vitals-healthy" }
    }
  },
  {
    id: "dad",
    name: "Dad",
    fullName: "Rajesh Kumar",
    age: 62,
    status: "warning" as const,
    avatar: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
    vitals: {
      heartRate: { value: 95, emoji: "❤️", status: "Elevated", color: "text-vitals-warning" },
      bloodPressure: { value: "140/90", emoji: "🩸", status: "High", color: "text-vitals-warning" },
      oxygen: { value: "98%", emoji: "🫁", status: "Good", color: "text-vitals-healthy" },
      temperature: { value: "98.6°F", emoji: "🌡️", status: "Normal", color: "text-vitals-healthy" }
    }
  }
];

export default function FamilyDashboard() {
  return (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-vitals-card-bg to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          className="flex justify-between items-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <h1 className="font-poppins font-bold text-3xl text-gray-800">Family Health Dashboard</h1>
            <p className="text-gray-600 mt-2">Keep track of your loved ones' health with care and compassion</p>
          </div>
          <Link href="/emergency" data-testid="emergency-button">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button className="bg-vitals-critical text-white hover:bg-red-600 emergency-glow font-semibold px-6 py-3 rounded-xl">
                🆘 Emergency
              </Button>
            </motion.div>
          </Link>
        </motion.div>

        {/* Family Members Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {familyMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <VitalsCard member={member} />
            </motion.div>
          ))}
        </div>

        {/* Quick Access Cards */}
        <motion.div
          className="grid md:grid-cols-3 gap-6 mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {/* Upcoming Medicine */}
          <Link href="/pharmacy" data-testid="upcoming-medicine">
            <motion.div
              className="glass-morphism-dark rounded-2xl p-6 hover:shadow-xl transition-all cursor-pointer"
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center">
                  <div className="text-white text-2xl">💊</div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Upcoming Medicine</h3>
                  <p className="text-sm text-gray-500">2 reminders today</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center p-2 bg-white/50 rounded-lg">
                  <span className="text-sm">Dad - BP Medicine</span>
                  <span className="text-xs text-gray-500">8:00 PM</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-white/50 rounded-lg">
                  <span className="text-sm">Mom - Vitamin D</span>
                  <span className="text-xs text-gray-500">9:00 PM</span>
                </div>
              </div>
            </motion.div>
          </Link>

          {/* Health Tips */}
          <motion.div
            className="glass-morphism-dark rounded-2xl p-6 hover:shadow-xl transition-all cursor-pointer"
            whileHover={{ y: -5, scale: 1.02 }}
            data-testid="health-tips"
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center">
                <div className="text-white text-2xl">💡</div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Tip of the Day</h3>
                <p className="text-sm text-gray-500">Personalized advice</p>
              </div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <p className="text-sm text-blue-800">
                "Regular 30-minute walks can help reduce Dad's blood pressure naturally. Best time: early morning or evening."
              </p>
            </div>
          </motion.div>

          {/* Weekly Report */}
          <motion.div
            className="glass-morphism-dark rounded-2xl p-6 hover:shadow-xl transition-all cursor-pointer"
            whileHover={{ y: -5, scale: 1.02 }}
            data-testid="health-trends"
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center">
                <div className="text-white text-2xl">📈</div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Health Trends</h3>
                <p className="text-sm text-gray-500">Weekly summary</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Mom's BP</span>
                <span className="text-sm text-vitals-healthy">↓ 2% Better</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Dad's HR</span>
                <span className="text-sm text-vitals-warning">↑ 4% Monitor</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          className="glass-morphism-dark rounded-2xl p-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h3 className="font-poppins font-semibold text-xl text-gray-800 mb-6">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link href="/pharmacy" data-testid="action-order-medicine">
              <motion.button
                className="glass-morphism p-4 rounded-2xl hover:bg-blue-50 transition-all text-center w-full"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ShoppingCart className="w-8 h-8 text-green-500 mx-auto mb-2" />
                <div className="text-sm font-medium">Order Medicine</div>
              </motion.button>
            </Link>
            <motion.button
              className="glass-morphism p-4 rounded-2xl hover:bg-blue-50 transition-all text-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              data-testid="action-book-appointment"
            >
              <Calendar className="w-8 h-8 text-blue-500 mx-auto mb-2" />
              <div className="text-sm font-medium">Book Appointment</div>
            </motion.button>
            <motion.button
              className="glass-morphism p-4 rounded-2xl hover:bg-blue-50 transition-all text-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              data-testid="action-insurance-docs"
            >
              <Shield className="w-8 h-8 text-purple-500 mx-auto mb-2" />
              <div className="text-sm font-medium">Insurance Docs</div>
            </motion.button>
            <Link href="/ai-assistant" data-testid="action-ai-assistant">
              <motion.button
                className="glass-morphism p-4 rounded-2xl hover:bg-blue-50 transition-all text-center w-full"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <MessageCircle className="w-8 h-8 text-indigo-500 mx-auto mb-2" />
                <div className="text-sm font-medium">AI Assistant</div>
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
