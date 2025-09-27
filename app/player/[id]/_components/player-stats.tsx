import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

interface PlayerStatsProps {
  stats: {
    goals: number;
    assists: number;
    appearances: number;
    yellowCards?: number;
    redCards?: number;
    cleanSheets?: number;
  };
}

export function PlayerStats({ stats }: PlayerStatsProps) {
  const statItems = [
    { label: 'Goals', value: stats.goals },
    { label: 'Assists', value: stats.assists },
    { label: 'Appearances', value: stats.appearances },
  ];

  if (stats.yellowCards !== undefined) {
    statItems.push({ label: 'Yellow Cards', value: stats.yellowCards });
  }
  
  if (stats.redCards !== undefined) {
    statItems.push({ label: 'Red Cards', value: stats.redCards });
  }
  
  if (stats.cleanSheets !== undefined) {
    statItems.push({ label: 'Clean Sheets', value: stats.cleanSheets });
  }

  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold mb-4">Season Statistics</h3>
        <div className="grid grid-cols-3 gap-4">
          {statItems.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-field-green">
                {stat.value}
              </div>
              <div className="text-sm text-slate-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
