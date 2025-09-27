'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Upload, CheckCircle, User, Video, FileText, ArrowLeft, ArrowRight } from 'lucide-react';
import PlayerInfoForm from './_components/player-info-form';
import VideoUploadForm from './_components/video-upload-form';
import ReviewSubmission from './_components/review-submission';

const STEPS = [
  { id: 1, title: 'Player Information', icon: User },
  { id: 2, title: 'Video Upload', icon: Video },
  { id: 3, title: 'Review & Submit', icon: FileText },
];

export default function UploadPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    playerInfo: {},
    videos: [],
    endorsements: [],
  });

  const updateFormData = (step: string, data: any) => {
    setFormData(prev => ({
      ...prev,
      [step]: data,
    }));
  };

  const nextStep = () => {
    if (currentStep < STEPS.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    // Here you would submit the form data to your API
    console.log('Submitting form data:', formData);
    // For now, we'll just show a success message
    alert('Profile submitted successfully!');
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <PlayerInfoForm
            data={formData.playerInfo}
            onUpdate={(data: any) => updateFormData('playerInfo', data)}
            onNext={nextStep}
          />
        );
      case 2:
        return (
          <VideoUploadForm
            data={formData.videos}
            onUpdate={(data: any[]) => updateFormData('videos', data)}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 3:
        return (
          <ReviewSubmission
            formData={formData}
            onSubmit={handleSubmit}
            onPrev={prevStep}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-field-green/5 to-trust-blue/5 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Upload Your Player Profile
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Showcase your football talent to scouts and coaches across Ghana and beyond.
            Complete your profile in three simple steps.
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between max-w-2xl mx-auto">
            {STEPS.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                      currentStep === step.id
                        ? 'bg-field-green text-white border-field-green'
                        : currentStep > step.id
                        ? 'bg-trust-blue text-white border-trust-blue'
                        : 'bg-white text-slate-400 border-slate-300'
                    }`}
                  >
                    {currentStep > step.id ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <step.icon className="w-6 h-6" />
                    )}
                  </div>
                  <span
                    className={`text-sm font-medium mt-2 text-center ${
                      currentStep >= step.id ? 'text-slate-900' : 'text-slate-400'
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
                {index < STEPS.length - 1 && (
                  <div
                    className={`w-16 h-0.5 mx-4 transition-all duration-300 ${
                      currentStep > step.id ? 'bg-trust-blue' : 'bg-slate-300'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <Card className="shadow-lg">
          <div className="p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {renderStepContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </Card>

        {/* Help Text */}
        <div className="text-center mt-8">
          <p className="text-sm text-slate-500">
            Need help? Contact our support team at{' '}
            <a
              href="mailto:support@hiddengems.gh"
              className="text-field-green hover:text-field-green/80 font-medium"
            >
              support@hiddengems.gh
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
