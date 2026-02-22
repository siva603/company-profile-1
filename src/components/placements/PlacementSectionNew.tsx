import React, { memo, useEffect, useState } from 'react';
import { PlacementCardNew } from './PlacementCardNew';
import placementsData from '../../data/mock/placements_new.json';

export const PlacementSectionNew = memo(() => {
  return (
    <section className="max-w-7xl mx-auto px-6 space-y-40">
      {placementsData.map((placement, index) => (
        <PlacementCardNew key={placement.id} data={placement} index={index} />
      ))}
    </section>
  );
});
