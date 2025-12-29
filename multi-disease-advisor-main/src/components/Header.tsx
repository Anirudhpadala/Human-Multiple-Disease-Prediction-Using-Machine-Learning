import { Activity, User, Shield, Menu, X } from "lucide-react"
import { MedicalButton } from "./ui/medical-button"
import { useState } from "react"

export const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    setIsMobileMenuOpen(false)
  }

  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-border sticky top-0 z-50 shadow-medical">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center shadow-medical">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">MedPredict</h1>
              <p className="text-sm text-muted-foreground">Disease Prediction System</p>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <button 
              onClick={() => scrollToSection('home')}
              className="text-foreground hover:text-primary transition-colors"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('predict')}
              className="text-foreground hover:text-primary transition-colors"
            >
              Predictions
            </button>
            <button 
              onClick={() => scrollToSection('dashboard')}
              className="text-foreground hover:text-primary transition-colors"
            >
              Dashboard
            </button>
            <button 
              onClick={() => scrollToSection('features')}
              className="text-foreground hover:text-primary transition-colors"
            >
              Features
            </button>
          </nav>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <MedicalButton 
              variant="outline" 
              size="sm"
              onClick={() => alert('Sign In functionality - Connect to Supabase for authentication')}
            >
              <User className="w-4 h-4" />
              Sign In
            </MedicalButton>
            <MedicalButton 
              variant="medical" 
              size="sm"
              onClick={() => scrollToSection('predict')}
            >
              <Shield className="w-4 h-4" />
              Get Started
            </MedicalButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-border shadow-lg">
            <nav className="container mx-auto px-6 py-4 space-y-4">
              <button 
                onClick={() => scrollToSection('home')}
                className="block w-full text-left text-foreground hover:text-primary transition-colors py-2"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('predict')}
                className="block w-full text-left text-foreground hover:text-primary transition-colors py-2"
              >
                Predictions
              </button>
              <button 
                onClick={() => scrollToSection('dashboard')}
                className="block w-full text-left text-foreground hover:text-primary transition-colors py-2"
              >
                Dashboard
              </button>
              <button 
                onClick={() => scrollToSection('features')}
                className="block w-full text-left text-foreground hover:text-primary transition-colors py-2"
              >
                Features
              </button>
              <div className="pt-4 space-y-3">
                <MedicalButton 
                  variant="outline" 
                  size="sm" 
                  className="w-full"
                  onClick={() => {
                    alert('Sign In functionality - Connect to Supabase for authentication')
                    setIsMobileMenuOpen(false)
                  }}
                >
                  <User className="w-4 h-4" />
                  Sign In
                </MedicalButton>
                <MedicalButton 
                  variant="medical" 
                  size="sm" 
                  className="w-full"
                  onClick={() => scrollToSection('predict')}
                >
                  <Shield className="w-4 h-4" />
                  Get Started
                </MedicalButton>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}