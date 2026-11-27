import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface PageContainerProps {
  children: ReactNode;
  className?: string;
  noTopPadding?: boolean;
}

export function PageContainer({
  children,
  className = '',
  noTopPadding = false,
}: PageContainerProps) {
  return (
    <motion.main
      id="main-content"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={`min-h-dvh ${noTopPadding ? '' : 'pt-[74px]'} ${className}`}
    >
      {children}
    </motion.main>
  );
}
