import { motion } from "framer-motion";
import { Link } from "wouter";
import { Play, ShieldCheck, Users, Star, Activity, Bell, Monitor, Brain, Pill, PhoneCall, Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import FloatingDashboard from "@/components/FloatingDashboard";

export default function Home() {
  const features = [
    {
      icon: Activity,
      title: "🩺 Real-Time Vitals Monitoring",
      description: "Monitor HR, BP, SpO₂, Temperature, RR, and CO for multiple family members. Connects with iHealth, Dozee, Omron, and Wellue devices.",
      link: "/vitals",
      gradient: "from-vitals-healthy to-green-600"
    },
    {
      icon: Bell,
      title: "🚨 Smart Alerts + Escalation",
      description: "Classify abnormal readings, notify family and clinic instantly. Emergency triggers with WhatsApp, SMS, and in-app notifications.",
      link: "/alerts",
      gradient: "from-vitals-warning to-orange-500"
    },
    {
      icon: Monitor,
      title: "📊 Dual Dashboards",
      description: "Medical-grade doctor dashboard for professionals and empathetic family dashboard for caregivers. Tailored experiences for every user.",
      link: "/doctor-dashboard",
      gradient: "from-vitals-primary to-blue-600"
    },
    {
      icon: Brain,
      title: "🧠 AI Health Assistant",
      description: "Multilingual support in Telugu, Hindi, English. Voice/text symptom analysis, medicine suggestions, and critical sign escalation.",
      link: "/ai-assistant",
      gradient: "from-purple-500 to-purple-600"
    },
    {
      icon: Pill,
      title: "📦 ePharmacy Shop",
      description: "Browse medications with filters, add to cart, and checkout seamlessly. Integrated with 1mg and PharmEasy for reliable delivery.",
      link: "/pharmacy",
      gradient: "from-green-500 to-emerald-600"
    },
    {
      icon: PhoneCall,
      title: "🆘 Emergency System",
      description: "1-click GPS + health snapshot to family. 3-tap alerts ambulance, clinic, and all caretakers. Always accessible SOS button.",
      link: "/emergency",
      gradient: "from-vitals-critical to-red-600"
    }
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      location: "Bangalore, Karnataka",
      quote: "VitalsBridge helped me save my father's life. The alert came at 2 AM when his blood pressure spiked, and we rushed to the hospital in time.",
      avatar: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300"
    },
    {
      name: "Dr. Rajesh Kumar",
      location: "Mumbai, Maharashtra",
      quote: "As a doctor, I appreciate the medical-grade accuracy. It's like having a 24/7 monitoring system for all my patients.",
      avatar: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300"
    },
    {
      name: "Anita Gupta",
      location: "Delhi, NCR",
      quote: "Managing my elderly parents' health from Delhi was impossible until VitalsBridge. Now I sleep peacefully knowing they're monitored.",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300"
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center hero-gradient overflow-hidden">
        {/* Floating Background Elements */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-20 left-10 w-20 h-20 bg-vitals-primary/10 rounded-full"
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute top-40 right-20 w-16 h-16 bg-vitals-healthy/10 rounded-full"
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />
          <motion.div
            className="absolute bottom-40 left-1/4 w-12 h-12 bg-vitals-warning/10 rounded-full"
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          />
          <motion.div
            className="absolute bottom-20 right-1/3 w-24 h-24 bg-vitals-primary/5 rounded-full"
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              className="text-center lg:text-left space-y-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="space-y-4">
                <h1 className="font-poppins font-bold text-5xl lg:text-6xl text-gray-800 leading-tight">
                  Peace of Health for Every{" "}
                  <span className="text-vitals-primary relative">
                    Heartbeat
                    <motion.div
                      className="absolute -top-2 -right-2 w-4 h-4 bg-vitals-critical rounded-full"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  </span>
                  {" "}You Care About
                </h1>
                <p className="text-xl text-gray-600 font-inter leading-relaxed">
                  Track real-time vitals, alerts, medications, consultations, and insurance — anywhere.
                  Making preventive care visible, accessible, and human.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/family-dashboard" data-testid="button-start-trial">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button className="bg-vitals-primary text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-600 transition-all shadow-lg hover:shadow-xl">
                      Start Free Trial
                    </Button>
                  </motion.div>
                </Link>
                <Button
                  variant="ghost"
                  className="glass-morphism text-vitals-primary px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all shadow-lg"
                  data-testid="button-watch-demo"
                >
                  <Play className="w-5 h-5 inline mr-2" />
                  Watch How It Works
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center justify-center lg:justify-start space-x-6 text-sm text-gray-500">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-vitals-healthy" />
                  <span>HIPAA Compliant</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-vitals-primary" />
                  <span>10,000+ Families</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="w-4 h-4 text-vitals-warning" />
                  <span>4.9/5 Rating</span>
                </div>
              </div>
            </motion.div>

            {/* Right Content - Floating Dashboard */}
            <FloatingDashboard />
          </div>
        </div>
      </section>

      {/* Core Features Section */}
      <section className="py-20 bg-gradient-to-b from-white to-vitals-card-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-poppins font-bold text-4xl text-gray-800 mb-4">Complete Health Ecosystem</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to monitor, manage, and maintain your family's health in one unified platform
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Link href={feature.link} data-testid={`feature-${feature.title.toLowerCase().replace(/[^a-z0-9]/g, '')}`}>
                  <motion.div
                    className={`glass-morphism-dark rounded-3xl p-8 hover:shadow-xl transition-all cursor-pointer h-full ${
                      feature.title.includes("Emergency") ? "emergency-glow" : ""
                    }`}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-6`}>
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-poppins font-semibold text-xl text-gray-800 mb-4">{feature.title}</h3>
                    <p className="text-gray-600 mb-6">{feature.description}</p>
                    <div className="flex items-center text-vitals-primary font-medium hover:text-blue-600">
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-poppins font-bold text-4xl text-gray-800 mb-4">Trusted by Families Across India</h2>
            <p className="text-xl text-gray-600">Real stories from families who found peace of mind with VitalsBridge</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                className="glass-morphism-dark rounded-3xl p-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-20 h-20 rounded-full mx-auto mb-6 object-cover"
                />
                <blockquote className="text-gray-600 mb-6 italic">"{testimonial.quote}"</blockquote>
                <div className="text-center">
                  <div className="font-semibold text-gray-800">{testimonial.name}</div>
                  <div className="text-gray-500">{testimonial.location}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview Section */}
      <section className="py-20 bg-gradient-to-b from-vitals-card-bg to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-poppins font-bold text-4xl text-gray-800 mb-4">Choose Your Health Plan</h2>
            <p className="text-xl text-gray-600 mb-8">Transparent pricing for every family size</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Basic Plan */}
            <motion.div
              className="glass-morphism-dark rounded-3xl p-8 border-2 border-transparent hover:border-vitals-primary/20 transition-all"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="text-center mb-8">
                <h3 className="font-poppins font-bold text-2xl text-gray-800 mb-2">Basic Plan</h3>
                <div className="text-4xl font-bold text-vitals-primary mb-2">
                  ₹400<span className="text-lg text-gray-500">/month</span>
                </div>
                <p className="text-gray-600">Perfect for small families</p>
              </div>

              <div className="space-y-4 mb-8">
                {[
                  "Up to 3 family members",
                  "Real-time vitals monitoring",
                  "Smart alerts & notifications",
                  "AI Health Assistant",
                  "Basic emergency support"
                ].map((feature) => (
                  <div key={feature} className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-vitals-healthy" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <Link href="/pricing" data-testid="button-start-basic">
                <Button className="w-full bg-vitals-primary text-white py-3 rounded-xl font-semibold hover:bg-blue-600 transition-colors">
                  Start Basic Plan
                </Button>
              </Link>
            </motion.div>

            {/* Pro Plan */}
            <motion.div
              className="glass-morphism-dark rounded-3xl p-8 border-2 border-vitals-primary shadow-xl relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-vitals-primary text-white px-6 py-2 rounded-full text-sm font-semibold">
                  Most Popular
                </span>
              </div>

              <div className="text-center mb-8">
                <h3 className="font-poppins font-bold text-2xl text-gray-800 mb-2">Pro Plan</h3>
                <div className="text-4xl font-bold text-vitals-primary mb-2">
                  ₹700<span className="text-lg text-gray-500">/month</span>
                </div>
                <p className="text-gray-600">For larger families & priority care</p>
              </div>

              <div className="space-y-4 mb-8">
                {[
                  "Up to 6 family members",
                  "All Basic features",
                  "Priority doctor consultations",
                  "Advanced health trends",
                  "24/7 emergency response",
                  "Insurance document storage"
                ].map((feature) => (
                  <div key={feature} className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-vitals-healthy" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <Link href="/pricing" data-testid="button-start-pro">
                <Button className="w-full bg-vitals-primary text-white py-3 rounded-xl font-semibold hover:bg-blue-600 transition-colors">
                  Start Pro Plan
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-8 h-8 bg-vitals-primary rounded-xl flex items-center justify-center">
                  <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
                    <div className="w-5 h-5 text-white">❤️</div>
                  </motion.div>
                </div>
                <span className="font-poppins font-bold text-xl">VitalsBridge</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
                Peace of Health for Every Heartbeat You Care About. Making preventive care visible, accessible, and human for Indian families.
              </p>
            </div>

            {/* Product */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Product</h3>
              <div className="space-y-3">
                <Link href="/family-dashboard">
                  <div className="text-gray-400 hover:text-white transition-colors cursor-pointer">Family Dashboard</div>
                </Link>
                <Link href="/doctor-dashboard">
                  <div className="text-gray-400 hover:text-white transition-colors cursor-pointer">Doctor Portal</div>
                </Link>
                <Link href="/pharmacy">
                  <div className="text-gray-400 hover:text-white transition-colors cursor-pointer">ePharmacy</div>
                </Link>
                <Link href="/emergency">
                  <div className="text-gray-400 hover:text-white transition-colors cursor-pointer">Emergency</div>
                </Link>
              </div>
            </div>

            {/* Support */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Support</h3>
              <div className="space-y-3">
                <div className="text-gray-400 hover:text-white transition-colors cursor-pointer">Help Center</div>
                <div className="text-gray-400 hover:text-white transition-colors cursor-pointer">Privacy Policy</div>
                <div className="text-gray-400 hover:text-white transition-colors cursor-pointer">Terms of Service</div>
                <div className="text-gray-400 hover:text-white transition-colors cursor-pointer">Contact Us</div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 VitalsBridge. All rights reserved. Made with ❤️ for Indian families.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
