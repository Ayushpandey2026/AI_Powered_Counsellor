export interface UniversityData {
  id: string;
  name: string;
  country: string;
  city: string;
  ranking: number;
  tuitionMin: number;
  tuitionMax: number;
  acceptanceRate: number;
  programs: string[];
  gpaRequirement: number;
  ieltsRequirement: number;
  greRequired: boolean;
  gmatRequired: boolean;
  imageUrl: string;
  description: string;
}

export const UNIVERSITY_IMAGES = [
  'https://d64gsuwffb70l.cloudfront.net/6979f438ed2cee6949bee901_1769600190197_f5e0b26a.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6979f438ed2cee6949bee901_1769600190994_7f457783.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6979f438ed2cee6949bee901_1769600192047_29a1ea12.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6979f438ed2cee6949bee901_1769600196464_859592e6.png',
  'https://d64gsuwffb70l.cloudfront.net/6979f438ed2cee6949bee901_1769600192872_c7d84ad9.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6979f438ed2cee6949bee901_1769600194369_925a0356.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6979f438ed2cee6949bee901_1769600223606_89822a84.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6979f438ed2cee6949bee901_1769600227862_dd44bbae.png',
  'https://d64gsuwffb70l.cloudfront.net/6979f438ed2cee6949bee901_1769600228564_d6353e2b.png',
  'https://d64gsuwffb70l.cloudfront.net/6979f438ed2cee6949bee901_1769600230900_0e994ecf.png',
  'https://d64gsuwffb70l.cloudfront.net/6979f438ed2cee6949bee901_1769600224630_e1426322.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6979f438ed2cee6949bee901_1769600228303_dfdb7e5e.jpg'
];

export const universities: UniversityData[] = [
  // United States - Top Tier
  {
    id: 'mit',
    name: 'Massachusetts Institute of Technology',
    country: 'United States',
    city: 'Cambridge, MA',
    ranking: 1,
    tuitionMin: 55000,
    tuitionMax: 60000,
    acceptanceRate: 4,
    programs: ['Computer Science', 'Engineering', 'Data Science', 'Business Administration', 'Physics', 'Mathematics'],
    gpaRequirement: 3.9,
    ieltsRequirement: 7.5,
    greRequired: true,
    gmatRequired: false,
    imageUrl: UNIVERSITY_IMAGES[0],
    description: 'World-renowned for science, technology, and innovation.'
  },
  {
    id: 'stanford',
    name: 'Stanford University',
    country: 'United States',
    city: 'Stanford, CA',
    ranking: 3,
    tuitionMin: 56000,
    tuitionMax: 62000,
    acceptanceRate: 4,
    programs: ['Computer Science', 'Engineering', 'Business Administration', 'Data Science', 'Psychology'],
    gpaRequirement: 3.9,
    ieltsRequirement: 7.5,
    greRequired: true,
    gmatRequired: false,
    imageUrl: UNIVERSITY_IMAGES[1],
    description: 'Silicon Valley\'s premier research university.'
  },
  {
    id: 'cmu',
    name: 'Carnegie Mellon University',
    country: 'United States',
    city: 'Pittsburgh, PA',
    ranking: 22,
    tuitionMin: 52000,
    tuitionMax: 58000,
    acceptanceRate: 13,
    programs: ['Computer Science', 'Engineering', 'Data Science', 'Business Administration', 'Arts & Design'],
    gpaRequirement: 3.7,
    ieltsRequirement: 7.5,
    greRequired: true,
    gmatRequired: false,
    imageUrl: UNIVERSITY_IMAGES[2],
    description: 'Top-ranked for computer science and robotics.'
  },
  {
    id: 'gatech',
    name: 'Georgia Institute of Technology',
    country: 'United States',
    city: 'Atlanta, GA',
    ranking: 44,
    tuitionMin: 32000,
    tuitionMax: 38000,
    acceptanceRate: 18,
    programs: ['Computer Science', 'Engineering', 'Data Science', 'Business Administration'],
    gpaRequirement: 3.5,
    ieltsRequirement: 7.0,
    greRequired: true,
    gmatRequired: false,
    imageUrl: UNIVERSITY_IMAGES[3],
    description: 'Excellent value for STEM education.'
  },
  // United Kingdom
  {
    id: 'oxford',
    name: 'University of Oxford',
    country: 'United Kingdom',
    city: 'Oxford',
    ranking: 4,
    tuitionMin: 35000,
    tuitionMax: 45000,
    acceptanceRate: 17,
    programs: ['Computer Science', 'Business Administration', 'Law', 'Economics', 'Psychology', 'Biology'],
    gpaRequirement: 3.8,
    ieltsRequirement: 7.5,
    greRequired: false,
    gmatRequired: false,
    imageUrl: UNIVERSITY_IMAGES[4],
    description: 'One of the world\'s oldest and most prestigious universities.'
  },
  {
    id: 'cambridge',
    name: 'University of Cambridge',
    country: 'United Kingdom',
    city: 'Cambridge',
    ranking: 5,
    tuitionMin: 35000,
    tuitionMax: 45000,
    acceptanceRate: 21,
    programs: ['Computer Science', 'Engineering', 'Mathematics', 'Physics', 'Economics', 'Biology'],
    gpaRequirement: 3.8,
    ieltsRequirement: 7.5,
    greRequired: false,
    gmatRequired: false,
    imageUrl: UNIVERSITY_IMAGES[5],
    description: 'World-class research and academic excellence.'
  },
  {
    id: 'imperial',
    name: 'Imperial College London',
    country: 'United Kingdom',
    city: 'London',
    ranking: 6,
    tuitionMin: 38000,
    tuitionMax: 48000,
    acceptanceRate: 14,
    programs: ['Computer Science', 'Engineering', 'Data Science', 'Business Administration', 'Healthcare'],
    gpaRequirement: 3.7,
    ieltsRequirement: 7.0,
    greRequired: false,
    gmatRequired: false,
    imageUrl: UNIVERSITY_IMAGES[6],
    description: 'Leading science and technology institution.'
  },
  // Canada
  {
    id: 'toronto',
    name: 'University of Toronto',
    country: 'Canada',
    city: 'Toronto, ON',
    ranking: 21,
    tuitionMin: 45000,
    tuitionMax: 55000,
    acceptanceRate: 43,
    programs: ['Computer Science', 'Engineering', 'Business Administration', 'Data Science', 'Healthcare', 'Psychology'],
    gpaRequirement: 3.5,
    ieltsRequirement: 7.0,
    greRequired: false,
    gmatRequired: false,
    imageUrl: UNIVERSITY_IMAGES[7],
    description: 'Canada\'s top research university.'
  },
  {
    id: 'ubc',
    name: 'University of British Columbia',
    country: 'Canada',
    city: 'Vancouver, BC',
    ranking: 34,
    tuitionMin: 40000,
    tuitionMax: 50000,
    acceptanceRate: 52,
    programs: ['Computer Science', 'Engineering', 'Business Administration', 'Data Science', 'Biology'],
    gpaRequirement: 3.4,
    ieltsRequirement: 6.5,
    greRequired: false,
    gmatRequired: false,
    imageUrl: UNIVERSITY_IMAGES[8],
    description: 'Beautiful campus with strong research programs.'
  },
  // Australia
  {
    id: 'melbourne',
    name: 'University of Melbourne',
    country: 'Australia',
    city: 'Melbourne, VIC',
    ranking: 33,
    tuitionMin: 35000,
    tuitionMax: 45000,
    acceptanceRate: 70,
    programs: ['Computer Science', 'Engineering', 'Business Administration', 'Healthcare', 'Law', 'Arts & Design'],
    gpaRequirement: 3.3,
    ieltsRequirement: 6.5,
    greRequired: false,
    gmatRequired: false,
    imageUrl: UNIVERSITY_IMAGES[9],
    description: 'Australia\'s leading research university.'
  },
  {
    id: 'sydney',
    name: 'University of Sydney',
    country: 'Australia',
    city: 'Sydney, NSW',
    ranking: 41,
    tuitionMin: 35000,
    tuitionMax: 45000,
    acceptanceRate: 68,
    programs: ['Computer Science', 'Engineering', 'Business Administration', 'Healthcare', 'Law'],
    gpaRequirement: 3.2,
    ieltsRequirement: 6.5,
    greRequired: false,
    gmatRequired: false,
    imageUrl: UNIVERSITY_IMAGES[10],
    description: 'Historic institution with global reputation.'
  },
  // Germany
  {
    id: 'tum',
    name: 'Technical University of Munich',
    country: 'Germany',
    city: 'Munich',
    ranking: 50,
    tuitionMin: 500,
    tuitionMax: 2000,
    acceptanceRate: 8,
    programs: ['Computer Science', 'Engineering', 'Data Science', 'Business Administration', 'Physics'],
    gpaRequirement: 3.5,
    ieltsRequirement: 6.5,
    greRequired: false,
    gmatRequired: false,
    imageUrl: UNIVERSITY_IMAGES[11],
    description: 'Top German technical university with minimal tuition.'
  },
  // Netherlands
  {
    id: 'delft',
    name: 'Delft University of Technology',
    country: 'Netherlands',
    city: 'Delft',
    ranking: 47,
    tuitionMin: 15000,
    tuitionMax: 20000,
    acceptanceRate: 25,
    programs: ['Computer Science', 'Engineering', 'Data Science', 'Architecture'],
    gpaRequirement: 3.4,
    ieltsRequirement: 6.5,
    greRequired: false,
    gmatRequired: false,
    imageUrl: UNIVERSITY_IMAGES[0],
    description: 'Leading European technical university.'
  },
  // Ireland
  {
    id: 'trinity',
    name: 'Trinity College Dublin',
    country: 'Ireland',
    city: 'Dublin',
    ranking: 81,
    tuitionMin: 20000,
    tuitionMax: 30000,
    acceptanceRate: 35,
    programs: ['Computer Science', 'Engineering', 'Business Administration', 'Law', 'Arts & Design'],
    gpaRequirement: 3.3,
    ieltsRequirement: 6.5,
    greRequired: false,
    gmatRequired: false,
    imageUrl: UNIVERSITY_IMAGES[1],
    description: 'Ireland\'s oldest and most prestigious university.'
  },
  // Singapore
  {
    id: 'nus',
    name: 'National University of Singapore',
    country: 'Singapore',
    city: 'Singapore',
    ranking: 11,
    tuitionMin: 30000,
    tuitionMax: 40000,
    acceptanceRate: 6,
    programs: ['Computer Science', 'Engineering', 'Business Administration', 'Data Science', 'Law'],
    gpaRequirement: 3.7,
    ieltsRequirement: 7.0,
    greRequired: true,
    gmatRequired: false,
    imageUrl: UNIVERSITY_IMAGES[2],
    description: 'Asia\'s leading global university.'
  }
];

export function getUniversityCategory(
  university: UniversityData,
  userGpa: number,
  userBudgetMax: number
): 'dream' | 'target' | 'safe' {
  const gpaDiff = university.gpaRequirement - userGpa;
  const budgetFit = userBudgetMax >= university.tuitionMin;
  
  if (gpaDiff > 0.3 || university.acceptanceRate < 10) {
    return 'dream';
  } else if (gpaDiff > 0 || university.acceptanceRate < 30) {
    return 'target';
  } else {
    return 'safe';
  }
}

export function getAcceptanceLikelihood(
  university: UniversityData,
  userGpa: number
): 'low' | 'medium' | 'high' {
  const gpaDiff = university.gpaRequirement - userGpa;
  
  if (gpaDiff > 0.3 || university.acceptanceRate < 10) {
    return 'low';
  } else if (gpaDiff > 0 || university.acceptanceRate < 40) {
    return 'medium';
  } else {
    return 'high';
  }
}

export function getRiskLevel(
  university: UniversityData,
  userBudgetMax: number,
  fundingPlan: string
): 'low' | 'medium' | 'high' {
  const budgetStrain = university.tuitionMax / userBudgetMax;
  const isScholarshipDependent = fundingPlan === 'Scholarship-dependent';
  
  if (budgetStrain > 1.2 || (isScholarshipDependent && university.acceptanceRate < 20)) {
    return 'high';
  } else if (budgetStrain > 0.9 || isScholarshipDependent) {
    return 'medium';
  } else {
    return 'low';
  }
}

export function filterUniversities(
  universities: UniversityData[],
  filters: {
    countries?: string[];
    programs?: string[];
    budgetMax?: number;
    gpa?: number;
  }
): UniversityData[] {
  return universities.filter(uni => {
    if (filters.countries?.length && !filters.countries.includes(uni.country)) {
      return false;
    }
    if (filters.programs?.length && !uni.programs.some(p => filters.programs!.includes(p))) {
      return false;
    }
    if (filters.budgetMax && uni.tuitionMin > filters.budgetMax) {
      return false;
    }
    return true;
  });
}
