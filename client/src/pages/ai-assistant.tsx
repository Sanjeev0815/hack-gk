import { motion } from "framer-motion";
import { useState } from "react";
import { Send, Mic, Image, Globe, Bot, User, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Message {
  id: string;
  type: "user" | "assistant";
  content: string;
  timestamp: Date;
  language?: string;
}

const languages = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "hi", name: "हिंदी", flag: "🇮🇳" },
  { code: "te", name: "తెలుగు", flag: "🇮🇳" },
  { code: "ta", name: "தமிழ்", flag: "🇮🇳" },
  { code: "bn", name: "বাংলা", flag: "🇮🇳" }
];

const quickActions = [
  { text: "Check my symptoms", icon: "🩺" },
  { text: "Medicine reminders", icon: "💊" },
  { text: "Emergency help", icon: "🚨" },
  { text: "Health tips", icon: "💡" },
  { text: "Book appointment", icon: "📅" },
  { text: "View vitals", icon: "📊" }
];

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "assistant",
      content: "Hello! I'm your AI Health Assistant. I can help you with symptoms, medication reminders, health tips, and emergency situations. How can I assist you today?",
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("en");
  const [isListening, setIsListening] = useState(false);

  const sendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: getAIResponse(inputMessage),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMessage]);
    }, 1000);

    setInputMessage("");
  };

  const getAIResponse = (input: string): string => {
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes("headache") || lowerInput.includes("head pain")) {
      return "I understand you're experiencing a headache. Here are some immediate steps:\n\n1. Rest in a quiet, dark room\n2. Apply a cold compress to your forehead\n3. Stay hydrated\n4. Consider over-the-counter pain relief\n\nIf the headache is severe or persists, I recommend consulting with a doctor. Would you like me to help you book an appointment?";
    }
    
    if (lowerInput.includes("blood pressure") || lowerInput.includes("bp")) {
      return "For blood pressure concerns:\n\n• Normal BP: 120/80 mmHg or lower\n• High BP: 140/90 mmHg or higher\n• Monitor regularly and maintain a log\n• Reduce salt intake and exercise regularly\n\nI notice Dad's BP has been elevated recently. Would you like me to schedule a consultation or provide lifestyle recommendations?";
    }
    
    if (lowerInput.includes("medicine") || lowerInput.includes("medication")) {
      return "I can help with medication management:\n\n📋 Today's reminders:\n• Dad - BP Medicine at 8:00 PM\n• Mom - Vitamin D at 9:00 PM\n\n💊 Would you like me to:\n- Set new reminders\n- Check drug interactions\n- Find nearby pharmacies\n- Reorder medications";
    }
    
    if (lowerInput.includes("emergency") || lowerInput.includes("urgent")) {
      return "🚨 For medical emergencies:\n\n1. Call 108 immediately for ambulance\n2. Contact family doctor: Dr. Rajesh Kumar\n3. Use our emergency button for instant family alerts\n\nIf this is not life-threatening but urgent, I can help you:\n- Find nearest hospital\n- Book priority consultation\n- Contact family members";
    }
    
    return "I understand your concern. Based on your symptoms, I recommend:\n\n1. Monitor your condition closely\n2. Maintain a symptom log\n3. Stay hydrated and rest\n4. Consider consulting a healthcare provider\n\nWould you like me to help you book an appointment or provide more specific guidance?";
  };

  const handleQuickAction = (action: string) => {
    setInputMessage(action);
  };

  const toggleListening = () => {
    setIsListening(!isListening);
    // Voice recognition would be implemented here
  };

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-purple-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="w-20 h-20 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Bot className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="font-poppins font-bold text-3xl text-gray-800 mb-2">AI Health Assistant</h1>
          <p className="text-gray-600">Your multilingual health companion, available 24/7</p>
        </motion.div>

        {/* Language Selector */}
        <motion.div
          className="flex justify-center mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex items-center space-x-2 glass-morphism px-4 py-2 rounded-xl">
            <Globe className="w-4 h-4 text-vitals-primary" />
            <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
              <SelectTrigger className="border-0 bg-transparent w-32" data-testid="language-select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {languages.map((lang) => (
                  <SelectItem key={lang.code} value={lang.code}>
                    <span className="flex items-center space-x-2">
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </motion.div>

        {/* Chat Container */}
        <motion.div
          className="glass-morphism-dark rounded-3xl p-6 mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {/* Messages */}
          <div className="h-96 overflow-y-auto mb-6 space-y-4" data-testid="chat-messages">
            {messages.map((message, index) => (
              <motion.div
                key={message.id}
                className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className={`flex items-start space-x-3 max-w-xs lg:max-w-md ${message.type === "user" ? "flex-row-reverse space-x-reverse" : ""}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    message.type === "user" 
                      ? "bg-vitals-primary" 
                      : "bg-gradient-to-br from-purple-500 to-indigo-600"
                  }`}>
                    {message.type === "user" ? (
                      <User className="w-4 h-4 text-white" />
                    ) : (
                      <Bot className="w-4 h-4 text-white" />
                    )}
                  </div>
                  <div className={`glass-morphism rounded-2xl p-4 ${
                    message.type === "user" 
                      ? "bg-vitals-primary/10 border-vitals-primary/20" 
                      : "bg-purple-50/80 border-purple-200/30"
                  }`}>
                    <p className="text-gray-800 whitespace-pre-line">{message.content}</p>
                    <div className="text-xs text-gray-500 mt-2">
                      {message.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Input Area */}
          <div className="space-y-4">
            {/* Quick Actions */}
            <div className="flex flex-wrap gap-2">
              {quickActions.map((action, index) => (
                <motion.button
                  key={action.text}
                  className="glass-morphism px-3 py-2 rounded-xl text-sm hover:bg-blue-50 transition-all flex items-center space-x-2"
                  onClick={() => handleQuickAction(action.text)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  data-testid={`quick-action-${index}`}
                >
                  <span>{action.icon}</span>
                  <span>{action.text}</span>
                </motion.button>
              ))}
            </div>

            {/* Message Input */}
            <div className="flex items-center space-x-3">
              <div className="flex-1 flex items-center space-x-2 glass-morphism rounded-xl px-4 py-3">
                <Input
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Type your health question or symptom..."
                  className="flex-1 border-0 bg-transparent focus:ring-0"
                  onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                  data-testid="message-input"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleListening}
                  className={`${isListening ? "text-red-500" : "text-gray-500"} hover:bg-transparent`}
                  data-testid="voice-input-button"
                >
                  <Mic className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-gray-500 hover:bg-transparent"
                  data-testid="image-input-button"
                >
                  <Image className="w-4 h-4" />
                </Button>
              </div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  onClick={sendMessage}
                  className="bg-vitals-primary text-white hover:bg-blue-600 rounded-xl px-6"
                  data-testid="send-message-button"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          className="grid md:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="glass-morphism-dark rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <div className="text-white text-2xl">🌍</div>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Multilingual Support</h3>
            <p className="text-sm text-gray-600">Communicate in Telugu, Hindi, English, Tamil, and Bengali</p>
          </div>
          <div className="glass-morphism-dark rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Volume2 className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Voice & Image Input</h3>
            <p className="text-sm text-gray-600">Describe symptoms by voice or upload images for analysis</p>
          </div>
          <div className="glass-morphism-dark rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-red-400 to-red-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <div className="text-white text-2xl">🚨</div>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Emergency Escalation</h3>
            <p className="text-sm text-gray-600">Automatically escalates critical symptoms to medical professionals</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
