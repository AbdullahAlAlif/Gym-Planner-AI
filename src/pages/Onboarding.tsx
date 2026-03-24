import { useState } from "react";
import { useAuth } from '../context/AuthContext';
import { RedirectToSignIn, SignedIn } from '@neondatabase/neon-js/auth/react';
import { Card } from '../components/ui/Card';
import { Select } from '../components/ui/Select';
import { Textarea } from '../components/ui/TextArea';
import { Button } from '../components/ui/Button';
import { ArrowRight, Loader } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import type { UserProfile } from "../types";

const goalOptions = [
  { value: 'weightLoss', label: 'Lose Weight' },
  { value: 'bulk', label: 'Build Muscle' },
  { value: 'fitness', label: 'Maintain Fitness' },
  { value: 'cut', label: 'Lose Fat' },
  { value: 'strength', label: 'Increase Strength' },
  { value: 'endurance', label: 'Improve Stamina' },
];

const experienceOptions = [
  { value: 'beginner', label: 'Beginner (0-6 months)' },
  { value: 'intermediate', label: 'Intermediate (6-12 months)' },
  { value: 'advanced', label: 'Advanced (1+ years)' },
];

const daysOptions = [
  { value: '3', label: '3 days/week' },
  { value: '4', label: '4 days/week' },
  { value: '5', label: '5 days/week' },
];

const sessionLengthOptions = [
  { value: '30', label: '30 minutes' },
  { value: '60', label: '1 hour' },
  { value: '90', label: '1.5 hours' },
  { value: '120', label: '2 hours' },
];

const equipmentOptions = [
  { value: 'none', label: 'Home Training' },
  { value: 'basic', label: 'Basic Equipment (dumbbells, resistance bands)' },
  { value: 'full', label: 'Full Gym Access' },
];

const splitOptions = [
  { value: 'fullBody', label: 'Full Body' },
  { value: 'upperLower', label: 'Upper/Lower Split' },
  { value: 'pushPullLegs', label: 'Push/Pull/Legs Split' },
  { value: 'broSplit', label: 'Bro Split (Chest, Back, Shoulders, Arms, Legs)' },
  { value: 'custom', label: 'Let AI decide' },
];

const Onboarding = () => {
  const { user, saveProfile, generatePlan } = useAuth(); 
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    goal: 'weightLoss',
    experience: 'beginner',
    days: '3',
    sessionLength: '30',
    equipment: 'none',
    split: 'fullBody',
    injuries: '',
  });

  function updateFormData(field: string, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }
  
  async function handleQuestionnire(e: React.SubmitEvent) {
    e.preventDefault();
    
    // Validate all required fields are filled
    if (!formData.goal || !formData.experience || !formData.days || !formData.sessionLength || !formData.equipment || !formData.split) {
      setError("Please fill in all required fields");
      return;
    }
    
    setError(""); // Clear previous errors
    setIsGenerating(true); // Set loading state immediately
    
    const profile: Omit<UserProfile, "userId" | "updatedAt"> = {
    goal: formData.goal as UserProfile["goal"],
    experience: formData.experience as UserProfile["experience"],
    days: parseInt(formData.days),
    sessionLength: parseInt(formData.sessionLength),
    equipment: formData.equipment as UserProfile["equipment"],
    split: formData.split as UserProfile["split"],  
    injuries: formData.injuries || undefined,
  };
  
  try {
      await saveProfile(profile);
      //console.log("Profile saved successfully!");
      //console.log("profile:", profile);
      await generatePlan();
      navigate("/profile");
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Failed to save profile";
      //console.error("Profile save error:", errorMsg);
      setError(errorMsg);
    } finally {
      setIsGenerating(false);
  }
  }

  if (!user ) {
    return <RedirectToSignIn/>;
  }


  return (
    <SignedIn>
      <div className='min-h-screen pt-24 pb-12 px-6'>
        <div className="max-w-xl mx-auto">
          {!isGenerating ? <Card variant='bordered'>
            <h1 className='text-2xl font-bold mb-2'>Tell Us About Yourself</h1>
            <p className='text-muted-foreground mb-6'>Help us personalize your fitness journey by sharing some details about your goals and experience.</p>
            <form className='space-y-6' onSubmit={handleQuestionnire}>
              {error && (
                <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                  {error}
                </div>
              )}
              <Select id='goal' label="What is your primary fitness goal?" options={goalOptions} value={formData.goal} onChange={(e) => updateFormData('goal', e.target.value)}/>
              <Select id='experience' label="What is your current fitness experience?" options={experienceOptions} value={formData.experience} onChange={(e) => updateFormData('experience', e.target.value)} />
              <div className='grid grid-cols-2 gap-4'>
                <Select id='days' label="Days per week " options={daysOptions} value={formData.days} onChange={(e) => updateFormData('days', e.target.value)} />
                <Select id='sessionLength' label="Session Length" options={sessionLengthOptions} value={formData.sessionLength} onChange={(e) => updateFormData('sessionLength', e.target.value)} />
              </div>
              <Select id='equipment' label="What equipment do you have available?" options={equipmentOptions} value={formData.equipment} onChange={(e) => updateFormData('equipment', e.target.value)} />
              <Select id='split' label="How would you like to split your workouts?" options={splitOptions} value={formData.split} onChange={(e) => updateFormData('split', e.target.value)} />
              <Textarea id='injuries' label="Do you have any injuries or limitations we should know about?" value={formData.injuries} onChange={(e) => updateFormData('injuries', e.target.value)} />
              <div className="flex justify-end ">
                <Button type="submit" disabled={isGenerating} className='gap-2'>
                  {isGenerating ? 'Generating...' : 'Generate My Plan'} <ArrowRight className='w-4 h-4'/>
                  </Button>
              </div>
            </form>
          </Card> : <Card variant="bordered" className="text-center py-16" >
            <Loader className="animate-spin mx-auto" />
            <p className="text-center py-5 ">Generating your personalized workout plan...</p>
          </Card>}
        </div>
      </div>
    </SignedIn>
  )
}

export default Onboarding 