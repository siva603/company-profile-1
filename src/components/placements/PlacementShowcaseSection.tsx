import React, { memo } from 'react';
import { motion } from 'motion/react';
import { PlacementCard } from './PlacementCard';
import { PlacementRecord } from './types';

const MOCK_PLACEMENTS: PlacementRecord[] = [
  {
    id: '1',
    college: 'VNR Vignana Jyothi Institute',
    date: 'OCTOBER 2025',
    studentsPlaced: 145,
    companies: ['Google', 'Microsoft', 'Amazon', 'Adobe'],
    highlights: ['Highest Package: 45 LPA', '95% Selection Rate', 'Core Engineering Roles', 'Direct Campus Hiring'],
    images: [
      'https://picsum.photos/seed/campus-vnr-1/800/800',
      'https://picsum.photos/seed/campus-vnr-2/600/600',
      'https://picsum.photos/seed/campus-vnr-3/500/500',
      'https://picsum.photos/seed/campus-vnr-4/400/400'
    ]
  },
  {
    id: '2',
    college: 'CBIT Hyderabad',
    date: 'NOVEMBER 2025',
    studentsPlaced: 210,
    companies: ['ServiceNow', 'Oracle', 'Salesforce', 'Uber'],
    highlights: ['Product Based Focus', 'Bulk Hiring Drive', 'AI/ML Specialization', 'Internship + PPO'],
    images: [
      'https://picsum.photos/seed/campus-cbit-1/800/800',
      'https://picsum.photos/seed/campus-cbit-2/600/600',
      'https://picsum.photos/seed/campus-cbit-3/500/500',
      'https://picsum.photos/seed/campus-cbit-4/400/400'
    ]
  },
  {
    id: '3',
    college: 'JNTU College of Engineering',
    date: 'DECEMBER 2025',
    studentsPlaced: 180,
    companies: ['TCS', 'Infosys', 'Wipro', 'Accenture'],
    highlights: ['Mass Recruitment', 'System Engineer Roles', 'Technical Assessment', 'HR Round Support'],
    images: [
      'https://picsum.photos/seed/campus-jntu-1/800/800',
      'https://picsum.photos/seed/campus-jntu-2/600/600',
      'https://picsum.photos/seed/campus-jntu-3/500/500',
      'https://picsum.photos/seed/campus-jntu-4/400/400'
    ]
  },
  {
    id: '4',
    college: 'Vasavi College of Engineering',
    date: 'JANUARY 2026',
    studentsPlaced: 120,
    companies: ['Qualcomm', 'Intel', 'NVIDIA', 'AMD'],
    highlights: ['Hardware & VLSI', 'Embedded Systems', 'R&D Opportunities', 'Premium Packages'],
    images: [
      'https://picsum.photos/seed/campus-vasavi-1/800/800',
      'https://picsum.photos/seed/campus-vasavi-2/600/600',
      'https://picsum.photos/seed/campus-vasavi-3/500/500',
      'https://picsum.photos/seed/campus-vasavi-4/400/400'
    ]
  }
];

export const PlacementShowcaseSection = memo(() => {
  return (
    <section className="max-w-7xl mx-auto px-6 space-y-32">
      <div className="space-y-32">
        {MOCK_PLACEMENTS.map((record, index) => (
          <PlacementCard key={record.id} record={record} index={index} />
        ))}
      </div>
    </section>
  );
});
