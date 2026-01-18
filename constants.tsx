import React from 'react';
import { 
  Activity, 
  Heart, 
  Brain, 
  Eye, 
  ClipboardList, 
  Stethoscope, 
  LayoutGrid,
  Droplets
} from 'lucide-react';
import { Assessment, HealthByte } from './types';

export const HEALTH_BYTES: HealthByte[] = [
  {
    id: '1',
    title: 'Scrolling Endlessly?',
    description: 'Understanding the hidden impact of constant screen time on your well-being.',
    imageUrl: 'https://picsum.photos/seed/screen/400/300'
  },
  {
    id: '2',
    title: 'Mindful Morning',
    description: 'Start your day with 5 minutes of meditation for better mental clarity.',
    imageUrl: 'https://picsum.photos/seed/meditate/400/300'
  },
  {
    id: '3',
    title: 'Stay Hydrated',
    description: 'The science behind drinking 8 glasses of water every single day.',
    imageUrl: 'https://picsum.photos/seed/water/400/300'
  }
];

export const ASSESSMENTS: Assessment[] = [
  {
    id: 'diabetes',
    title: 'Diabetes',
    description: 'Are you at risk of developing Type 2 Diabetes?',
    ageRange: 'For Age 20 and above',
    questions: 6,
    timeMinutes: 1,
    icon: 'droplet',
    color: 'bg-blue-50 text-blue-500'
  },
  {
    id: 'heart',
    title: 'Heart Diseases',
    description: 'Are you at risk of developing heart diseases in the next 10 years?',
    ageRange: 'For Age 30 to 75 years',
    questions: 9,
    timeMinutes: 1,
    icon: 'heart',
    color: 'bg-red-50 text-red-500'
  },
  {
    id: 'emotional',
    title: 'Emotional Health',
    description: 'Are you feeling stressed, depressed or anxious?',
    ageRange: 'For Age 18 years and above',
    questions: 21,
    timeMinutes: 3,
    icon: 'brain',
    color: 'bg-green-50 text-green-500'
  },
  {
    id: 'cancer',
    title: 'Cancer risk',
    description: 'Get your cancer risk assessment report.',
    ageRange: 'For Age Group 18+ years',
    questions: 25,
    timeMinutes: 5,
    icon: 'stethoscope',
    color: 'bg-pink-50 text-pink-500'
  },
  {
    id: 'pcos',
    title: "PCOS (Women's Health)",
    description: 'Irregular Periods? Know your risk of developing PCOS.',
    ageRange: 'For Age Group 20 to 48 years females',
    questions: 10,
    timeMinutes: 2,
    icon: 'activity',
    color: 'bg-rose-50 text-rose-500'
  },
  {
    id: 'vision',
    title: 'Visual Sharpness',
    description: 'Worried about your clarity of vision?',
    ageRange: 'For Age 18 years and above',
    questions: 24,
    timeMinutes: 2,
    icon: 'eye',
    color: 'bg-indigo-50 text-indigo-500'
  }
];

export interface ConditionItem {
  id: string;
  title: string;
  description: string;
  sources: { name: string; url: string }[];
}

export const CONDITIONS_LIST: ConditionItem[] = [
  {
    id: 'diabetes-2',
    title: 'Diabetes (Type 2)',
    description: 'Diabetes type 2 can be caused by combination of resistance to insulin action and inadequate compensatory insulin secretory response.',
    sources: [{ name: 'Diabetes Journals', url: 'https://diabetesjournals.org/' }]
  },
  {
    id: 'diabetes-1',
    title: 'Diabetes (Type 1)',
    description: 'Absolute deficiency of insulin secretion which can be identified by serological evidence of autoimmune process occurring in Pancreatic islets by genetic markers',
    sources: [{ name: 'Diabetes Journals', url: 'https://diabetesjournals.org/' }]
  },
  {
    id: 'hypertension',
    title: 'Hypertension (High BP)',
    description: 'Hypertension is a common disease that develops when blood flows through your arteries at higher-than-normal pressures.',
    sources: [{ name: 'National Lung Institute', url: 'https://www.nhlbi.nih.gov/' }]
  },
  {
    id: 'thyroid',
    title: 'Thyroid (Under Active/ Hypothyroid)',
    description: "Underactive thyroid is a condition in which your thyroid gland doesn't produce enough of certain crucial hormones needed for metabolism and energy. Primary Hypothyroidism is due to the thyroid gland issues such as autoimmune destruction, radiation/surgery to thyroid, iodine deficiency, TSH levels are high. Secondary hypothyroidism- Caused by diseases in pituitary or hypothalamus and TSH levels are usually low.",
    sources: [
      { name: 'Mayo Clinic', url: 'https://www.mayoclinic.org/' },
      { name: 'MSD Manuals', url: 'https://www.msdmanuals.com/' }
    ]
  },
  {
    id: 'asthma',
    title: 'Asthma',
    description: 'Asthma is a condition in which your airways narrow and swell and may produce extra mucus. This can make breathing difficult and trigger coughing, a whistling sound (wheezing) when you breathe out and shortness of breath.',
    sources: [{ name: 'Mayo Clinic', url: 'https://www.mayoclinic.org/' }]
  },
  {
    id: 'cad',
    title: 'Coronary Artery Disease – CAD (Heart Disease)',
    description: 'CAD develops when the major blood vessels that supply blood to your heart become damaged or diseased. Cholesterol-containing deposits (plaques) in your coronary arteries and inflammation are usually to blame for coronary artery disease.',
    sources: [{ name: 'Mayo Clinic', url: 'https://www.mayoclinic.org/' }]
  },
  {
    id: 'copd',
    title: 'Chronic Obstructive Pulmonary Disorder (COPD)',
    description: 'This is a chronic inflammatory lung disease that causes obstructed airflow from the lungs. Emphysema and chronic bronchitis are the two most common conditions that contribute to COPD. These two conditions usually occur together and can vary in severity among individuals with COPD.',
    sources: [{ name: 'Mayo Clinic', url: 'https://www.mayoclinic.org/' }]
  },
  {
    id: 'anemia',
    title: 'Anemia (Iron Deficiency)',
    description: "This is a condition in which blood lacks adequate healthy red blood cells that carry oxygen to the body's tissues. Iron is required to produce enough red blood cells.",
    sources: [{ name: 'Mayo Clinic', url: 'https://www.mayoclinic.org/' }]
  },
  {
    id: 'covid',
    title: 'Covid-19',
    description: 'Sars-Cov2 is a respiratory virus responsible for COVID-19 . It is spread through respiratory droplets from an infected person when they sneeze, talk, cough. Primary route of spread is airborne and can appear from 2-14 days after exposure. Signs and symptoms may include fever, runny nose, sorethroat, headache, body pains, nausea, vomiting, diarrhea and loss of taste or smell can occur.',
    sources: [{ name: 'National Cancer Institute', url: 'https://www.cancer.gov/' }]
  }
];

export const getIcon = (name: string, size = 24) => {
  switch (name) {
    case 'droplet': return <Droplets size={size} />;
    case 'heart': return <Heart size={size} />;
    case 'brain': return <Brain size={size} />;
    case 'stethoscope': return <Stethoscope size={size} />;
    case 'activity': return <Activity size={size} />;
    case 'eye': return <Eye size={size} />;
    case 'records': return <ClipboardList size={size} />;
    case 'grid': return <LayoutGrid size={size} />;
    default: return <Activity size={size} />;
  }
};