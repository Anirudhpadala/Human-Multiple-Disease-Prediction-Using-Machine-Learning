import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { MedicalButton } from "./ui/medical-button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs"
import { Heart, Brain, Droplets, Activity, Stethoscope, Zap, Shield, Waves, Eye, CheckCircle, AlertCircle, Loader2 } from "lucide-react"
import { Alert, AlertDescription } from "./ui/alert"
import { Badge } from "./ui/badge"
import { toast } from "@/hooks/use-toast"

interface PredictionResult {
  risk: 'Low' | 'Moderate' | 'High'
  percentage: number
  factors: string[]
  recommendations: string[]
}

export const PredictionForms = () => {
  const [activeTab, setActiveTab] = useState("diabetes")
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<Record<string, PredictionResult>>({})
  
  const [diabetesForm, setDiabetesForm] = useState({
    pregnancies: "",
    glucose: "",
    bloodPressure: "",
    skinThickness: "",
    insulin: "",
    bmi: "",
    diabetesPedigree: "",
    age: ""
  })

  const [heartForm, setHeartForm] = useState({
    age: "",
    sex: "",
    chestPain: "",
    restingBP: "",
    cholesterol: "",
    fastingBS: "",
    restingECG: "",
    maxHR: "",
    exerciseAngina: "",
    oldpeak: "",
    stSlope: ""
  })

  const [parkinsonForm, setParkinsonForm] = useState({
    fo: "",
    fhi: "",
    flo: "",
    jitter: "",
    shimmer: "",
    nhr: "",
    hnr: "",
    rpde: "",
    dfa: "",
    spread1: "",
    spread2: "",
    d2: "",
    ppe: ""
  })

  const [liverForm, setLiverForm] = useState({
    age: "",
    gender: "",
    totalBilirubin: "",
    directBilirubin: "",
    alkalinePhosphatase: "",
    alanineAminotransferase: "",
    aspartateAminotransferase: "",
    totalProtiens: "",
    albumin: "",
    albuminGlobulinRatio: ""
  })

  const [kidneyForm, setKidneyForm] = useState({
    age: "",
    bloodPressure: "",
    specificGravity: "",
    albumin: "",
    sugar: "",
    redBloodCells: "",
    pusCell: "",
    pusCellClumps: "",
    bacteria: "",
    bloodGlucoseRandom: "",
    bloodUrea: "",
    serumCreatinine: "",
    sodium: "",
    potassium: "",
    haemoglobin: "",
    whiteBloodCellCount: "",
    redBloodCellCount: ""
  })

  const [strokeForm, setStrokeForm] = useState({
    gender: "",
    age: "",
    hypertension: "",
    heartDisease: "",
    everMarried: "",
    workType: "",
    residenceType: "",
    avgGlucoseLevel: "",
    bmi: "",
    smokingStatus: ""
  })

  const [hypertensionForm, setHypertensionForm] = useState({
    age: "",
    sex: "",
    chestPainType: "",
    restingBP: "",
    cholesterol: "",
    fastingBS: "",
    restingECG: "",
    maxHR: "",
    exerciseAngina: "",
    oldpeak: "",
    stSlope: ""
  })

  // Mock prediction function - replace with actual API call
  const simulatePrediction = async (formData: any, diseaseType: string): Promise<PredictionResult> => {
    await new Promise(resolve => setTimeout(resolve, 2000)) // Simulate API call
    
    // Mock logic based on form data
    const randomRisk = Math.random()
    let risk: 'Low' | 'Moderate' | 'High'
    let percentage: number
    
    if (randomRisk > 0.7) {
      risk = 'High'
      percentage = 70 + Math.random() * 30
    } else if (randomRisk > 0.4) {
      risk = 'Moderate' 
      percentage = 40 + Math.random() * 30
    } else {
      risk = 'Low'
      percentage = Math.random() * 40
    }

    const factors = {
      diabetes: ['High glucose levels', 'BMI above normal', 'Family history'],
      heart: ['High cholesterol', 'Blood pressure', 'Age factor'],
      parkinson: ['Voice irregularities', 'Motor symptoms', 'Age factor'],
      liver: ['Elevated enzymes', 'Lifestyle factors', 'Age factor'],
      kidney: ['Creatinine levels', 'Blood pressure', 'Protein levels'],
      stroke: ['Cardiovascular risk', 'Blood pressure', 'Age factor'],
      hypertension: ['Blood pressure readings', 'Lifestyle factors', 'Family history']
    }

    const recommendations = {
      diabetes: ['Regular exercise', 'Balanced diet', 'Monitor blood sugar'],
      heart: ['Heart-healthy diet', 'Regular cardio', 'Stress management'],
      parkinson: ['Regular neurological checkups', 'Physical therapy', 'Mental exercises'],
      liver: ['Avoid alcohol', 'Healthy diet', 'Regular monitoring'],
      kidney: ['Stay hydrated', 'Monitor blood pressure', 'Reduce sodium'],
      stroke: ['Control blood pressure', 'Quit smoking', 'Regular exercise'],
      hypertension: ['Reduce sodium intake', 'Regular exercise', 'Stress management']
    }

    return {
      risk,
      percentage: Math.round(percentage),
      factors: factors[diseaseType as keyof typeof factors] || [],
      recommendations: recommendations[diseaseType as keyof typeof recommendations] || []
    }
  }

  const validateForm = (formData: any): boolean => {
    const values = Object.values(formData)
    const emptyFields: string[] = []
    const invalidFields: string[] = []
    
    // Check for empty fields
    Object.entries(formData).forEach(([key, value]) => {
      if (value === "" || value === null || value === undefined) {
        emptyFields.push(key)
      } else {
        // Validate numeric fields
        const numValue = parseFloat(value as string)
        if (isNaN(numValue)) {
          invalidFields.push(key)
        }
      }
    })
    
    if (emptyFields.length > 0) {
      toast({
        title: "Incomplete Form",
        description: `Please fill in the following fields: ${emptyFields.join(', ')}`,
        variant: "destructive"
      })
      return false
    }
    
    if (invalidFields.length > 0) {
      toast({
        title: "Invalid Input",
        description: `Please enter valid numeric values for: ${invalidFields.join(', ')}`,
        variant: "destructive"
      })
      return false
    }
    
    return true
  }

  const handleFormSubmit = async (formData: any, diseaseType: string) => {
    if (!validateForm(formData)) return
    
    setLoading(true)
    try {
      const result = await simulatePrediction(formData, diseaseType)
      setResults(prev => ({ ...prev, [diseaseType]: result }))
      
      toast({
        title: "Prediction Complete",
        description: `${diseaseType} risk assessment has been generated.`,
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate prediction. Please try again.",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'text-green-600'
      case 'Moderate': return 'text-yellow-600'  
      case 'High': return 'text-red-600'
      default: return 'text-gray-600'
    }
  }

  const getRiskBadgeVariant = (risk: string) => {
    switch (risk) {
      case 'Low': return 'default'
      case 'Moderate': return 'secondary'
      case 'High': return 'destructive'
      default: return 'outline'
    }
  }

  const PredictionResult = ({ result, diseaseType }: { result: PredictionResult, diseaseType: string }) => (
    <Alert className="mt-6">
      <CheckCircle className="h-4 w-4" />
      <AlertDescription>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-semibold">Risk Level:</span>
            <Badge variant={getRiskBadgeVariant(result.risk)} className={getRiskColor(result.risk)}>
              {result.risk} ({result.percentage}%)
            </Badge>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Key Risk Factors:</h4>
            <ul className="list-disc list-inside space-y-1">
              {result.factors.map((factor, idx) => (
                <li key={idx} className="text-sm">{factor}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Recommendations:</h4>
            <ul className="list-disc list-inside space-y-1">
              {result.recommendations.map((rec, idx) => (
                <li key={idx} className="text-sm">{rec}</li>
              ))}
            </ul>
          </div>
        </div>
      </AlertDescription>
    </Alert>
  )

  return (
    <section id="predict" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Health Assessment Forms
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Fill in your health parameters to get accurate disease predictions using our advanced AI models
          </p>
        </div>

        <Tabs defaultValue="diabetes" className="max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-7 mb-8 gap-1">
            <TabsTrigger value="diabetes" className="flex items-center gap-2 text-xs">
              <Droplets className="w-4 h-4" />
              Diabetes
            </TabsTrigger>
            <TabsTrigger value="heart" className="flex items-center gap-2 text-xs">
              <Heart className="w-4 h-4" />
              Heart
            </TabsTrigger>
            <TabsTrigger value="parkinson" className="flex items-center gap-2 text-xs">
              <Brain className="w-4 h-4" />
              Parkinson's
            </TabsTrigger>
            <TabsTrigger value="liver" className="flex items-center gap-2 text-xs">
              <Shield className="w-4 h-4" />
              Liver
            </TabsTrigger>
            <TabsTrigger value="kidney" className="flex items-center gap-2 text-xs">
              <Waves className="w-4 h-4" />
              Kidney
            </TabsTrigger>
            <TabsTrigger value="stroke" className="flex items-center gap-2 text-xs">
              <Zap className="w-4 h-4" />
              Stroke
            </TabsTrigger>
            <TabsTrigger value="hypertension" className="flex items-center gap-2 text-xs">
              <Eye className="w-4 h-4" />
              Hypertension
            </TabsTrigger>
          </TabsList>

          <TabsContent value="diabetes">
            <Card className="shadow-medical">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <Droplets className="w-5 h-5" />
                  Diabetes Risk Assessment
                </CardTitle>
                <CardDescription>
                  Enter your health metrics to assess diabetes risk using the PIMA Indians dataset model
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="pregnancies">Pregnancies</Label>
                    <Input
                      id="pregnancies"
                      type="number"
                      value={diabetesForm.pregnancies}
                      onChange={(e) => setDiabetesForm({...diabetesForm, pregnancies: e.target.value})}
                      placeholder="Number of pregnancies"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="glucose">Glucose Level (mg/dL)</Label>
                    <Input
                      id="glucose"
                      type="number"
                      value={diabetesForm.glucose}
                      onChange={(e) => setDiabetesForm({...diabetesForm, glucose: e.target.value})}
                      placeholder="e.g., 120"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bloodPressure">Blood Pressure (mmHg)</Label>
                    <Input
                      id="bloodPressure"
                      type="number"
                      value={diabetesForm.bloodPressure}
                      onChange={(e) => setDiabetesForm({...diabetesForm, bloodPressure: e.target.value})}
                      placeholder="e.g., 80"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="skinThickness">Skin Thickness (mm)</Label>
                    <Input
                      id="skinThickness"
                      type="number"
                      value={diabetesForm.skinThickness}
                      onChange={(e) => setDiabetesForm({...diabetesForm, skinThickness: e.target.value})}
                      placeholder="e.g., 20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="insulin">Insulin (μU/mL)</Label>
                    <Input
                      id="insulin"
                      type="number"
                      value={diabetesForm.insulin}
                      onChange={(e) => setDiabetesForm({...diabetesForm, insulin: e.target.value})}
                      placeholder="e.g., 85"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bmi">BMI</Label>
                    <Input
                      id="bmi"
                      type="number"
                      step="0.1"
                      value={diabetesForm.bmi}
                      onChange={(e) => setDiabetesForm({...diabetesForm, bmi: e.target.value})}
                      placeholder="e.g., 25.5"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="diabetesPedigree">Diabetes Pedigree Function</Label>
                    <Input
                      id="diabetesPedigree"
                      type="number"
                      step="0.001"
                      value={diabetesForm.diabetesPedigree}
                      onChange={(e) => setDiabetesForm({...diabetesForm, diabetesPedigree: e.target.value})}
                      placeholder="e.g., 0.627"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input
                      id="age"
                      type="number"
                      value={diabetesForm.age}
                      onChange={(e) => setDiabetesForm({...diabetesForm, age: e.target.value})}
                      placeholder="e.g., 45"
                    />
                  </div>
                </div>
                <div className="mt-8">
                  <MedicalButton 
                    variant="medical" 
                    size="lg" 
                    className="w-full"
                    onClick={() => handleFormSubmit(diabetesForm, 'diabetes')}
                    disabled={loading}
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Activity className="w-5 h-5" />}
                    {loading ? 'Analyzing...' : 'Predict Diabetes Risk'}
                  </MedicalButton>
                </div>
                {results.diabetes && <PredictionResult result={results.diabetes} diseaseType="diabetes" />}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="heart">
            <Card className="shadow-medical">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <Heart className="w-5 h-5" />
                  Heart Disease Risk Assessment
                </CardTitle>
                <CardDescription>
                  Comprehensive cardiovascular risk evaluation based on clinical parameters
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="heart-age">Age</Label>
                    <Input
                      id="heart-age"
                      type="number"
                      value={heartForm.age}
                      onChange={(e) => setHeartForm({...heartForm, age: e.target.value})}
                      placeholder="e.g., 55"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sex">Sex (1=Male, 0=Female)</Label>
                    <Input
                      id="sex"
                      type="number"
                      min="0"
                      max="1"
                      value={heartForm.sex}
                      onChange={(e) => setHeartForm({...heartForm, sex: e.target.value})}
                      placeholder="0 or 1"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="chestPain">Chest Pain Type (0-3)</Label>
                    <Input
                      id="chestPain"
                      type="number"
                      min="0"
                      max="3"
                      value={heartForm.chestPain}
                      onChange={(e) => setHeartForm({...heartForm, chestPain: e.target.value})}
                      placeholder="0-3"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="restingBP">Resting Blood Pressure</Label>
                    <Input
                      id="restingBP"
                      type="number"
                      value={heartForm.restingBP}
                      onChange={(e) => setHeartForm({...heartForm, restingBP: e.target.value})}
                      placeholder="e.g., 140"
                    />
                  </div>
                   <div className="space-y-2">
                     <Label htmlFor="cholesterol">Cholesterol (mg/dL)</Label>
                     <Input
                       id="cholesterol"
                       type="number"
                       value={heartForm.cholesterol}
                       onChange={(e) => setHeartForm({...heartForm, cholesterol: e.target.value})}
                       placeholder="e.g., 200"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="fastingBS">Fasting Blood Sugar &gt; 120 (1=Yes, 0=No)</Label>
                     <Input
                       id="fastingBS"
                       type="number"
                       min="0"
                       max="1"
                       value={heartForm.fastingBS}
                       onChange={(e) => setHeartForm({...heartForm, fastingBS: e.target.value})}
                       placeholder="0 or 1"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="restingECG">Resting ECG (0-2)</Label>
                     <Input
                       id="restingECG"
                       type="number"
                       min="0"
                       max="2"
                       value={heartForm.restingECG}
                       onChange={(e) => setHeartForm({...heartForm, restingECG: e.target.value})}
                       placeholder="0-2"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="maxHR">Maximum Heart Rate</Label>
                     <Input
                       id="maxHR"
                       type="number"
                       value={heartForm.maxHR}
                       onChange={(e) => setHeartForm({...heartForm, maxHR: e.target.value})}
                       placeholder="e.g., 150"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="exerciseAngina">Exercise Induced Angina (1=Yes, 0=No)</Label>
                     <Input
                       id="exerciseAngina"
                       type="number"
                       min="0"
                       max="1"
                       value={heartForm.exerciseAngina}
                       onChange={(e) => setHeartForm({...heartForm, exerciseAngina: e.target.value})}
                       placeholder="0 or 1"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="oldpeak">ST Depression</Label>
                     <Input
                       id="oldpeak"
                       type="number"
                       step="0.1"
                       value={heartForm.oldpeak}
                       onChange={(e) => setHeartForm({...heartForm, oldpeak: e.target.value})}
                       placeholder="e.g., 2.3"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="stSlope">ST Slope (0-2)</Label>
                     <Input
                       id="stSlope"
                       type="number"
                       min="0"
                       max="2"
                       value={heartForm.stSlope}
                       onChange={(e) => setHeartForm({...heartForm, stSlope: e.target.value})}
                       placeholder="0-2"
                     />
                   </div>
                </div>
                <div className="mt-8">
                  <MedicalButton 
                    variant="medical" 
                    size="lg" 
                    className="w-full"
                    onClick={() => handleFormSubmit(heartForm, 'heart')}
                    disabled={loading}
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Heart className="w-5 h-5" />}
                    {loading ? 'Analyzing...' : 'Predict Heart Disease Risk'}
                  </MedicalButton>
                </div>
                {results.heart && <PredictionResult result={results.heart} diseaseType="heart" />}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="parkinson">
            <Card className="shadow-medical">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <Brain className="w-5 h-5" />
                  Parkinson's Disease Assessment
                </CardTitle>
                <CardDescription>
                  Voice analysis parameters for Parkinson's disease detection
                </CardDescription>
              </CardHeader>
              <CardContent>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                     <Label htmlFor="fo">Fundamental Frequency (Hz)</Label>
                     <Input
                       id="fo"
                       type="number"
                       step="0.001"
                       value={parkinsonForm.fo}
                       onChange={(e) => setParkinsonForm({...parkinsonForm, fo: e.target.value})}
                       placeholder="e.g., 119.992"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="fhi">Highest Fundamental Frequency (Hz)</Label>
                     <Input
                       id="fhi"
                       type="number"
                       step="0.001"
                       value={parkinsonForm.fhi}
                       onChange={(e) => setParkinsonForm({...parkinsonForm, fhi: e.target.value})}
                       placeholder="e.g., 157.302"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="flo">Lowest Fundamental Frequency (Hz)</Label>
                     <Input
                       id="flo"
                       type="number"
                       step="0.001"
                       value={parkinsonForm.flo}
                       onChange={(e) => setParkinsonForm({...parkinsonForm, flo: e.target.value})}
                       placeholder="e.g., 88.333"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="jitter">Jitter (%)</Label>
                     <Input
                       id="jitter"
                       type="number"
                       step="0.0001"
                       value={parkinsonForm.jitter}
                       onChange={(e) => setParkinsonForm({...parkinsonForm, jitter: e.target.value})}
                       placeholder="e.g., 0.00784"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="shimmer">Shimmer</Label>
                     <Input
                       id="shimmer"
                       type="number"
                       step="0.0001"
                       value={parkinsonForm.shimmer}
                       onChange={(e) => setParkinsonForm({...parkinsonForm, shimmer: e.target.value})}
                       placeholder="e.g., 0.04374"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="nhr">Noise-to-Harmonics Ratio</Label>
                     <Input
                       id="nhr"
                       type="number"
                       step="0.0001"
                       value={parkinsonForm.nhr}
                       onChange={(e) => setParkinsonForm({...parkinsonForm, nhr: e.target.value})}
                       placeholder="e.g., 0.02211"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="hnr">Harmonics-to-Noise Ratio</Label>
                     <Input
                       id="hnr"
                       type="number"
                       step="0.001"
                       value={parkinsonForm.hnr}
                       onChange={(e) => setParkinsonForm({...parkinsonForm, hnr: e.target.value})}
                       placeholder="e.g., 21.033"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="rpde">RPDE</Label>
                     <Input
                       id="rpde"
                       type="number"
                       step="0.0001"
                       value={parkinsonForm.rpde}
                       onChange={(e) => setParkinsonForm({...parkinsonForm, rpde: e.target.value})}
                       placeholder="e.g., 0.458359"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="dfa">DFA Signal Fractal Scaling</Label>
                     <Input
                       id="dfa"
                       type="number"
                       step="0.0001"
                       value={parkinsonForm.dfa}
                       onChange={(e) => setParkinsonForm({...parkinsonForm, dfa: e.target.value})}
                       placeholder="e.g., 0.718367"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="spread1">Nonlinear Measure - Spread1</Label>
                     <Input
                       id="spread1"
                       type="number"
                       step="0.0001"
                       value={parkinsonForm.spread1}
                       onChange={(e) => setParkinsonForm({...parkinsonForm, spread1: e.target.value})}
                       placeholder="e.g., -4.813031"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="spread2">Nonlinear Measure - Spread2</Label>
                     <Input
                       id="spread2"
                       type="number"
                       step="0.0001"
                       value={parkinsonForm.spread2}
                       onChange={(e) => setParkinsonForm({...parkinsonForm, spread2: e.target.value})}
                       placeholder="e.g., 0.266482"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="d2">Correlation Dimension D2</Label>
                     <Input
                       id="d2"
                       type="number"
                       step="0.0001"
                       value={parkinsonForm.d2}
                       onChange={(e) => setParkinsonForm({...parkinsonForm, d2: e.target.value})}
                       placeholder="e.g., 2.301442"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="ppe">Pitch Period Entropy</Label>
                     <Input
                       id="ppe"
                       type="number"
                       step="0.0001"
                       value={parkinsonForm.ppe}
                       onChange={(e) => setParkinsonForm({...parkinsonForm, ppe: e.target.value})}
                       placeholder="e.g., 0.284654"
                     />
                   </div>
                 </div>
                <div className="mt-8">
                  <MedicalButton 
                    variant="medical" 
                    size="lg" 
                    className="w-full"
                    onClick={() => handleFormSubmit(parkinsonForm, 'parkinson')}
                    disabled={loading}
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Brain className="w-5 h-5" />}
                    {loading ? 'Analyzing...' : 'Predict Parkinson\'s Risk'}
                  </MedicalButton>
                </div>
                {results.parkinson && <PredictionResult result={results.parkinson} diseaseType="parkinson" />}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="liver">
            <Card className="shadow-medical">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <Shield className="w-5 h-5" />
                  Liver Disease Risk Assessment
                </CardTitle>
                <CardDescription>
                  Liver function test parameters for disease detection
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="liver-age">Age</Label>
                    <Input
                      id="liver-age"
                      type="number"
                      value={liverForm.age}
                      onChange={(e) => setLiverForm({...liverForm, age: e.target.value})}
                      placeholder="e.g., 65"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender (1=Male, 0=Female)</Label>
                    <Input
                      id="gender"
                      type="number"
                      min="0"
                      max="1"
                      value={liverForm.gender}
                      onChange={(e) => setLiverForm({...liverForm, gender: e.target.value})}
                      placeholder="0 or 1"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="totalBilirubin">Total Bilirubin (mg/dL)</Label>
                    <Input
                      id="totalBilirubin"
                      type="number"
                      step="0.1"
                      value={liverForm.totalBilirubin}
                      onChange={(e) => setLiverForm({...liverForm, totalBilirubin: e.target.value})}
                      placeholder="e.g., 1.2"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="directBilirubin">Direct Bilirubin (mg/dL)</Label>
                    <Input
                      id="directBilirubin"
                      type="number"
                      step="0.1"
                      value={liverForm.directBilirubin}
                      onChange={(e) => setLiverForm({...liverForm, directBilirubin: e.target.value})}
                      placeholder="e.g., 0.4"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="alkalinePhosphatase">Alkaline Phosphatase (IU/L)</Label>
                    <Input
                      id="alkalinePhosphatase"
                      type="number"
                      value={liverForm.alkalinePhosphatase}
                      onChange={(e) => setLiverForm({...liverForm, alkalinePhosphatase: e.target.value})}
                      placeholder="e.g., 187"
                    />
                  </div>
                   <div className="space-y-2">
                     <Label htmlFor="alanineAminotransferase">ALT/SGPT (IU/L)</Label>
                     <Input
                       id="alanineAminotransferase"
                       type="number"
                       value={liverForm.alanineAminotransferase}
                       onChange={(e) => setLiverForm({...liverForm, alanineAminotransferase: e.target.value})}
                       placeholder="e.g., 16"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="aspartateAminotransferase">AST/SGOT (IU/L)</Label>
                     <Input
                       id="aspartateAminotransferase"
                       type="number"
                       value={liverForm.aspartateAminotransferase}
                       onChange={(e) => setLiverForm({...liverForm, aspartateAminotransferase: e.target.value})}
                       placeholder="e.g., 18"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="totalProtiens">Total Proteins (g/dL)</Label>
                     <Input
                       id="totalProtiens"
                       type="number"
                       step="0.1"
                       value={liverForm.totalProtiens}
                       onChange={(e) => setLiverForm({...liverForm, totalProtiens: e.target.value})}
                       placeholder="e.g., 6.8"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="liver-albumin">Albumin (g/dL)</Label>
                     <Input
                       id="liver-albumin"
                       type="number"
                       step="0.1"
                       value={liverForm.albumin}
                       onChange={(e) => setLiverForm({...liverForm, albumin: e.target.value})}
                       placeholder="e.g., 3.3"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="albuminGlobulinRatio">Albumin/Globulin Ratio</Label>
                     <Input
                       id="albuminGlobulinRatio"
                       type="number"
                       step="0.1"
                       value={liverForm.albuminGlobulinRatio}
                       onChange={(e) => setLiverForm({...liverForm, albuminGlobulinRatio: e.target.value})}
                       placeholder="e.g., 0.9"
                     />
                   </div>
                </div>
                <div className="mt-8">
                  <MedicalButton 
                    variant="medical" 
                    size="lg" 
                    className="w-full"
                    onClick={() => handleFormSubmit(liverForm, 'liver')}
                    disabled={loading}
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Shield className="w-5 h-5" />}
                    {loading ? 'Analyzing...' : 'Predict Liver Disease Risk'}
                  </MedicalButton>
                </div>
                {results.liver && <PredictionResult result={results.liver} diseaseType="liver" />}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="kidney">
            <Card className="shadow-medical">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <Waves className="w-5 h-5" />
                  Kidney Disease Risk Assessment
                </CardTitle>
                <CardDescription>
                  Renal function parameters for chronic kidney disease detection
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="kidney-age">Age</Label>
                    <Input
                      id="kidney-age"
                      type="number"
                      value={kidneyForm.age}
                      onChange={(e) => setKidneyForm({...kidneyForm, age: e.target.value})}
                      placeholder="e.g., 48"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="kidney-bp">Blood Pressure (mmHg)</Label>
                    <Input
                      id="kidney-bp"
                      type="number"
                      value={kidneyForm.bloodPressure}
                      onChange={(e) => setKidneyForm({...kidneyForm, bloodPressure: e.target.value})}
                      placeholder="e.g., 80"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="specificGravity">Specific Gravity</Label>
                    <Input
                      id="specificGravity"
                      type="number"
                      step="0.001"
                      value={kidneyForm.specificGravity}
                      onChange={(e) => setKidneyForm({...kidneyForm, specificGravity: e.target.value})}
                      placeholder="e.g., 1.020"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="kidney-albumin">Albumin (0-5)</Label>
                    <Input
                      id="kidney-albumin"
                      type="number"
                      min="0"
                      max="5"
                      value={kidneyForm.albumin}
                      onChange={(e) => setKidneyForm({...kidneyForm, albumin: e.target.value})}
                      placeholder="0-5"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bloodUrea">Blood Urea (mg/dL)</Label>
                    <Input
                      id="bloodUrea"
                      type="number"
                      value={kidneyForm.bloodUrea}
                      onChange={(e) => setKidneyForm({...kidneyForm, bloodUrea: e.target.value})}
                      placeholder="e.g., 53"
                    />
                  </div>
                   <div className="space-y-2">
                     <Label htmlFor="serumCreatinine">Serum Creatinine (mg/dL)</Label>
                     <Input
                       id="serumCreatinine"
                       type="number"
                       step="0.1"
                       value={kidneyForm.serumCreatinine}
                       onChange={(e) => setKidneyForm({...kidneyForm, serumCreatinine: e.target.value})}
                       placeholder="e.g., 1.2"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="sugar">Sugar (0-5)</Label>
                     <Input
                       id="sugar"
                       type="number"
                       min="0"
                       max="5"
                       value={kidneyForm.sugar}
                       onChange={(e) => setKidneyForm({...kidneyForm, sugar: e.target.value})}
                       placeholder="0-5"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="redBloodCells">Red Blood Cells (0=Abnormal, 1=Normal)</Label>
                     <Input
                       id="redBloodCells"
                       type="number"
                       min="0"
                       max="1"
                       value={kidneyForm.redBloodCells}
                       onChange={(e) => setKidneyForm({...kidneyForm, redBloodCells: e.target.value})}
                       placeholder="0 or 1"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="pusCell">Pus Cell (0=Abnormal, 1=Normal)</Label>
                     <Input
                       id="pusCell"
                       type="number"
                       min="0"
                       max="1"
                       value={kidneyForm.pusCell}
                       onChange={(e) => setKidneyForm({...kidneyForm, pusCell: e.target.value})}
                       placeholder="0 or 1"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="pusCellClumps">Pus Cell Clumps (0=Not Present, 1=Present)</Label>
                     <Input
                       id="pusCellClumps"
                       type="number"
                       min="0"
                       max="1"
                       value={kidneyForm.pusCellClumps}
                       onChange={(e) => setKidneyForm({...kidneyForm, pusCellClumps: e.target.value})}
                       placeholder="0 or 1"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="bacteria">Bacteria (0=Not Present, 1=Present)</Label>
                     <Input
                       id="bacteria"
                       type="number"
                       min="0"
                       max="1"
                       value={kidneyForm.bacteria}
                       onChange={(e) => setKidneyForm({...kidneyForm, bacteria: e.target.value})}
                       placeholder="0 or 1"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="bloodGlucoseRandom">Blood Glucose Random (mg/dL)</Label>
                     <Input
                       id="bloodGlucoseRandom"
                       type="number"
                       value={kidneyForm.bloodGlucoseRandom}
                       onChange={(e) => setKidneyForm({...kidneyForm, bloodGlucoseRandom: e.target.value})}
                       placeholder="e.g., 121"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="sodium">Sodium (mEq/L)</Label>
                     <Input
                       id="sodium"
                       type="number"
                       value={kidneyForm.sodium}
                       onChange={(e) => setKidneyForm({...kidneyForm, sodium: e.target.value})}
                       placeholder="e.g., 137"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="potassium">Potassium (mEq/L)</Label>
                     <Input
                       id="potassium"
                       type="number"
                       step="0.1"
                       value={kidneyForm.potassium}
                       onChange={(e) => setKidneyForm({...kidneyForm, potassium: e.target.value})}
                       placeholder="e.g., 4.6"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="haemoglobin">Haemoglobin (gms)</Label>
                     <Input
                       id="haemoglobin"
                       type="number"
                       step="0.1"
                       value={kidneyForm.haemoglobin}
                       onChange={(e) => setKidneyForm({...kidneyForm, haemoglobin: e.target.value})}
                       placeholder="e.g., 15.4"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="whiteBloodCellCount">White Blood Cell Count (cells/cumm)</Label>
                     <Input
                       id="whiteBloodCellCount"
                       type="number"
                       value={kidneyForm.whiteBloodCellCount}
                       onChange={(e) => setKidneyForm({...kidneyForm, whiteBloodCellCount: e.target.value})}
                       placeholder="e.g., 9800"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="redBloodCellCount">Red Blood Cell Count (millions/cumm)</Label>
                     <Input
                       id="redBloodCellCount"
                       type="number"
                       step="0.1"
                       value={kidneyForm.redBloodCellCount}
                       onChange={(e) => setKidneyForm({...kidneyForm, redBloodCellCount: e.target.value})}
                       placeholder="e.g., 4.6"
                     />
                   </div>
                </div>
                <div className="mt-8">
                  <MedicalButton 
                    variant="medical" 
                    size="lg" 
                    className="w-full"
                    onClick={() => handleFormSubmit(kidneyForm, 'kidney')}
                    disabled={loading}
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Waves className="w-5 h-5" />}
                    {loading ? 'Analyzing...' : 'Predict Kidney Disease Risk'}
                  </MedicalButton>
                </div>
                {results.kidney && <PredictionResult result={results.kidney} diseaseType="kidney" />}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="stroke">
            <Card className="shadow-medical">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <Zap className="w-5 h-5" />
                  Stroke Risk Assessment
                </CardTitle>
                <CardDescription>
                  Cardiovascular and lifestyle factors for stroke prediction
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="stroke-gender">Gender (1=Male, 0=Female)</Label>
                    <Input
                      id="stroke-gender"
                      type="number"
                      min="0"
                      max="1"
                      value={strokeForm.gender}
                      onChange={(e) => setStrokeForm({...strokeForm, gender: e.target.value})}
                      placeholder="0 or 1"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="stroke-age">Age</Label>
                    <Input
                      id="stroke-age"
                      type="number"
                      value={strokeForm.age}
                      onChange={(e) => setStrokeForm({...strokeForm, age: e.target.value})}
                      placeholder="e.g., 67"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="hypertension">Hypertension (1=Yes, 0=No)</Label>
                    <Input
                      id="hypertension"
                      type="number"
                      min="0"
                      max="1"
                      value={strokeForm.hypertension}
                      onChange={(e) => setStrokeForm({...strokeForm, hypertension: e.target.value})}
                      placeholder="0 or 1"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="heartDisease">Heart Disease (1=Yes, 0=No)</Label>
                    <Input
                      id="heartDisease"
                      type="number"
                      min="0"
                      max="1"
                      value={strokeForm.heartDisease}
                      onChange={(e) => setStrokeForm({...strokeForm, heartDisease: e.target.value})}
                      placeholder="0 or 1"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="avgGlucoseLevel">Average Glucose Level (mg/dL)</Label>
                    <Input
                      id="avgGlucoseLevel"
                      type="number"
                      step="0.1"
                      value={strokeForm.avgGlucoseLevel}
                      onChange={(e) => setStrokeForm({...strokeForm, avgGlucoseLevel: e.target.value})}
                      placeholder="e.g., 228.69"
                    />
                  </div>
                   <div className="space-y-2">
                     <Label htmlFor="stroke-bmi">BMI</Label>
                     <Input
                       id="stroke-bmi"
                       type="number"
                       step="0.1"
                       value={strokeForm.bmi}
                       onChange={(e) => setStrokeForm({...strokeForm, bmi: e.target.value})}
                       placeholder="e.g., 36.6"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="everMarried">Ever Married (1=Yes, 0=No)</Label>
                     <Input
                       id="everMarried"
                       type="number"
                       min="0"
                       max="1"
                       value={strokeForm.everMarried}
                       onChange={(e) => setStrokeForm({...strokeForm, everMarried: e.target.value})}
                       placeholder="0 or 1"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="workType">Work Type (0-4)</Label>
                     <Input
                       id="workType"
                       type="number"
                       min="0"
                       max="4"
                       value={strokeForm.workType}
                       onChange={(e) => setStrokeForm({...strokeForm, workType: e.target.value})}
                       placeholder="0=Children, 1=Govt, 2=Never, 3=Private, 4=Self"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="residenceType">Residence Type (0=Rural, 1=Urban)</Label>
                     <Input
                       id="residenceType"
                       type="number"
                       min="0"
                       max="1"
                       value={strokeForm.residenceType}
                       onChange={(e) => setStrokeForm({...strokeForm, residenceType: e.target.value})}
                       placeholder="0 or 1"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="smokingStatus">Smoking Status (0-3)</Label>
                     <Input
                       id="smokingStatus"
                       type="number"
                       min="0"
                       max="3"
                       value={strokeForm.smokingStatus}
                       onChange={(e) => setStrokeForm({...strokeForm, smokingStatus: e.target.value})}
                       placeholder="0=Unknown, 1=Former, 2=Never, 3=Smokes"
                     />
                   </div>
                </div>
                <div className="mt-8">
                  <MedicalButton 
                    variant="medical" 
                    size="lg" 
                    className="w-full"
                    onClick={() => handleFormSubmit(strokeForm, 'stroke')}
                    disabled={loading}
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5" />}
                    {loading ? 'Analyzing...' : 'Predict Stroke Risk'}
                  </MedicalButton>
                </div>
                {results.stroke && <PredictionResult result={results.stroke} diseaseType="stroke" />}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="hypertension">
            <Card className="shadow-medical">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <Eye className="w-5 h-5" />
                  Hypertension Risk Assessment
                </CardTitle>
                <CardDescription>
                  Blood pressure and cardiovascular risk factors
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="hyp-age">Age</Label>
                    <Input
                      id="hyp-age"
                      type="number"
                      value={hypertensionForm.age}
                      onChange={(e) => setHypertensionForm({...hypertensionForm, age: e.target.value})}
                      placeholder="e.g., 55"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="hyp-sex">Sex (1=Male, 0=Female)</Label>
                    <Input
                      id="hyp-sex"
                      type="number"
                      min="0"
                      max="1"
                      value={hypertensionForm.sex}
                      onChange={(e) => setHypertensionForm({...hypertensionForm, sex: e.target.value})}
                      placeholder="0 or 1"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="hyp-restingBP">Resting Blood Pressure</Label>
                    <Input
                      id="hyp-restingBP"
                      type="number"
                      value={hypertensionForm.restingBP}
                      onChange={(e) => setHypertensionForm({...hypertensionForm, restingBP: e.target.value})}
                      placeholder="e.g., 140"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="hyp-cholesterol">Cholesterol (mg/dL)</Label>
                    <Input
                      id="hyp-cholesterol"
                      type="number"
                      value={hypertensionForm.cholesterol}
                      onChange={(e) => setHypertensionForm({...hypertensionForm, cholesterol: e.target.value})}
                      placeholder="e.g., 200"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="hyp-fastingBS">Fasting Blood Sugar (1=Yes, 0=No)</Label>
                    <Input
                      id="hyp-fastingBS"
                      type="number"
                      min="0"
                      max="1"
                      value={hypertensionForm.fastingBS}
                      onChange={(e) => setHypertensionForm({...hypertensionForm, fastingBS: e.target.value})}
                      placeholder="0 or 1"
                    />
                  </div>
                   <div className="space-y-2">
                     <Label htmlFor="hyp-maxHR">Maximum Heart Rate</Label>
                     <Input
                       id="hyp-maxHR"
                       type="number"
                       value={hypertensionForm.maxHR}
                       onChange={(e) => setHypertensionForm({...hypertensionForm, maxHR: e.target.value})}
                       placeholder="e.g., 150"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="hyp-chestPainType">Chest Pain Type (0-3)</Label>
                     <Input
                       id="hyp-chestPainType"
                       type="number"
                       min="0"
                       max="3"
                       value={hypertensionForm.chestPainType}
                       onChange={(e) => setHypertensionForm({...hypertensionForm, chestPainType: e.target.value})}
                       placeholder="0-3"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="hyp-restingECG">Resting ECG (0-2)</Label>
                     <Input
                       id="hyp-restingECG"
                       type="number"
                       min="0"
                       max="2"
                       value={hypertensionForm.restingECG}
                       onChange={(e) => setHypertensionForm({...hypertensionForm, restingECG: e.target.value})}
                       placeholder="0-2"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="hyp-exerciseAngina">Exercise Induced Angina (1=Yes, 0=No)</Label>
                     <Input
                       id="hyp-exerciseAngina"
                       type="number"
                       min="0"
                       max="1"
                       value={hypertensionForm.exerciseAngina}
                       onChange={(e) => setHypertensionForm({...hypertensionForm, exerciseAngina: e.target.value})}
                       placeholder="0 or 1"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="hyp-oldpeak">ST Depression</Label>
                     <Input
                       id="hyp-oldpeak"
                       type="number"
                       step="0.1"
                       value={hypertensionForm.oldpeak}
                       onChange={(e) => setHypertensionForm({...hypertensionForm, oldpeak: e.target.value})}
                       placeholder="e.g., 2.3"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="hyp-stSlope">ST Slope (0-2)</Label>
                     <Input
                       id="hyp-stSlope"
                       type="number"
                       min="0"
                       max="2"
                       value={hypertensionForm.stSlope}
                       onChange={(e) => setHypertensionForm({...hypertensionForm, stSlope: e.target.value})}
                       placeholder="0-2"
                     />
                   </div>
                </div>
                <div className="mt-8">
                  <MedicalButton 
                    variant="medical" 
                    size="lg" 
                    className="w-full"
                    onClick={() => handleFormSubmit(hypertensionForm, 'hypertension')}
                    disabled={loading}
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Eye className="w-5 h-5" />}
                    {loading ? 'Analyzing...' : 'Predict Hypertension Risk'}
                  </MedicalButton>
                </div>
                {results.hypertension && <PredictionResult result={results.hypertension} diseaseType="hypertension" />}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="general">
            <Card className="shadow-medical">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <Stethoscope className="w-5 h-5" />
                  Comprehensive Health Assessment
                </CardTitle>
                <CardDescription>
                  General health parameters for multiple disease prediction
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Stethoscope className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Coming Soon</h3>
                  <p className="text-muted-foreground mb-6">
                    Our comprehensive multi-disease prediction model is in development
                  </p>
                  <MedicalButton 
                    variant="outline"
                    onClick={() => toast({
                      title: "Get Notified",
                      description: "You'll be notified when our comprehensive multi-disease prediction model is ready!",
                    })}
                  >
                    Get Notified
                  </MedicalButton>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}