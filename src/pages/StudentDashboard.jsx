import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import AptitudeTestModal from '../components/AptitudeTestModal';
import { callClaude } from '../services/aiService';
import { 
  CheckCircle2, AlertTriangle, XCircle, ArrowRight, ExternalLink, 
  BookOpen, Trophy, Sparkles, Plus, AlertCircle, ChevronDown, Check, HelpCircle, FileText
} from 'lucide-react';

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState('home');
  const { 
    currentUser, studentProfile, companies, wishlist, pendingVerifications, 
    updateStudentProfile, addToWishlist, removeFromWishlist, getReadinessScore 
  } = useContext(AppContext);

  // Modals state
  const [activeTest, setActiveTest] = useState(null); // 'aptitude' | 'technical' | null
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  const [certSkill, setCertSkill] = useState('');
  const [certName, setCertName] = useState('');

  // NIP state
  const [nipCompany, setNipCompany] = useState('');
  const [nipPlan, setNipPlan] = useState('');
  const [nipLoading, setNipLoading] = useState(false);

  // Skill Gap Learner Dropdowns
  const [openLearnDropdown, setOpenLearnDropdown] = useState(null); // skillName or null

  const profileCompletion = 80; // mock static %

  useEffect(() => {
    if (companies.length > 0 && !nipCompany) {
      setNipCompany(companies[0].name);
    }
  }, [companies]);

  // Handle NIP plan generation via Claude API
  useEffect(() => {
    if (!nipCompany) return;
    generateNipPlan();
  }, [nipCompany, studentProfile]);

  const generateNipPlan = async () => {
    setNipLoading(true);
    setNipPlan('');
    try {
      const selectedCompanyObj = companies.find(c => c.name === nipCompany);
      if (!selectedCompanyObj) return;

      const profileSkills = studentProfile.skills;
      const companySkills = selectedCompanyObj.skills;

      const prompt = `Student profile: CGPA ${studentProfile.cgpa}, Skills: ${profileSkills.join(', ')}, Backlogs: ${studentProfile.backlogs}.
Company requirement: CGPA ${selectedCompanyObj.cgpa}, Skills: ${companySkills.join(', ')}, Zero backlogs.
Generate a specific, motivating action plan to help this student become eligible. 
Include specific learning resource recommendations (W3Schools, GeeksforGeeks, LeetCode, YouTube).
Format as numbered steps. Keep it under 200 words.`;

      const response = await callClaude(
        [{ role: 'user', content: prompt }],
        "You are PlacePrep AI, a career advisor helping students clear eligibility blocks for top companies.",
        localStorage.getItem('placeprep_api_key') || ''
      );
      setNipPlan(response);
    } catch (err) {
      setNipPlan("AI temporarily unavailable. Please try again.");
    } finally {
      setNipLoading(false);
    }
  };

  const handleUploadCertificate = (e) => {
    e.preventDefault();
    if (!certSkill || !certName) return;

    // Update skill badge state locally
    const updatedBadges = { ...studentProfile.skillBadges };
    updatedBadges[certSkill] = "Certificate Uploaded";

    // Add to pending verifications in app context
    pendingVerifications.push({
      id: Date.now(),
      studentName: studentProfile.name,
      skill: certSkill,
      status: "Pending",
      certificate: certName
    });

    updateStudentProfile({
      skillBadges: updatedBadges
    });

    setShowCertificateModal(false);
    setCertSkill('');
    setCertName('');
  };

  // Learning Resources Mapping
  const learningLinks = {
    "Docker": [
      { name: "W3Schools", url: "https://www.w3schools.com/docker/" },
      { name: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/docker-tutorial/" },
      { name: "YouTube", url: "https://www.youtube.com/results?search_query=docker+tutorial" }
    ],
    "System Design": [
      { name: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/system-design-tutorial/" },
      { name: "YouTube", url: "https://www.youtube.com/results?search_query=system+design+interview" },
      { name: "GitHub Primer", url: "https://github.com/donnemartin/system-design-primer" }
    ],
    "AWS": [
      { name: "W3Schools", url: "https://www.w3schools.com/aws/" },
      { name: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/aws-tutorial/" },
      { name: "YouTube", url: "https://www.youtube.com/results?search_query=aws+for+beginners" }
    ],
    "REST APIs": [
      { name: "W3Schools", url: "https://www.w3schools.com/js/js_api_intro.asp" },
      { name: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/rest-api-introduction/" },
      { name: "YouTube", url: "https://www.youtube.com/results?search_query=rest+api+tutorial" }
    ],
    "DSA Advanced": [
      { name: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/data-structures/" },
      { name: "LeetCode", url: "https://leetcode.com/" },
      { name: "YouTube", url: "https://www.youtube.com/results?search_query=advanced+dsa+tutorial" }
    ],
    "Spring Boot": [
      { name: "W3Schools", url: "https://www.w3schools.com/spring/" },
      { name: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/spring-boot/" },
      { name: "YouTube", url: "https://www.youtube.com/results?search_query=spring+boot+tutorial" }
    ],
    "SQL Advanced": [
      { name: "W3Schools", url: "https://www.w3schools.com/sql/" },
      { name: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/sql-tutorial/" },
      { name: "YouTube", url: "https://www.youtube.com/results?search_query=advanced+sql+tutorial" }
    ]
  };

  // Missing Skills based on Companies Cutoffs
  const getMissingSkills = () => {
    const missing = new Set();
    companies.forEach(company => {
      company.skills.forEach(skill => {
        if (!studentProfile.skills.includes(skill)) {
          missing.add(skill);
        }
      });
    });
    return Array.from(missing);
  };

  const getCompanyDemand = (skill) => {
    return companies.filter(c => c.skills.includes(skill)).length;
  };

  const getPriorityLabel = (demandCount) => {
    if (demandCount >= 5) return { label: "🔴 HIGH IMPACT", color: "text-customDanger bg-customDanger/10 border-customDanger/20" };
    if (demandCount >= 3) return { label: "🟡 MEDIUM", color: "text-customWarning bg-customWarning/10 border-customWarning/20" };
    return { label: "⚪ LOW", color: "text-textMuted bg-darkBg border-darkBorder" };
  };

  const getCircularRing = (score) => {
    const radius = 22;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    let strokeColor = "stroke-customDanger";
    let bgGlow = "shadow-customDanger/20";
    if (score >= 80) {
      strokeColor = "stroke-secondaryAccent";
      bgGlow = "shadow-secondaryAccent/20";
    } else if (score >= 50) {
      strokeColor = "stroke-customWarning";
      bgGlow = "shadow-customWarning/20";
    }

    return (
      <div className={`relative w-14 h-14 rounded-full flex items-center justify-center bg-darkBg shadow-inner ${bgGlow}`}>
        <svg className="w-14 h-14 transform -rotate-90">
          <circle
            cx="28"
            cy="28"
            r={radius}
            className="stroke-darkBorder"
            strokeWidth="3"
            fill="transparent"
          />
          <circle
            cx="28"
            cy="28"
            r={radius}
            className={`${strokeColor} transition-all duration-500`}
            strokeWidth="3.5"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute text-xs font-bold text-textPrimary">{score}%</span>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-darkBg text-textPrimary flex flex-col">
      <Navbar />

      <div className="flex flex-1 relative">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="flex-1 p-4 lg:p-8 overflow-y-auto pb-24 lg:pb-8 max-w-7xl mx-auto w-full">
          {/* Student Welcome Header Banner */}
          <div className="bg-darkSurface border border-darkBorder rounded-2xl p-6 mb-6 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primaryAccent/5 rounded-full blur-2xl pointer-events-none" />
            <div className="flex items-center gap-4 text-left">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-primaryAccent to-secondaryAccent text-darkBg flex items-center justify-center font-extrabold text-xl shadow-lg shadow-primaryAccent/15">
                {studentProfile.name.split(' ').map(n=>n.charAt(0)).join('')}
              </div>
              <div>
                <h2 className="text-xl font-bold text-textPrimary flex items-center gap-1.5 leading-none">
                  Welcome back, {studentProfile.name}
                  <Sparkles className="w-4 h-4 text-secondaryAccent animate-pulse" />
                </h2>
                <div className="flex flex-wrap items-center gap-3 text-xs text-textMuted mt-2">
                  <span className="bg-darkBg border border-darkBorder px-2.5 py-1 rounded-md font-semibold">
                    CGPA: <strong className="text-textPrimary">{studentProfile.cgpa}</strong>
                  </span>
                  <span className="bg-darkBg border border-darkBorder px-2.5 py-1 rounded-md font-semibold">
                    Branch: <strong className="text-textPrimary">{studentProfile.branch}</strong>
                  </span>
                  <span className="bg-darkBg border border-darkBorder px-2.5 py-1 rounded-md font-semibold">
                    Backlogs: <strong className={studentProfile.backlogs > 0 ? "text-customDanger" : "text-textPrimary"}>{studentProfile.backlogs}</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Profile Completion */}
            <div className="w-full md:w-64 text-left space-y-1.5">
              <div className="flex justify-between text-xs font-semibold text-textMuted">
                <span>Profile Completion</span>
                <span className="text-secondaryAccent">{profileCompletion}%</span>
              </div>
              <div className="w-full bg-darkBg h-2.5 rounded-full overflow-hidden border border-darkBorder/40">
                <div 
                  className="bg-gradient-to-r from-primaryAccent to-secondaryAccent h-full rounded-full"
                  style={{ width: `${profileCompletion}%` }}
                />
              </div>
            </div>
          </div>

          {/* TAB CONTENT SWITCH */}
          {activeTab === 'home' && (
            <div className="space-y-8">
              {/* SECTION 1: Company Readiness Scores */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-textPrimary">Company Readiness Scores</h3>
                  <span className="text-xs text-textMuted">Calculated dynamically against profile criteria</span>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {companies.slice(0, 4).map((company, index) => {
                    const score = getReadinessScore(studentProfile, company);
                    const meetsCgpa = studentProfile.cgpa >= company.cgpa;
                    const meetsBacklog = studentProfile.backlogs === 0; // standard zero active policy
                    const missing = company.skills.filter(s => !studentProfile.skills.includes(s));

                    return (
                      <div key={index} className="bg-darkSurface border border-darkBorder rounded-2xl p-5 flex flex-col justify-between hover:border-primaryAccent/30 transition-colors">
                        <div>
                          {/* Top row */}
                          <div className="flex items-start justify-between gap-2.5 mb-4">
                            <div className="text-left">
                              <h4 className="font-bold text-textPrimary leading-tight">{company.name}</h4>
                              <span className="text-[10px] text-textMuted font-medium uppercase tracking-wider block mt-1">Recruitment Drive</span>
                            </div>
                            {getCircularRing(score)}
                          </div>

                          {/* Criteria list */}
                          <div className="space-y-2 border-t border-darkBorder/40 pt-3 text-left">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-textMuted">CGPA Cutoff ({company.cgpa})</span>
                              {meetsCgpa ? (
                                <CheckCircle2 className="w-4 h-4 text-secondaryAccent" />
                              ) : (
                                <XCircle className="w-4 h-4 text-customDanger" />
                              )}
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-textMuted">No Active Backlogs</span>
                              {meetsBacklog ? (
                                <CheckCircle2 className="w-4 h-4 text-secondaryAccent" />
                              ) : (
                                <XCircle className="w-4 h-4 text-customDanger" />
                              )}
                            </div>
                          </div>

                          {/* Missing skills tags */}
                          {missing.length > 0 && (
                            <div className="mt-4 text-left">
                              <span className="text-[10px] uppercase font-bold text-textMuted tracking-wider block mb-1.5">Missing Skills</span>
                              <div className="flex flex-wrap gap-1">
                                {missing.map((s, idx) => (
                                  <span key={idx} className="text-[10px] bg-customDanger/10 border border-customDanger/20 text-customDanger px-1.5 py-0.5 rounded">
                                    ❌ {s}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="grid grid-cols-2 gap-2 mt-6">
                          <button
                            onClick={() => window.open(company.url, '_blank')}
                            className="btn-secondary py-2 text-xs flex items-center justify-center gap-1 hover:border-primaryAccent/30"
                          >
                            Apply Now
                            <ExternalLink className="w-3 h-3 text-textMuted" />
                          </button>
                          <button
                            onClick={() => setActiveTab('skills')}
                            className="btn-primary py-2 text-xs font-bold text-center"
                          >
                            What to Fix
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* SECTION 2: Practice Tests & Wishlist */}
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Practice Tests */}
                <div className="lg:col-span-2 bg-darkSurface border border-darkBorder rounded-2xl p-5 space-y-4">
                  <h3 className="text-lg font-bold text-textPrimary text-left">Practice Test Center</h3>
                  <p className="text-xs text-textMuted text-left mt-[-8px]">
                    Validate your learning and earn high-tier verified test badges.
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    {/* Aptitude Practice Test */}
                    <div className="bg-darkBg border border-darkBorder hover:border-primaryAccent/30 rounded-xl p-4.5 text-left flex flex-col justify-between">
                      <div>
                        <div className="inline-block bg-primaryAccent/10 text-primaryAccent text-[10px] font-bold px-2 py-0.5 rounded mb-2.5">
                          Quant + Verbal
                        </div>
                        <h4 className="font-bold text-sm text-textPrimary">Aptitude Practice Test</h4>
                        <p className="text-xs text-textMuted mt-1 leading-relaxed">
                          10 questions | 15 minutes. Quant, Logical Reasoning, and Verbal Comprehension.
                        </p>
                      </div>
                      <button
                        onClick={() => setActiveTest('aptitude')}
                        className="btn-primary py-2 text-xs font-bold mt-4 w-full"
                      >
                        Start Test
                      </button>
                    </div>

                    {/* Technical Quiz */}
                    <div className="bg-darkBg border border-darkBorder hover:border-secondaryAccent/30 rounded-xl p-4.5 text-left flex flex-col justify-between">
                      <div>
                        <div className="inline-block bg-secondaryAccent/10 text-secondaryAccent text-[10px] font-bold px-2 py-0.5 rounded mb-2.5">
                          CS Fundamentals
                        </div>
                        <h4 className="font-bold text-sm text-textPrimary">Technical Core Quiz</h4>
                        <p className="text-xs text-textMuted mt-1 leading-relaxed">
                          10 questions | 20 minutes. DSA, OOPs, SQL Databases, Web APIs, and Docker basics.
                        </p>
                      </div>
                      <button
                        onClick={() => setActiveTest('technical')}
                        className="btn-primary py-2 text-xs font-bold mt-4 w-full"
                      >
                        Start Test
                      </button>
                    </div>
                  </div>
                </div>

                {/* Wishlist */}
                <div className="bg-darkSurface border border-darkBorder rounded-2xl p-5 space-y-4 flex flex-col">
                  <h3 className="text-lg font-bold text-textPrimary text-left">Your Wishlist</h3>
                  <div className="space-y-2 flex-1">
                    {wishlist.length === 0 ? (
                      <p className="text-xs text-textMuted py-8 text-center">No companies wishlisted yet.</p>
                    ) : (
                      wishlist.map((cName, idx) => {
                        const compObj = companies.find(c => c.name === cName) || { url: "https://careers.google.com" };
                        return (
                          <div key={idx} className="flex items-center justify-between p-3 bg-darkBg border border-darkBorder/60 rounded-xl">
                            <span className="text-sm font-semibold text-textPrimary">{cName}</span>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => window.open(compObj.url, '_blank')}
                                className="p-1.5 hover:bg-darkSurface rounded-lg text-secondaryAccent"
                                title="Apply"
                              >
                                <ExternalLink className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => removeFromWishlist(cName)}
                                className="p-1.5 hover:bg-darkSurface rounded-lg text-customDanger"
                                title="Remove"
                              >
                                <XCircle className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              </div>

              {/* SECTION 3: NIP Conversion Tool */}
              <div className="bg-darkSurface border border-darkBorder rounded-2xl p-6 text-left space-y-4">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-textPrimary flex items-center gap-1.5">
                      📋 NIP → Placement Converter
                      <Sparkles className="w-4 h-4 text-secondaryAccent animate-pulse" />
                    </h3>
                    <p className="text-xs text-textMuted mt-1">
                      Not eligible for a recruitment drive? See exactly what to learn and fix to pass eligibility.
                    </p>
                  </div>
                  {/* Company Dropdown Selection */}
                  <div className="relative">
                    <select
                      value={nipCompany}
                      onChange={(e) => setNipCompany(e.target.value)}
                      className="bg-darkBg border border-darkBorder rounded-xl px-4 py-2.5 text-xs text-textPrimary focus:outline-none focus:border-primaryAccent cursor-pointer appearance-none pr-8"
                    >
                      {companies.map((c, idx) => (
                        <option key={idx} value={c.name}>{c.name}</option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-textMuted absolute right-3 top-3.5 pointer-events-none" />
                  </div>
                </div>

                {/* Dynamic Plan Output */}
                {nipLoading ? (
                  <div className="py-12 flex flex-col items-center justify-center gap-3">
                    <div className="w-8 h-8 border-4 border-primaryAccent border-t-transparent rounded-full animate-spin" />
                    <span className="text-xs text-textMuted">Generating customized action steps with Claude AI...</span>
                  </div>
                ) : (
                  <div className="bg-darkBg border border-darkBorder rounded-xl p-5 text-sm leading-relaxed text-textPrimary whitespace-pre-line relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-secondaryAccent/5 rounded-full blur-xl pointer-events-none" />
                    {nipPlan}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'companies' && (
            <div className="space-y-6 text-left">
              <h3 className="text-lg font-bold text-textPrimary">All Available Drives</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {companies.map((company, index) => {
                  const isWish = wishlist.includes(company.name);
                  const score = getReadinessScore(studentProfile, company);
                  const missingSkills = company.skills.filter(s => !studentProfile.skills.includes(s));

                  return (
                    <div key={index} className="bg-darkSurface border border-darkBorder rounded-2xl p-5 flex flex-col justify-between hover:border-secondaryAccent/30 transition-colors">
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-md font-bold text-textPrimary">{company.name}</h4>
                          <span className="text-xs bg-darkBg border border-darkBorder px-2.5 py-1 rounded text-textPrimary font-mono">
                            Cutoff: {company.cgpa} CGPA
                          </span>
                        </div>

                        <div className="space-y-2 text-xs mb-4">
                          <div className="flex justify-between">
                            <span className="text-textMuted">Readiness Score</span>
                            <span className={`font-bold ${score >= 80 ? 'text-secondaryAccent' : score >= 50 ? 'text-customWarning' : 'text-customDanger'}`}>
                              {score}%
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-textMuted">Required Stack</span>
                            <span className="text-textPrimary">{company.skills.join(', ')}</span>
                          </div>
                        </div>

                        {missingSkills.length > 0 ? (
                          <div className="mb-4">
                            <span className="text-[10px] text-textMuted uppercase font-bold block mb-1">Missing Stack</span>
                            <div className="flex flex-wrap gap-1">
                              {missingSkills.map((s, idx) => (
                                <span key={idx} className="text-[10px] bg-customDanger/10 text-customDanger px-2 py-0.5 rounded font-medium">
                                  {s}
                                </span>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <div className="mb-4 flex items-center gap-1.5 text-xs text-secondaryAccent bg-secondaryAccent/10 p-2 border border-secondaryAccent/20 rounded-lg">
                            <Check className="w-4 h-4" /> All skills matched! Ready to apply.
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2.5 pt-4 border-t border-darkBorder/40 mt-auto">
                        <button
                          onClick={() => window.open(company.url, '_blank')}
                          className="btn-secondary py-2 text-xs flex items-center justify-center gap-1 flex-1"
                        >
                          Apply
                          <ExternalLink className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => isWish ? removeFromWishlist(company.name) : addToWishlist(company.name)}
                          className={`px-3 py-2 border rounded-xl text-xs font-semibold transition-all ${
                            isWish 
                              ? 'bg-customWarning/15 border-customWarning text-customWarning' 
                              : 'border-darkBorder hover:border-customWarning/40 text-textMuted hover:text-textPrimary'
                          }`}
                        >
                          {isWish ? 'Wishlisted' : 'Wishlist'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'skills' && (
            <div className="space-y-8 text-left">
              {/* Part 1: Skill Gap Report */}
              <div className="bg-darkSurface border border-darkBorder rounded-2xl p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-textPrimary">📊 Your Skill Priority Report</h3>
                  <p className="text-xs text-textMuted mt-1">Focus study time on high impact missing skills required by maximum companies.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Left Column: Skills You Have */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-secondaryAccent uppercase tracking-wider pl-1">Skills You Have</h4>
                    <div className="space-y-2">
                      {studentProfile.skills.map((skill, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-darkBg border border-darkBorder rounded-xl">
                          <span className="text-sm font-semibold text-textPrimary">{skill}</span>
                          <span className="text-xs text-secondaryAccent font-bold flex items-center gap-1">
                            <CheckCircle2 className="w-4 h-4" /> Mastered
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Skills You Need */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-primaryAccent uppercase tracking-wider pl-1">Skills You Need</h4>
                    <div className="space-y-2">
                      {getMissingSkills().length === 0 ? (
                        <p className="text-xs text-textMuted py-8 text-center">Perfect! You meet all corporate skill criteria.</p>
                      ) : (
                        getMissingSkills().map((skill, idx) => {
                          const demand = getCompanyDemand(skill);
                          const priority = getPriorityLabel(demand);
                          const isDropdownOpen = openLearnDropdown === skill;

                          return (
                            <div key={idx} className="bg-darkBg border border-darkBorder rounded-xl p-3 space-y-3">
                              {/* Summary Header */}
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-semibold text-textPrimary">{skill}</span>
                                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${priority.color}`}>
                                    {priority.label}
                                  </span>
                                </div>
                                <span className="text-xs text-textMuted font-bold">
                                  {demand} drives require this
                                </span>
                              </div>

                              {/* Learn Button Action */}
                              <div className="relative">
                                <button
                                  onClick={() => setOpenLearnDropdown(isDropdownOpen ? null : skill)}
                                  className="w-full bg-darkSurface border border-darkBorder hover:border-primaryAccent/30 rounded-lg py-2 px-3 text-xs font-semibold text-textPrimary flex items-center justify-between transition-colors"
                                >
                                  <span>Learn Now</span>
                                  <ChevronDown className={`w-4 h-4 text-textMuted transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                                </button>

                                {/* Dropdown Popover */}
                                {isDropdownOpen && (
                                  <div className="absolute left-0 right-0 z-10 mt-1.5 bg-darkSurface border border-darkBorder rounded-xl shadow-xl overflow-hidden">
                                    {(learningLinks[skill] || [
                                      { name: "W3Schools", url: `https://www.w3schools.com/` },
                                      { name: "GeeksforGeeks", url: `https://www.geeksforgeeks.org/` },
                                      { name: "YouTube Search", url: `https://www.youtube.com/results?search_query=${encodeURIComponent(skill)}` }
                                    ]).map((link, lIdx) => (
                                      <button
                                        key={lIdx}
                                        onClick={() => { window.open(link.url, '_blank'); setOpenLearnDropdown(null); }}
                                        className="w-full text-left px-4 py-2.5 text-xs text-textPrimary hover:bg-darkBg hover:text-secondaryAccent transition-colors flex items-center justify-between"
                                      >
                                        <span>Study on {link.name}</span>
                                        <ExternalLink className="w-3.5 h-3.5" />
                                      </button>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Part 2: Skill Badges Grid */}
              <div className="bg-darkSurface border border-darkBorder rounded-2xl p-6 space-y-6">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-textPrimary">Your Skill Badges</h3>
                    <p className="text-xs text-textMuted mt-1">Upgrade your badges to increase credibility before drives.</p>
                  </div>
                  <button
                    onClick={() => setShowCertificateModal(true)}
                    className="btn-primary py-2.5 px-4 text-xs font-bold flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" /> Upload Certificate
                  </button>
                </div>

                {/* Badges Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {studentProfile.skills.map((skill, index) => {
                    const badgeLevel = studentProfile.skillBadges[skill] || "Self Declared";
                    let badgeColor = "bg-slate-700/20 text-slate-400 border-slate-700/40";
                    let statusLabel = "🔘 Self Declared";

                    if (badgeLevel === "Certificate Uploaded") {
                      badgeColor = "bg-customWarning/15 text-customWarning border-customWarning/30";
                      statusLabel = "🟡 Cert Uploaded";
                    } else if (badgeLevel === "Institution Verified") {
                      badgeColor = "bg-secondaryAccent/15 text-secondaryAccent border-secondaryAccent/30";
                      statusLabel = "✅ Inst Verified";
                    } else if (badgeLevel === "Test Verified") {
                      badgeColor = "bg-primaryAccent/15 text-primaryAccent border-primaryAccent/30";
                      statusLabel = "🏆 Test Verified";
                    }

                    return (
                      <div key={index} className="bg-darkBg border border-darkBorder rounded-xl p-4 flex flex-col items-center text-center space-y-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-darkSurface to-darkBg flex items-center justify-center font-bold text-sm text-textPrimary border border-darkBorder shadow-inner">
                          {skill.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <h5 className="text-xs font-bold text-textPrimary leading-none">{skill}</h5>
                          <span className={`inline-block mt-2 text-[10px] font-bold px-2 py-0.5 rounded border ${badgeColor}`}>
                            {statusLabel}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Badge Legend */}
                <div className="border-t border-darkBorder/60 pt-4">
                  <span className="text-[10px] uppercase font-bold text-textMuted block mb-2 text-left pl-1">Badge Levels Legend</span>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-500" />
                      <span className="text-textMuted">Self Declared (Basic default)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-customWarning" />
                      <span className="text-textMuted">Certificate Uploaded (Pending review)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-secondaryAccent" />
                      <span className="text-textMuted">Institution Verified (Approved by officer)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-primaryAccent" />
                      <span className="text-textMuted">Test Verified (Passed Practice Exams)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'tests' && (
            <div className="space-y-6 text-left">
              <h3 className="text-lg font-bold text-textPrimary">Your Test Reports</h3>
              <div className="bg-darkSurface border border-darkBorder rounded-2xl p-5 text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-primaryAccent/10 text-primaryAccent flex items-center justify-center mx-auto text-3xl">
                  🏆
                </div>
                <div>
                  <h4 className="text-lg font-bold text-textPrimary">No Official Tests Completed</h4>
                  <p className="text-xs text-textMuted mt-1">Please launch and complete a Practice Test in the Home Overview panel to view scores.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'chat' && (
            <div className="bg-darkSurface border border-darkBorder rounded-2xl p-4 h-[calc(100vh-170px)] flex flex-col justify-center text-center">
              <div className="max-w-md mx-auto space-y-4">
                <div className="w-16 h-16 bg-gradient-to-tr from-primaryAccent to-secondaryAccent rounded-2xl flex items-center justify-center mx-auto text-darkBg text-2xl font-extrabold">
                  🤖
                </div>
                <h3 className="text-xl font-bold text-textPrimary">AI Career Coach</h3>
                <p className="text-sm text-textMuted leading-relaxed">
                  Have a quick mock interview, review study templates, or draft emails to recruiters. Click on the floating 💬 button at the bottom-right of your screen to trigger your coach instantly.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="space-y-6 text-left">
              <h3 className="text-lg font-bold text-textPrimary">Student Profile Details</h3>
              <div className="bg-darkSurface border border-darkBorder rounded-2xl p-6 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-secondaryAccent/10 text-secondaryAccent flex items-center justify-center font-bold text-2xl">
                    {studentProfile.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-textPrimary">{studentProfile.name}</h4>
                    <p className="text-sm text-textMuted">{currentUser?.email || "student@demo.com"}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-darkBorder/40">
                  <div className="space-y-1">
                    <span className="text-[10px] text-textMuted uppercase font-bold tracking-wider">Registered CGPA</span>
                    <p className="text-sm font-semibold text-textPrimary">{studentProfile.cgpa} / 10.0</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] text-textMuted uppercase font-bold tracking-wider">Branch & Section</span>
                    <p className="text-sm font-semibold text-textPrimary">{studentProfile.branch} Section A</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] text-textMuted uppercase font-bold tracking-wider">Internship Experience</span>
                    <p className="text-sm font-semibold text-textPrimary">{studentProfile.internships > 0 ? `${studentProfile.internships} Months` : 'None'}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] text-textMuted uppercase font-bold tracking-wider">Completed Projects</span>
                    <p className="text-sm font-semibold text-textPrimary">{studentProfile.projects} GitHub Builds</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Upload Certificate Modal */}
      {showCertificateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-darkSurface border border-darkBorder rounded-2xl p-6 shadow-2xl glow-primary text-left">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-textPrimary flex items-center gap-2">
                <FileText className="w-5 h-5 text-secondaryAccent" />
                Upload Course Certificate
              </h3>
              <button
                onClick={() => setShowCertificateModal(false)}
                className="p-1 rounded-lg hover:bg-darkBg text-textMuted hover:text-textPrimary"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleUploadCertificate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-textMuted uppercase tracking-wider mb-2">
                  Select Skill Badge
                </label>
                <select
                  required
                  value={certSkill}
                  onChange={(e) => setCertSkill(e.target.value)}
                  className="w-full bg-darkBg border border-darkBorder focus:border-primaryAccent rounded-xl px-4 py-3 text-sm text-textPrimary focus:outline-none cursor-pointer"
                >
                  <option value="">-- Choose Skill --</option>
                  {studentProfile.skills.map((s, idx) => (
                    <option key={idx} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-textMuted uppercase tracking-wider mb-2">
                  Certificate Name / Authority
                </label>
                <input
                  type="text"
                  required
                  value={certName}
                  onChange={(e) => setCertName(e.target.value)}
                  placeholder="e.g. AWS Solutions Architect - Udemy"
                  className="w-full bg-darkBg border border-darkBorder focus:border-primaryAccent rounded-xl px-4 py-3 text-sm text-textPrimary focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCertificateModal(false)}
                  className="px-4 py-2.5 text-sm font-semibold border border-darkBorder rounded-xl text-textPrimary hover:bg-darkBg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2.5 text-sm font-semibold bg-gradient-to-r from-primaryAccent to-secondaryAccent text-darkBg rounded-xl transition-all font-bold"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Practice Test Modal Trigger */}
      {activeTest && (
        <AptitudeTestModal
          testType={activeTest}
          onClose={() => {
            // Upgrade badge to Test Verified if they score perfectly or high!
            if (activeTest === 'technical') {
              const updatedBadges = { ...studentProfile.skillBadges };
              updatedBadges["SQL"] = "Test Verified";
              updateStudentProfile({
                skillBadges: updatedBadges
              });
            }
            setActiveTest(null);
          }}
        />
      )}
    </div>
  );
}
