import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface DirectionalArrowProps {
  className?: string;
}

export const DirectionalArrow: React.FC<DirectionalArrowProps> = ({ className = 'h-4 w-4' }) => {
  const { isRtl } = useLanguage();
  return isRtl ? (
    <ArrowLeft className={className} aria-hidden="true" />
  ) : (
    <ArrowRight className={className} aria-hidden="true" />
  );
};
