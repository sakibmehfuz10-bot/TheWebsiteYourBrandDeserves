import { motion, useInView } from 'motion/react';
import React, { useRef } from 'react';

interface BlurTextProps {
  text: string;
  delay?: number;
  className?: string;
  elementType?: React.ElementType;
}

export function BlurText({ text, delay = 0, className = '', elementType = 'div' }: BlurTextProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });
  const words = text.split(' ');

  const MotionTag = motion.create(elementType as any);

  return (
    <MotionTag ref={ref} className={className}>
      {words.map((word, index) => {
        return (
          <motion.span
            key={index}
            initial={{ filter: 'blur(10px)', opacity: 0, y: 50 }}
            animate={
              isInView
                ? { filter: 'blur(0px)', opacity: 1, y: 0 }
                : { filter: 'blur(10px)', opacity: 0, y: 50 }
            }
            transition={{
              duration: 0.7,
              delay: delay + index * 0.1,
              ease: [0.25, 0.4, 0.25, 1],
            }}
            className="inline-block mr-[0.25em] last:mr-0"
          >
            {word}
          </motion.span>
        );
      })}
    </MotionTag>
  );
}
