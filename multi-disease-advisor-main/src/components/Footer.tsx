import { Activity, Mail, Phone, MapPin, Heart, Brain, Droplets } from "lucide-react"
import { MedicalButton } from "./ui/medical-button"

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">MedPredict</h3>
                <p className="text-sm text-primary-foreground/80">Disease Prediction System</p>
              </div>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed">
              Advanced AI-powered healthcare predictions to help you take control of your health through early detection and prevention.
            </p>
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                <Heart className="w-4 h-4" />
              </div>
              <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                <Brain className="w-4 h-4" />
              </div>
              <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                <Droplets className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-primary-foreground/80 hover:text-white transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('predict')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-primary-foreground/80 hover:text-white transition-colors"
                >
                  Health Assessment
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-primary-foreground/80 hover:text-white transition-colors"
                >
                  Dashboard
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-primary-foreground/80 hover:text-white transition-colors"
                >
                  Features
                </button>
              </li>
              <li>
                <button 
                  onClick={() => alert('Privacy Policy - Add your privacy policy content')}
                  className="text-primary-foreground/80 hover:text-white transition-colors"
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Our Services</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-primary-foreground/80 hover:text-white transition-colors">Diabetes Prediction</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-white transition-colors">Heart Disease Assessment</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-white transition-colors">Parkinson's Detection</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-white transition-colors">Multi-Disease Analysis</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-white transition-colors">Health Monitoring</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary-foreground/60" />
                <span className="text-primary-foreground/80">support@medpredict.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary-foreground/60" />
                <span className="text-primary-foreground/80">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary-foreground/60" />
                <span className="text-primary-foreground/80">Healthcare Tech Center, Medical District</span>
              </div>
            </div>
            <div className="pt-4">
              <MedicalButton 
                variant="secondary" 
                size="sm"
                onClick={() => window.open('mailto:support@medpredict.com?subject=Support Request', '_blank')}
              >
                Get Support
              </MedicalButton>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-12 pt-8 text-center">
          <p className="text-primary-foreground/60">
            © 2024 MedPredict. All rights reserved. | This system is for informational purposes only and should not replace professional medical advice.
          </p>
        </div>
      </div>
    </footer>
  )
}