import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { 
  Brain, 
  Shield, 
  Zap, 
  BarChart3, 
  Clock, 
  Users,
  Heart,
  Activity,
  Database
} from "lucide-react"

export const Features = () => {
  const features = [
    {
      icon: Brain,
      title: "Advanced AI Models",
      description: "State-of-the-art machine learning algorithms trained on extensive medical datasets for accurate predictions",
      color: "text-primary"
    },
    {
      icon: Shield,
      title: "Medical Grade Security",
      description: "Your health data is encrypted and protected with enterprise-level security standards",
      color: "text-success"
    },
    {
      icon: Zap,
      title: "Instant Results",
      description: "Get prediction results in seconds with real-time analysis of your health parameters",
      color: "text-warning"
    },
    {
      icon: BarChart3,
      title: "Comprehensive Analytics",
      description: "Detailed risk analysis with visual charts and trend tracking over time",
      color: "text-accent"
    },
    {
      icon: Clock,
      title: "Early Detection",
      description: "Identify potential health risks before symptoms appear, enabling preventive care",
      color: "text-secondary"
    },
    {
      icon: Users,
      title: "Expert Validated",
      description: "Models reviewed and validated by medical professionals and healthcare experts",
      color: "text-primary"
    }
  ]

  const diseases = [
    {
      icon: Heart,
      name: "Heart Disease",
      description: "Cardiovascular risk assessment based on clinical parameters",
      dataset: "UCI Heart Disease"
    },
    {
      icon: Activity,
      name: "Diabetes",
      description: "Type 2 diabetes prediction using glucose and metabolic factors",
      dataset: "PIMA Indians"
    },
    {
      icon: Brain,
      name: "Parkinson's Disease",
      description: "Early detection through voice pattern analysis",
      dataset: "UCI Parkinson's"
    },
    {
      icon: Database,
      name: "Multiple Diseases",
      description: "Comprehensive multi-disease risk assessment",
      dataset: "Combined Models"
    }
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        {/* Main Features */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Why Choose MedPredict?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Advanced technology meets healthcare expertise to deliver reliable disease predictions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <Card key={index} className="shadow-medical hover:shadow-elevated transition-all duration-300 border-0">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center mb-4`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl text-foreground">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Disease Models */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Supported Disease Predictions
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our AI models are trained on validated medical datasets to predict various health conditions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {diseases.map((disease, index) => {
            const IconComponent = disease.icon
            return (
              <Card key={index} className="shadow-medical hover:shadow-elevated transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-secondary flex items-center justify-center">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-xl text-foreground">{disease.name}</CardTitle>
                      <CardDescription className="text-sm text-muted-foreground">
                        Dataset: {disease.dataset}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {disease.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}