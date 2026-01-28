import React, { useState, useMemo } from 'react';
import { 
  Search, Filter, Globe, DollarSign, GraduationCap, 
  Target, Star, Lock, Plus, Check, AlertTriangle,
  ChevronDown, X, MapPin, TrendingUp
} from 'lucide-react';
import { UserProfile, ShortlistedUniversity, COUNTRIES } from '@/types';
import { 
  universities, UniversityData, 
  getUniversityCategory, getAcceptanceLikelihood, getRiskLevel,
  filterUniversities, UNIVERSITY_IMAGES
} from '@/data/universities';
import LockConfirmModal from './LockConfirmModal';

interface UniversityDiscoveryProps {
  profile: UserProfile;
  shortlistedUniversities: ShortlistedUniversity[];
  onShortlist: (university: Partial<ShortlistedUniversity>) => void;
  onLock: (universityId: string) => void;
  onUnlock: (universityId: string) => void;
}

const UniversityDiscovery: React.FC<UniversityDiscoveryProps> = ({
  profile,
  shortlistedUniversities,
  onShortlist,
  onLock,
  onUnlock
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountries, setSelectedCountries] = useState<string[]>(profile.preferred_countries || []);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedUniversity, setSelectedUniversity] = useState<UniversityData | null>(null);
  const [lockModalUni, setLockModalUni] = useState<ShortlistedUniversity | null>(null);
  const [isUnlocking, setIsUnlocking] = useState(false);


  const userGpa = profile.gpa || (profile.twelfth_marks ? profile.twelfth_marks / 25 : 3.0);
  const userBudget = profile.budget_max || 50000;

  const filteredUniversities = useMemo(() => {
    let filtered = filterUniversities(universities, {
      countries: selectedCountries.length > 0 ? selectedCountries : undefined,
      programs: profile.field_of_study ? [profile.field_of_study] : undefined
    });

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(uni => 
        uni.name.toLowerCase().includes(query) ||
        uni.country.toLowerCase().includes(query) ||
        uni.city.toLowerCase().includes(query)
      );
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(uni => 
        getUniversityCategory(uni, userGpa, userBudget) === selectedCategory
      );
    }

    return filtered;
  }, [searchQuery, selectedCountries, selectedCategory, profile.field_of_study, userGpa, userBudget]);

  const isShortlisted = (uniName: string) => 
    shortlistedUniversities.some(u => u.university_name === uniName);

  const isLocked = (uniName: string) => 
    shortlistedUniversities.some(u => u.university_name === uniName && u.is_locked);

  const getShortlistedUni = (uniName: string) =>
    shortlistedUniversities.find(u => u.university_name === uniName);

  const handleShortlist = (uni: UniversityData) => {
    const category = getUniversityCategory(uni, userGpa, userBudget);
    const acceptance = getAcceptanceLikelihood(uni, userGpa);
    const risk = getRiskLevel(uni, userBudget, profile.funding_plan || 'Self-funded');

    onShortlist({
      university_name: uni.name,
      country: uni.country,
      program: profile.field_of_study,
      tuition_per_year: Math.round((uni.tuitionMin + uni.tuitionMax) / 2),
      category,
      acceptance_likelihood: acceptance,
      risk_level: risk,
      fit_reasons: generateFitReasons(uni, profile),
      risk_reasons: generateRiskReasons(uni, profile),
      image_url: uni.imageUrl
    });
  };

  const generateFitReasons = (uni: UniversityData, profile: UserProfile): string[] => {
    const reasons = [];
    if (uni.programs.includes(profile.field_of_study || '')) {
      reasons.push(`Offers strong ${profile.field_of_study} program`);
    }
    if (uni.tuitionMax <= (profile.budget_max || 50000)) {
      reasons.push('Within your budget range');
    }
    if (profile.preferred_countries?.includes(uni.country)) {
      reasons.push(`Located in your preferred country: ${uni.country}`);
    }
    if (uni.acceptanceRate > 30) {
      reasons.push('Higher acceptance rate increases chances');
    }
    return reasons.length > 0 ? reasons : ['Matches your academic profile'];
  };

  const generateRiskReasons = (uni: UniversityData, profile: UserProfile): string[] => {
    const reasons = [];
    const userGpa = profile.gpa || (profile.twelfth_marks ? profile.twelfth_marks / 25 : 3.0);
    
    if (uni.gpaRequirement > userGpa) {
      reasons.push(`GPA requirement (${uni.gpaRequirement}) is higher than yours`);
    }
    if (uni.acceptanceRate < 15) {
      reasons.push(`Very competitive (${uni.acceptanceRate}% acceptance rate)`);
    }
    if (uni.tuitionMax > (profile.budget_max || 50000)) {
      reasons.push('Tuition exceeds your budget');
    }
    if (uni.greRequired && profile.gre_status !== 'Completed') {
      reasons.push('Requires GRE (not completed)');
    }
    return reasons;
  };

  const toggleCountry = (country: string) => {
    setSelectedCountries(prev => 
      prev.includes(country) 
        ? prev.filter(c => c !== country)
        : [...prev, country]
    );
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'dream': return 'text-purple-400 bg-purple-500/10 border-purple-500/30';
      case 'target': return 'text-blue-400 bg-blue-500/10 border-blue-500/30';
      case 'safe': return 'text-green-400 bg-green-500/10 border-green-500/30';
      default: return 'text-gray-400 bg-gray-500/10 border-gray-500/30';
    }
  };

  const getAcceptanceColor = (likelihood: string) => {
    switch (likelihood) {
      case 'high': return 'text-green-400';
      case 'medium': return 'text-yellow-400';
      case 'low': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="bg-slate-800/50 rounded-2xl p-4 border border-white/10">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search universities by name, country, or city..."
              className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
            />
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-all ${
                showFilters 
                  ? 'bg-blue-500/10 border-blue-500/30 text-blue-400'
                  : 'bg-slate-900 border-slate-700 text-gray-300 hover:border-slate-600'
              }`}
            >
              <Filter className="w-5 h-5" />
              Filters
              {selectedCountries.length > 0 && (
                <span className="bg-blue-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {selectedCountries.length}
                </span>
              )}
            </button>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
            >
              <option value="all">All Categories</option>
              <option value="dream">Dream</option>
              <option value="target">Target</option>
              <option value="safe">Safe</option>
            </select>
          </div>
        </div>

        {/* Expanded Filters */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-slate-700">
            <p className="text-sm text-gray-400 mb-3">Filter by Country</p>
            <div className="flex flex-wrap gap-2">
              {COUNTRIES.map(country => (
                <button
                  key={country}
                  onClick={() => toggleCountry(country)}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                    selectedCountries.includes(country)
                      ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                      : 'bg-slate-800 text-gray-400 border border-slate-700 hover:border-slate-600'
                  }`}
                >
                  {country}
                  {selectedCountries.includes(country) && (
                    <X className="w-3 h-3 ml-1 inline" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <p className="text-gray-400">
          Showing <span className="text-white font-medium">{filteredUniversities.length}</span> universities
        </p>
        <p className="text-sm text-gray-500">
          {shortlistedUniversities.length} shortlisted • {shortlistedUniversities.filter(u => u.is_locked).length} locked
        </p>
      </div>

      {/* University Grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredUniversities.map((uni) => {
          const category = getUniversityCategory(uni, userGpa, userBudget);
          const acceptance = getAcceptanceLikelihood(uni, userGpa);
          const risk = getRiskLevel(uni, userBudget, profile.funding_plan || 'Self-funded');
          const shortlisted = isShortlisted(uni.name);
          const locked = isLocked(uni.name);

          return (
            <div
              key={uni.id}
              className={`bg-slate-800/50 rounded-2xl border overflow-hidden transition-all hover:shadow-lg ${
                locked 
                  ? 'border-green-500/30 ring-2 ring-green-500/20' 
                  : shortlisted 
                  ? 'border-blue-500/30' 
                  : 'border-white/10 hover:border-white/20'
              }`}
            >
              {/* Image */}
              <div className="relative h-40 overflow-hidden">
                <img
                  src={uni.imageUrl}
                  alt={uni.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent" />
                
                {/* Category Badge */}
                <div className={`absolute top-3 left-3 px-2 py-1 rounded-lg text-xs font-medium border ${getCategoryColor(category)}`}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </div>

                {/* Ranking */}
                <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-sm px-2 py-1 rounded-lg">
                  <span className="text-xs text-gray-300">#{uni.ranking} World</span>
                </div>

                {/* Locked Badge */}
                {locked && (
                  <div className="absolute bottom-3 right-3 bg-green-500 text-white px-2 py-1 rounded-lg flex items-center gap-1 text-xs font-medium">
                    <Lock className="w-3 h-3" />
                    Locked
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-semibold text-white text-lg mb-1 line-clamp-1">{uni.name}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
                  <MapPin className="w-4 h-4" />
                  {uni.city}, {uni.country}
                </div>

                <p className="text-sm text-gray-400 mb-4 line-clamp-2">{uni.description}</p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-slate-900/50 rounded-lg p-2">
                    <p className="text-xs text-gray-500">Tuition/Year</p>
                    <p className="text-sm font-medium text-white">
                      ${uni.tuitionMin.toLocaleString()} - ${uni.tuitionMax.toLocaleString()}
                    </p>
                  </div>
                  <div className="bg-slate-900/50 rounded-lg p-2">
                    <p className="text-xs text-gray-500">Acceptance</p>
                    <p className={`text-sm font-medium ${getAcceptanceColor(acceptance)}`}>
                      {acceptance.charAt(0).toUpperCase() + acceptance.slice(1)} ({uni.acceptanceRate}%)
                    </p>
                  </div>
                </div>

                {/* Requirements */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs bg-slate-700 text-gray-300 px-2 py-1 rounded">
                    GPA: {uni.gpaRequirement}+
                  </span>
                  <span className="text-xs bg-slate-700 text-gray-300 px-2 py-1 rounded">
                    IELTS: {uni.ieltsRequirement}+
                  </span>
                  {uni.greRequired && (
                    <span className="text-xs bg-slate-700 text-gray-300 px-2 py-1 rounded">
                      GRE Required
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  {!shortlisted ? (
                    <button
                      onClick={() => handleShortlist(uni)}
                      className="flex-1 flex items-center justify-center gap-2 bg-blue-500/10 text-blue-400 border border-blue-500/30 px-4 py-2 rounded-lg hover:bg-blue-500/20 transition-all"
                    >
                      <Plus className="w-4 h-4" />
                      Shortlist
                    </button>
                  ) : locked ? (
                    <button
                      onClick={() => {
                        const shortlistedUni = getShortlistedUni(uni.name);
                        if (shortlistedUni?.id) onUnlock(shortlistedUni.id);
                      }}
                      className="flex-1 flex items-center justify-center gap-2 bg-orange-500/10 text-orange-400 border border-orange-500/30 px-4 py-2 rounded-lg hover:bg-orange-500/20 transition-all"
                    >
                      <AlertTriangle className="w-4 h-4" />
                      Unlock
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          const shortlistedUni = getShortlistedUni(uni.name);
                          if (shortlistedUni?.id) onLock(shortlistedUni.id);
                        }}
                        className="flex-1 flex items-center justify-center gap-2 bg-green-500/10 text-green-400 border border-green-500/30 px-4 py-2 rounded-lg hover:bg-green-500/20 transition-all"
                      >
                        <Lock className="w-4 h-4" />
                        Lock
                      </button>
                      <button className="flex items-center justify-center bg-slate-700 text-gray-300 px-3 py-2 rounded-lg hover:bg-slate-600 transition-all">
                        <Check className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredUniversities.length === 0 && (
        <div className="text-center py-12">
          <Globe className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-white mb-2">No universities found</h3>
          <p className="text-gray-400">Try adjusting your filters or search query</p>
        </div>
      )}

      {/* Lock Reminder */}
      {shortlistedUniversities.length > 0 && shortlistedUniversities.filter(u => u.is_locked).length === 0 && (
        <div className="bg-gradient-to-r from-orange-500/10 to-yellow-500/10 rounded-2xl p-6 border border-orange-500/20">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white mb-1">Lock Your Universities</h3>
              <p className="text-gray-300 text-sm">
                You've shortlisted {shortlistedUniversities.length} universities. Lock at least one to unlock 
                application guidance and create your personalized to-do list.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UniversityDiscovery;
