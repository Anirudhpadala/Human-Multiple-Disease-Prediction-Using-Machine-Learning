import { MedicalButton } from "./ui/medical-button"
import { ArrowRight, Brain, Heart, Activity } from "lucide-react"
import heroImage from "@/assets/hero-medical.jpg"

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Medical Technology Background" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-hero opacity-90"></div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 animate-bounce">
        <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
          <Heart className="w-8 h-8 text-white" />
        </div>
      </div>
      <div className="absolute bottom-32 right-16 animate-pulse">
        <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
          <Brain className="w-6 h-6 text-white" />
        </div>
      </div>
      <div className="absolute top-40 right-20 animate-bounce delay-300">
        <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
          <Activity className="w-7 h-7 text-white" />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
        <div className="mb-6">
          <span className="inline-block px-4 py-2 bg-white/20 rounded-full text-sm font-medium backdrop-blur-sm mb-4">
            AI-Powered Health Prediction
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Predict Multiple
          <span className="block bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
            Diseases Early
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed">
          Advanced machine learning algorithms analyze your health data to predict the likelihood of diabetes, heart disease, Parkinson's, and more. Early detection saves lives.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <MedicalButton 
            variant="secondary" 
            size="lg" 
            className="text-lg px-8 py-4"
            onClick={() => document.getElementById('predict')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Start Health Assessment
            <ArrowRight className="w-5 h-5" />
          </MedicalButton>
          <MedicalButton 
            variant="outline" 
            size="lg" 
            className="text-lg px-8 py-4 text-white border-white hover:bg-white hover:text-primary"
            onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Learn More
          </MedicalButton>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">95%</div>
            <div className="text-blue-200">Accuracy Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">5+</div>
            <div className="text-blue-200">Disease Types</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">10K+</div>
            <div className="text-blue-200">Users Helped</div>
          </div>
        </div>
      </div>
    </section>
  )
}