import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { ChevronRight, ChevronLeft, CheckCircle2, User, Award, ShieldAlert } from 'lucide-react';

export default function StudentOnboarding() {
  const { updateStudentProfile, setHasOnboarded } = useContext(AppContext);
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  // Form State
  const [cgpa, setCgpa] = useState('7.8');
  const [branch, setBranch] = useState('CSE');
  const [backlogs, setBacklogs] = useState('0');
  const [selectedLanguages, setSelectedLanguages] = useState(['Python', 'JavaScript']);
  const [selectedFrameworks, setSelectedFrameworks] = useState(['Django', 'React']);
  const [projectsCount, setProjectsCount] = useState('3-5');
  const [hasInternship, setHasInternship] = useState('Yes');
  const [internshipMonths, setInternshipMonths] = useState('3');
  const [hasCertifications, setHasCertifications] = useState('Yes');
  const [certificationsName, setCertificationsName] = useState('Python for Data Science - Coursera');
  const [interestedRoles, setInterestedRoles] = useState(['Software Engineer', 'Backend Dev']);
  const [preferredLocations, setPreferredLocations] = useState(['Bangalore', 'Remote']);

  const branchesList = ['CSE', 'ECE', 'ME', 'CE', 'EEE'];
  const languagesList = ['Python', 'Java', 'C++', 'JavaScript', 'C', 'R', 'Go', 'Other'];
  const frameworksList = ['Django', 'React', 'Node.js', 'Flask', 'Spring', 'TensorFlow', 'Docker', 'AWS'];
  const rolesList = ['Software Engineer', 'Data Analyst', 'DevOps', 'ML Engineer', 'Backend Dev'];
  const locationsList = ['Bangalore', 'Hyderabad', 'Chennai', 'Remote', 'Any'];

  const toggleLanguage = (lang) => {
    setSelectedLanguages(prev =>
      prev.includes(lang) ? prev.filter(l => l !== lang) : [...prev, lang]
    );
  };

  const toggleFramework = (fw) => {
    setSelectedFrameworks(prev =>
      prev.includes(fw) ? prev.filter(f => f !== fw) : [...prev, fw]
    );
  };

  const toggleRole = (role) => {
    setInterestedRoles(prev =>
      prev.includes(role) ? prev.filter(r => r !== role) : [...prev, role]
    );
  };

  const toggleLocation = (loc) => {
    setPreferredLocations(prev =>
      prev.includes(loc) ? prev.filter(l => l !== loc) : [...prev, loc]
    );
  };

  const handleNext = () => {
    if (step < 11) {
      setStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(prev => prev - 1);
    }
  };

  const handleFinish = () => {
    const allSkills = [...selectedLanguages, ...selectedFrameworks];
    // Create initial skillBadges state where everything is "Self Declared" by default
    const skillBadges = {};
    allSkills.forEach(skill => {
      skillBadges[skill] = "Self Declared";
    });

    const profileData = {
      cgpa: parseFloat(cgpa) || 7.0,
      branch,
      backlogs: parseInt(backlogs) || 0,
      skills: allSkills,
      projects: projectsCount === '0' ? 0 : projectsCount === '1-2' ? 2 : projectsCount === '3-5' ? 4 : 6,
      internships: hasInternship === 'Yes' ? parseInt(internshipMonths) || 1 : 0,
      certifications: hasCertifications === 'Yes' ? [certificationsName] : [],
      interestedRoles,
      preferredLocations,
      skillBadges
    };

    updateStudentProfile(profileData);
    setHasOnboarded(true);
    navigate('/student/dashboard');
  };

  const renderQuestion = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-textPrimary">1. What is your current CGPA?</h3>
            <p className="text-sm text-textMuted">Provide your cumulative CGPA till the last semester.</p>
            <input
              type="number"
              min="0"
              max="10"
              step="0.01"
              value={cgpa}
              onChange={(e) => setCgpa(e.target.value)}
              className="w-full max-w-xs bg-darkBg border border-darkBorder focus:border-primaryAccent rounded-xl px-4 py-3.5 text-base text-textPrimary focus:outline-none transition-colors"
              placeholder="e.g. 8.5"
            />
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-textPrimary">2. Which branch are you in?</h3>
            <p className="text-sm text-textMuted">Select your engineering stream.</p>
            <div className="flex flex-col gap-2.5 max-w-xs">
              {branchesList.map(b => (
                <label
                  key={b}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl border border-darkBorder cursor-pointer transition-all ${
                    branch === b ? 'bg-primaryAccent/10 border-primaryAccent' : 'bg-darkBg hover:border-darkBorder/80'
                  }`}
                >
                  <input
                    type="radio"
                    name="branch"
                    value={b}
                    checked={branch === b}
                    onChange={() => setBranch(b)}
                    className="accent-primaryAccent"
                  />
                  <span className="text-sm font-semibold">{b}</span>
                </label>
              ))}
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-textPrimary">3. Do you have any active backlogs?</h3>
            <p className="text-sm text-textMuted">Select if you currently have backlog papers yet to clear.</p>
            <div className="flex gap-4">
              {['Yes', 'No'].map(val => (
                <label
                  key={val}
                  className={`flex-1 flex items-center justify-center gap-3 p-4 rounded-xl border border-darkBorder cursor-pointer transition-all ${
                    (val === 'Yes' && backlogs !== '0') || (val === 'No' && backlogs === '0')
                      ? 'bg-primaryAccent/10 border-primaryAccent'
                      : 'bg-darkBg hover:border-darkBorder/80'
                  }`}
                >
                  <input
                    type="radio"
                    name="backlogs"
                    checked={(val === 'Yes' && backlogs !== '0') || (val === 'No' && backlogs === '0')}
                    onChange={() => setBacklogs(val === 'Yes' ? '1' : '0')}
                    className="accent-primaryAccent"
                  />
                  <span className="text-sm font-semibold">{val}</span>
                </label>
              ))}
            </div>
            {backlogs !== '0' && (
              <div className="mt-4 space-y-2">
                <label className="block text-xs font-semibold text-textMuted uppercase tracking-wider">Number of active backlogs</label>
                <input
                  type="number"
                  min="1"
                  value={backlogs}
                  onChange={(e) => setBacklogs(e.target.value)}
                  className="bg-darkBg border border-darkBorder focus:border-primaryAccent rounded-xl px-4 py-2.5 text-sm text-textPrimary focus:outline-none"
                />
              </div>
            )}
          </div>
        );
      case 4:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-textPrimary">4. Which programming languages do you know?</h3>
            <p className="text-sm text-textMuted">Select all languages you can write code in.</p>
            <div className="grid grid-cols-2 gap-2.5">
              {languagesList.map(lang => {
                const isSelected = selectedLanguages.includes(lang);
                return (
                  <button
                    key={lang}
                    onClick={() => toggleLanguage(lang)}
                    className={`text-left p-3.5 rounded-xl border text-sm font-medium transition-all ${
                      isSelected ? 'bg-primaryAccent/10 border-primaryAccent text-textPrimary' : 'bg-darkBg border-darkBorder text-textMuted'
                    }`}
                  >
                    {lang}
                  </button>
                );
              })}
            </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-textPrimary">5. Which frameworks/tools do you know?</h3>
            <p className="text-sm text-textMuted">Select libraries and frameworks you've built projects with.</p>
            <div className="grid grid-cols-2 gap-2.5">
              {frameworksList.map(fw => {
                const isSelected = selectedFrameworks.includes(fw);
                return (
                  <button
                    key={fw}
                    onClick={() => toggleFramework(fw)}
                    className={`text-left p-3.5 rounded-xl border text-sm font-medium transition-all ${
                      isSelected ? 'bg-primaryAccent/10 border-primaryAccent text-textPrimary' : 'bg-darkBg border-darkBorder text-textMuted'
                    }`}
                  >
                    {fw}
                  </button>
                );
              })}
            </div>
          </div>
        );
      case 6:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-textPrimary">6. How many projects have you completed?</h3>
            <p className="text-sm text-textMuted">Select the count of academic or personal software builds.</p>
            <div className="grid grid-cols-2 gap-2.5 max-w-sm">
              {['0', '1-2', '3-5', '5+'].map(c => (
                <button
                  key={c}
                  onClick={() => setProjectsCount(c)}
                  className={`p-4 rounded-xl border text-sm font-semibold transition-all ${
                    projectsCount === c ? 'bg-primaryAccent/10 border-primaryAccent text-textPrimary' : 'bg-darkBg border-darkBorder text-textMuted'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        );
      case 7:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-textPrimary">7. Do you have internship experience?</h3>
            <p className="text-sm text-textMuted">Select if you have completed industrial training internships.</p>
            <div className="flex gap-4">
              {['Yes', 'No'].map(val => (
                <button
                  key={val}
                  onClick={() => setHasInternship(val)}
                  className={`flex-1 p-4 rounded-xl border text-sm font-semibold transition-all ${
                    hasInternship === val ? 'bg-primaryAccent/10 border-primaryAccent text-textPrimary' : 'bg-darkBg border-darkBorder text-textMuted'
                  }`}
                >
                  {val}
                </button>
              ))}
            </div>
            {hasInternship === 'Yes' && (
              <div className="mt-4 space-y-2">
                <label className="block text-xs font-semibold text-textMuted uppercase tracking-wider">Duration in Months</label>
                <input
                  type="number"
                  min="1"
                  value={internshipMonths}
                  onChange={(e) => setInternshipMonths(e.target.value)}
                  className="bg-darkBg border border-darkBorder focus:border-primaryAccent rounded-xl px-4 py-2.5 text-sm text-textPrimary focus:outline-none"
                />
              </div>
            )}
          </div>
        );
      case 8:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-textPrimary">8. Any professional certifications?</h3>
            <p className="text-sm text-textMuted">Courses completed on Coursera, AWS, Udacity, NPTEL, etc.</p>
            <div className="flex gap-4">
              {['Yes', 'No'].map(val => (
                <button
                  key={val}
                  onClick={() => setHasCertifications(val)}
                  className={`flex-1 p-4 rounded-xl border text-sm font-semibold transition-all ${
                    hasCertifications === val ? 'bg-primaryAccent/10 border-primaryAccent text-textPrimary' : 'bg-darkBg border-darkBorder text-textMuted'
                  }`}
                >
                  {val}
                </button>
              ))}
            </div>
            {hasCertifications === 'Yes' && (
              <div className="mt-4 space-y-2">
                <label className="block text-xs font-semibold text-textMuted uppercase tracking-wider">Certification Name & Authority</label>
                <input
                  type="text"
                  value={certificationsName}
                  onChange={(e) => setCertificationsName(e.target.value)}
                  placeholder="e.g. Python for Data Science - Coursera"
                  className="w-full bg-darkBg border border-darkBorder focus:border-primaryAccent rounded-xl px-4 py-3 text-sm text-textPrimary focus:outline-none"
                />
              </div>
            )}
          </div>
        );
      case 9:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-textPrimary">9. Which roles interest you?</h3>
            <p className="text-sm text-textMuted">Select the job profiles you target in placements.</p>
            <div className="grid grid-cols-2 gap-2.5">
              {rolesList.map(r => {
                const isSelected = interestedRoles.includes(r);
                return (
                  <button
                    key={r}
                    onClick={() => toggleRole(r)}
                    className={`text-left p-3.5 rounded-xl border text-sm font-medium transition-all ${
                      isSelected ? 'bg-primaryAccent/10 border-primaryAccent text-textPrimary' : 'bg-darkBg border-darkBorder text-textMuted'
                    }`}
                  >
                    {r}
                  </button>
                );
              })}
            </div>
          </div>
        );
      case 10:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-textPrimary">10. Preferred work location?</h3>
            <p className="text-sm text-textMuted">Select your geographic job preferences.</p>
            <div className="grid grid-cols-2 gap-2.5">
              {locationsList.map(loc => {
                const isSelected = preferredLocations.includes(loc);
                return (
                  <button
                    key={loc}
                    onClick={() => toggleLocation(loc)}
                    className={`text-left p-3.5 rounded-xl border text-sm font-medium transition-all ${
                      isSelected ? 'bg-primaryAccent/10 border-primaryAccent text-textPrimary' : 'bg-darkBg border-darkBorder text-textMuted'
                    }`}
                  >
                    {loc}
                  </button>
                );
              })}
            </div>
          </div>
        );
      case 11:
        // Summary page
        return (
          <div className="space-y-6 text-left">
            <div className="flex items-center gap-3 pb-3 border-b border-darkBorder/60">
              <CheckCircle2 className="w-8 h-8 text-secondaryAccent" />
              <div>
                <h3 className="text-xl font-bold text-textPrimary">Profile Complete ✅</h3>
                <p className="text-sm text-textMuted">Review your placement details before accessing the dashboard.</p>
              </div>
            </div>

            {/* Profile Card */}
            <div className="bg-darkBg border border-darkBorder rounded-2xl p-5 space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <span className="text-[10px] text-textMuted uppercase font-bold tracking-wider">CGPA</span>
                  <p className="text-sm font-semibold text-textPrimary mt-0.5">{cgpa}</p>
                </div>
                <div>
                  <span className="text-[10px] text-textMuted uppercase font-bold tracking-wider">Branch</span>
                  <p className="text-sm font-semibold text-textPrimary mt-0.5">{branch}</p>
                </div>
                <div>
                  <span className="text-[10px] text-textMuted uppercase font-bold tracking-wider">Backlogs</span>
                  <p className="text-sm font-semibold text-textPrimary mt-0.5 flex items-center gap-1">
                    {backlogs === '0' ? 'None' : <span className="text-customDanger">{backlogs} Active</span>}
                  </p>
                </div>
              </div>

              <div>
                <span className="text-[10px] text-textMuted uppercase font-bold tracking-wider block mb-1.5">Declared Skill Badges</span>
                <div className="flex flex-wrap gap-2">
                  {[...selectedLanguages, ...selectedFrameworks].map((skill, index) => (
                    <span key={index} className="inline-flex items-center gap-1 text-xs bg-darkSurface border border-darkBorder text-textPrimary px-2.5 py-1 rounded-lg">
                      <span className="w-1.5 h-1.5 rounded-full bg-textMuted" />
                      {skill} <span className="text-[9px] text-textMuted ml-1">Self Declared</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] text-textMuted uppercase font-bold tracking-wider">Projects Completed</span>
                  <p className="text-sm font-semibold text-textPrimary mt-0.5">{projectsCount} builds</p>
                </div>
                <div>
                  <span className="text-[10px] text-textMuted uppercase font-bold tracking-wider">Internship Experience</span>
                  <p className="text-sm font-semibold text-textPrimary mt-0.5">
                    {hasInternship === 'Yes' ? `${internshipMonths} Months` : 'None'}
                  </p>
                </div>
              </div>

              {hasCertifications === 'Yes' && (
                <div>
                  <span className="text-[10px] text-textMuted uppercase font-bold tracking-wider">Certifications</span>
                  <p className="text-xs text-secondaryAccent font-semibold mt-0.5">{certificationsName}</p>
                </div>
              )}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-darkBg text-textPrimary flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-[10%] left-[10%] w-[400px] h-[400px] bg-primaryAccent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-xl bg-darkSurface border border-darkBorder rounded-2xl p-6 sm:p-8 shadow-2xl relative transition-all duration-300">
        
        {/* Step Indicator */}
        {step < 11 ? (
          <div className="mb-6 space-y-2 text-left">
            <div className="flex justify-between items-center text-xs text-textMuted font-semibold">
              <span>Step {step} of 10</span>
              <span>{Math.round(((step - 1) / 9) * 100)}% Complete</span>
            </div>
            {/* Animated progress bar */}
            <div className="w-full bg-darkBg h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-gradient-to-r from-primaryAccent to-secondaryAccent h-full transition-all duration-300"
                style={{ width: `${((step - 1) / 9) * 100}%` }}
              />
            </div>
          </div>
        ) : null}

        {/* Question Panel */}
        <div className="min-h-[220px] py-4 flex flex-col justify-center">
          {renderQuestion()}
        </div>

        {/* Buttons Panel */}
        <div className="mt-8 pt-6 border-t border-darkBorder/60 flex items-center justify-between">
          {step > 1 && step < 11 ? (
            <button
              onClick={handlePrev}
              className="flex items-center gap-1 px-4 py-2 border border-darkBorder hover:border-primaryAccent/30 rounded-xl text-xs font-semibold text-textPrimary hover:bg-darkBg transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>
          ) : <div />}

          {step < 10 ? (
            <button
              onClick={handleNext}
              className="btn-primary flex items-center gap-1 text-xs py-2 px-5"
            >
              Continue
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : step === 10 ? (
            <button
              onClick={handleNext}
              className="btn-primary flex items-center gap-1 text-xs py-2 px-5"
            >
              Review Profile
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleFinish}
              className="btn-primary flex items-center gap-1.5 px-6 py-2.5 font-bold shadow-xl shadow-secondaryAccent/10"
            >
              Go to Dashboard
              <CheckCircle2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
