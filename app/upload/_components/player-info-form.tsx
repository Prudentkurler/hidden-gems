'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, User, MapPin, Users, Ruler } from 'lucide-react';

interface PlayerInfoFormProps {
  data: any;
  onUpdate: (data: any) => void;
  onNext: () => void;
}

const POSITIONS = [
  'Goalkeeper', 'Right Back', 'Left Back', 'Centre Back', 'Defensive Midfielder',
  'Central Midfielder', 'Attacking Midfielder', 'Right Winger', 'Left Winger', 'Striker'
];

const REGIONS = [
  'Greater Accra', 'Ashanti', 'Western', 'Northern', 'Eastern', 'Central',
  'Upper East', 'Upper West', 'Volta', 'Brong Ahafo'
];

export default function PlayerInfoForm({ data, onUpdate, onNext }: PlayerInfoFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    position: '',
    region: '',
    club: '',
    height_cm: '',
    phone: '',
    email: '',
    bio: '',
    ...data,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    onUpdate(formData);
  }, [formData, onUpdate]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.age || parseInt(formData.age) < 16 || parseInt(formData.age) > 25) {
      newErrors.age = 'Age must be between 16 and 25';
    }
    if (!formData.position) newErrors.position = 'Position is required';
    if (!formData.region) newErrors.region = 'Region is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.bio.trim()) newErrors.bio = 'Bio is required';
    if (formData.bio.length < 50) newErrors.bio = 'Bio must be at least 50 characters';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onNext();
    }
  };

  const updateField = (field: string, value: string) => {
    setFormData((prev: typeof formData) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev: Record<string, string>) => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        {/* Basic Information */}
        <div>
          <h3 className="text-xl font-semibold mb-4 flex items-center">
            <User className="w-5 h-5 mr-2 text-field-green" />
            Basic Information
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Full Name *
              </label>
              <Input
                value={formData.name}
                onChange={(e) => updateField('name', e.target.value)}
                placeholder="Enter your full name"
                className={errors.name ? 'border-red-500' : ''}
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Age *
              </label>
              <Input
                type="number"
                min="16"
                max="25"
                value={formData.age}
                onChange={(e) => updateField('age', e.target.value)}
                placeholder="Your age"
                className={errors.age ? 'border-red-500' : ''}
              />
              {errors.age && <p className="text-red-500 text-sm mt-1">{errors.age}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Height (cm)
              </label>
              <Input
                type="number"
                min="150"
                max="220"
                value={formData.height_cm}
                onChange={(e) => updateField('height_cm', e.target.value)}
                placeholder="Your height in cm"
              />
            </div>
          </div>
        </div>

        {/* Football Information */}
        <div>
          <h3 className="text-xl font-semibold mb-4 flex items-center">
            <Users className="w-5 h-5 mr-2 text-field-green" />
            Football Details
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Position *
              </label>
              <select
                value={formData.position}
                onChange={(e) => updateField('position', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-field-green focus:border-transparent ${
                  errors.position ? 'border-red-500' : 'border-slate-300'
                }`}
              >
                <option value="">Select your position</option>
                {POSITIONS.map(position => (
                  <option key={position} value={position}>{position}</option>
                ))}
              </select>
              {errors.position && <p className="text-red-500 text-sm mt-1">{errors.position}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Current Club
              </label>
              <Input
                value={formData.club}
                onChange={(e) => updateField('club', e.target.value)}
                placeholder="Your current club (if any)"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Region *
              </label>
              <select
                value={formData.region}
                onChange={(e) => updateField('region', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-field-green focus:border-transparent ${
                  errors.region ? 'border-red-500' : 'border-slate-300'
                }`}
              >
                <option value="">Select your region</option>
                {REGIONS.map(region => (
                  <option key={region} value={region}>{region}</option>
                ))}
              </select>
              {errors.region && <p className="text-red-500 text-sm mt-1">{errors.region}</p>}
            </div>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div>
        <h3 className="text-xl font-semibold mb-4 flex items-center">
          <MapPin className="w-5 h-5 mr-2 text-field-green" />
          Contact Information
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Email Address *
            </label>
            <Input
              type="email"
              value={formData.email}
              onChange={(e) => updateField('email', e.target.value)}
              placeholder="your.email@example.com"
              className={errors.email ? 'border-red-500' : ''}
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Phone Number
            </label>
            <Input
              value={formData.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              placeholder="+233 XX XXX XXXX"
            />
          </div>
        </div>
      </div>

      {/* Bio */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          About You *
        </label>
        <textarea
          value={formData.bio}
          onChange={(e) => updateField('bio', e.target.value)}
          placeholder="Tell scouts about your playing style, achievements, and goals..."
          rows={4}
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-field-green focus:border-transparent resize-none ${
            errors.bio ? 'border-red-500' : 'border-slate-300'
          }`}
        />
        <div className="flex justify-between items-center mt-1">
          {errors.bio && <p className="text-red-500 text-sm">{errors.bio}</p>}
          <p className="text-sm text-slate-500 ml-auto">
            {formData.bio.length}/500 characters
          </p>
        </div>
      </div>

      <div className="flex justify-end">
        <Button type="submit" className="px-8">
          Continue to Video Upload
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </form>
  );
}
