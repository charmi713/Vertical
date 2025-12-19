
import { StudioType, StudioConfig } from './types';

export const STUDIOS: StudioConfig[] = [
  {
    id: StudioType.HEALTHCARE,
    title: 'Healthcare AI Studio',
    description: 'Advanced medical imaging diagnostics and patient risk profiling.',
    icon: '🏥',
    color: 'from-blue-600 to-cyan-500',
    accent: 'text-cyan-400',
    features: ['Imaging Analysis', 'Risk Assessment', 'Symptom Modeling']
  },
  {
    id: StudioType.FINANCE,
    title: 'Finance AI Studio',
    description: 'High-precision fraud detection and predictive risk modeling.',
    icon: '⚖️',
    color: 'from-emerald-600 to-teal-500',
    accent: 'text-emerald-400',
    features: ['Fraud Detection', 'Market Sentiment', 'Asset Risk']
  },
  {
    id: StudioType.RETAIL,
    title: 'Retail AI Studio',
    description: 'Hyper-personalized recommendation engines and supply optimization.',
    icon: '🛍️',
    color: 'from-purple-600 to-pink-500',
    accent: 'text-pink-400',
    features: ['Personalization', 'Demand Forecasting', 'Inventory AI']
  },
  {
    id: StudioType.EDUCATION,
    title: 'Education AI Studio',
    description: 'Generative AI tutors and intelligent grading assistants.',
    icon: '🎓',
    color: 'from-amber-600 to-orange-500',
    accent: 'text-amber-400',
    features: ['Adaptive Tutoring', 'Automated Grading', 'Curriculum Gen']
  }
];
