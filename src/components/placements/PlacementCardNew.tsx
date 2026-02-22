import React, { memo, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { PlacementGallery } from './PlacementGallery';
import { PlacementHighlightPanel } from './PlacementHighlightPanel';

interface PlacementCardNewProps {
  data: {
    college: string;
    driveTitle: string;
    date: string;
    studentsPlaced: string;
    students: string[];
    companies: string[];
    images: string[];
    highlights: string[];
  };
  index: number;
}

export const PlacementCardNew = memo(({ data, index }: PlacementCardNewProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % data.images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isPaused, data.images.length]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="group flex flex-col lg:flex-row gap-12 lg:gap-16 items-center"
    >
      {/* Left Side: Dynamic Gallery */}
      <div className="lg:w-[55%] w-full h-[350px] md:h-[500px]">
        <PlacementGallery
          images={data.images}
          activeIndex={activeIndex}
          setActiveIndex={setActiveIndex}
          isPaused={isPaused}
        />
      </div>

      {/* Right Side: Highlight Panel */}
      <div className="lg:w-[45%] w-full">
        <PlacementHighlightPanel
          college={data.college}
          driveTitle={data.driveTitle}
          date={data.date}
          studentsPlaced={data.studentsPlaced}
          companies={data.companies}
        />
      </div>
    </motion.div>
  );
});
