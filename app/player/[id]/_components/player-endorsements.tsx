import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Quote } from 'lucide-react';

interface Endorsement {
  text: string;
  by: string;
  role: string;
  avatar?: string;
}

interface PlayerEndorsementsProps {
  endorsements: Endorsement[];
}

export function PlayerEndorsements({ endorsements }: PlayerEndorsementsProps) {
  if (endorsements.length === 0) return null;

  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold mb-4">Endorsements</h3>
        <div className="space-y-4">
          {endorsements.map((endorsement, index) => (
            <div key={index} className="border-l-4 border-field-green pl-4">
              <div className="flex items-start space-x-3">
                <Quote className="w-5 h-5 text-field-green flex-shrink-0 mt-1" />
                <div>
                  <p className="text-slate-700 italic mb-2">"{endorsement.text}"</p>
                  <div className="flex items-center space-x-2">
                    {endorsement.avatar && (
                      <img
                        src={endorsement.avatar}
                        alt={endorsement.by}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                    )}
                    <div>
                      <p className="font-medium text-slate-900">{endorsement.by}</p>
                      <p className="text-sm text-slate-600">{endorsement.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
