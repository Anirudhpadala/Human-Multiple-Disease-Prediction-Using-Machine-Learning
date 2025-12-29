import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Progress } from "./ui/progress"
import { Badge } from "./ui/badge"
import { 
  Heart, 
  Brain, 
  Droplets, 
  Activity, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  TrendingUp
} from "lucide-react"

export const Dashboard = () => {
  // Mock prediction data - in real app this would come from API
  const mockPredictions = [
    {
      disease: "Diabetes",
      risk: 23,
      status: "Low Risk",
      icon: Droplets,
      color: "text-success",
      bgColor: "bg-success/10",
      details: "Your glucose levels and BMI are within normal ranges",
      lastUpdated: "2 days ago"
    },
    {
      disease: "Heart Disease",
      risk: 67,
      status: "Moderate Risk",
      icon: Heart,
      color: "text-warning",
      bgColor: "bg-warning/10",
      details: "Cholesterol levels slightly elevated, consider lifestyle changes",
      lastUpdated: "1 day ago"
    },
    {
      disease: "Parkinson's",
      risk: 15,
      status: "Low Risk",
      icon: Brain,
      color: "text-success",
      bgColor: "bg-success/10",
      details: "Voice analysis shows normal patterns",
      lastUpdated: "3 days ago"
    },
    {
      disease: "Hypertension",
      risk: 45,
      status: "Moderate Risk",
      icon: Activity,
      color: "text-warning",
      bgColor: "bg-warning/10",
      details: "Blood pressure monitoring recommended",
      lastUpdated: "1 day ago"
    }
  ]

  const getRiskColor = (risk: number) => {
    if (risk < 30) return "text-success"
    if (risk < 70) return "text-warning"
    return "text-destructive"
  }

  const getRiskBadgeVariant = (risk: number) => {
    if (risk < 30) return "default"
    if (risk < 70) return "secondary"
    return "destructive"
  }

  return (
    <section id="dashboard" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Health Dashboard
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Track your health predictions and risk assessments over time
          </p>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="shadow-medical">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Assessments</p>
                  <p className="text-2xl font-bold text-foreground">12</p>
                </div>
                <Activity className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-medical">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Low Risk</p>
                  <p className="text-2xl font-bold text-success">8</p>
                </div>
                <CheckCircle className="w-8 h-8 text-success" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-medical">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Moderate Risk</p>
                  <p className="text-2xl font-bold text-warning">3</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-warning" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-medical">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">High Risk</p>
                  <p className="text-2xl font-bold text-destructive">1</p>
                </div>
                <TrendingUp className="w-8 h-8 text-destructive" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Prediction Results */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {mockPredictions.map((prediction, index) => {
            const IconComponent = prediction.icon
            return (
              <Card key={index} className="shadow-medical hover:shadow-elevated transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-full ${prediction.bgColor} flex items-center justify-center`}>
                        <IconComponent className={`w-6 h-6 ${prediction.color}`} />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{prediction.disease}</CardTitle>
                        <CardDescription className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          Updated {prediction.lastUpdated}
                        </CardDescription>
                      </div>
                    </div>
                    <Badge variant={getRiskBadgeVariant(prediction.risk)}>
                      {prediction.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Risk Level</span>
                        <span className={`text-sm font-bold ${getRiskColor(prediction.risk)}`}>
                          {prediction.risk}%
                        </span>
                      </div>
                      <Progress 
                        value={prediction.risk} 
                        className="h-3"
                      />
                    </div>
                    
                    <div className="pt-2 border-t border-border">
                      <p className="text-sm text-muted-foreground">
                        {prediction.details}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Health Tips */}
        <Card className="mt-12 shadow-medical">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-success" />
              Personalized Health Recommendations
            </CardTitle>
            <CardDescription>
              Based on your risk assessments, here are some recommendations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Diet & Nutrition</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success" />
                    Reduce sodium intake to below 2,300mg daily
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success" />
                    Increase fiber-rich foods and vegetables
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success" />
                    Monitor cholesterol levels monthly
                  </li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Exercise & Lifestyle</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success" />
                    Aim for 150 minutes of moderate exercise weekly
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success" />
                    Practice stress management techniques
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success" />
                    Maintain regular sleep schedule (7-9 hours)
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}