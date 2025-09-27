'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  User, 
  MapPin, 
  Video, 
  PlayCircle,
  Send,
  CheckCircle
} from 'lucide-react';

interface ReviewSubmissionProps {
  formData: {
    playerInfo: any;
    videos: any[];
    endorsements?: any[];
  };
  onSubmit: () => void;
  onPrev: () => void;
}

export default function ReviewSubmission({ formData, onSubmit, onPrev }: ReviewSubmissionProps) {
  const { playerInfo, videos } = formData;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Review Your Profile</h2>
        <p className="text-slate-600">
          Please review your information before submitting. You can go back to make changes if needed.
        </p>
      </div>

      {/* Player Information Review */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center">
          <User className="w-5 h-5 mr-2 text-field-green" />
          Player Information
        </h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div>
              <span className="text-sm font-medium text-slate-500">Name</span>
              <p className="text-slate-900">{playerInfo.name}</p>
            </div>
            <div>
              <span className="text-sm font-medium text-slate-500">Age</span>
              <p className="text-slate-900">{playerInfo.age} years old</p>
            </div>
            <div>
              <span className="text-sm font-medium text-slate-500">Position</span>
              <Badge variant="secondary" className="mt-1">
                {playerInfo.position}
              </Badge>
            </div>
            {playerInfo.height_cm && (
              <div>
                <span className="text-sm font-medium text-slate-500">Height</span>
                <p className="text-slate-900">{playerInfo.height_cm} cm</p>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <div>
              <span className="text-sm font-medium text-slate-500">Region</span>
              <p className="text-slate-900 flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                {playerInfo.region}
              </p>
            </div>
            {playerInfo.club && (
              <div>
                <span className="text-sm font-medium text-slate-500">Current Club</span>
                <p className="text-slate-900">{playerInfo.club}</p>
              </div>
            )}
            <div>
              <span className="text-sm font-medium text-slate-500">Email</span>
              <p className="text-slate-900">{playerInfo.email}</p>
            </div>
            {playerInfo.phone && (
              <div>
                <span className="text-sm font-medium text-slate-500">Phone</span>
                <p className="text-slate-900">{playerInfo.phone}</p>
              </div>
            )}
          </div>
        </div>

        {playerInfo.bio && (
          <div className="mt-4">
            <span className="text-sm font-medium text-slate-500">Bio</span>
            <p className="text-slate-900 mt-1 leading-relaxed">{playerInfo.bio}</p>
          </div>
        )}
      </Card>

      {/* Videos Review */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center">
          <Video className="w-5 h-5 mr-2 text-field-green" />
          Uploaded Videos ({videos.length})
        </h3>

        <div className="grid md:grid-cols-2 gap-4">
          {videos.map((video, index) => (
            <div key={video.id} className="border rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <div className="w-16 h-12 bg-slate-200 rounded flex items-center justify-center flex-shrink-0">
                  <PlayCircle className="w-5 h-5 text-slate-500" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-slate-900">{video.title}</h4>
                  <p className="text-sm text-slate-500">{video.file.name}</p>
                  {video.description && (
                    <p className="text-sm text-slate-600 mt-1">{video.description}</p>
                  )}
                  <div className="flex items-center text-green-600 text-sm mt-2">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Ready for upload
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Submission Guidelines */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <h3 className="text-lg font-semibold mb-3 text-blue-900">
          What happens next?
        </h3>
        <div className="space-y-2 text-blue-800">
          <p className="flex items-start">
            <span className="font-medium mr-2">1.</span>
            Your profile will be reviewed by our team within 24-48 hours
          </p>
          <p className="flex items-start">
            <span className="font-medium mr-2">2.</span>
            Once approved, your profile will be visible to scouts and coaches
          </p>
          <p className="flex items-start">
            <span className="font-medium mr-2">3.</span>
            You'll receive notifications when scouts view or contact you
          </p>
          <p className="flex items-start">
            <span className="font-medium mr-2">4.</span>
            You can update your profile and add more videos anytime
          </p>
        </div>
      </Card>

      {/* Terms and Privacy */}
      <div className="bg-slate-50 rounded-lg p-4">
        <label className="flex items-start space-x-3">
          <input
            type="checkbox"
            required
            className="mt-1 rounded border-slate-300 text-field-green focus:ring-field-green"
          />
          <span className="text-sm text-slate-700">
            I agree to the{' '}
            <a href="/terms" className="text-field-green hover:underline">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="/privacy" className="text-field-green hover:underline">
              Privacy Policy
            </a>
            . I understand that my profile will be visible to registered scouts and coaches.
          </span>
        </label>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-6">
        <Button variant="outline" onClick={onPrev}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Videos
        </Button>

        <Button onClick={onSubmit} className="px-8">
          <Send className="w-4 h-4 mr-2" />
          Submit Profile
        </Button>
      </div>
    </div>
  );
}
