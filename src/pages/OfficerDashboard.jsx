import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { 
  Plus, Users, ClipboardCopy, Download, BarChart2, ShieldAlert, 
  Check, X, FileText, CheckCircle2, ChevronRight, PlaySquare
} from 'lucide-react';

export default function OfficerDashboard() {
  const [activeTab, setActiveTab] = useState('drives');
  const { 
    currentUser, drives, pendingVerifications, recentTests, 
    addCompanyDrive, approveDrive, rejectDrive, verifyBadge, publishTest 
  } = useContext(AppContext);

  // Drive Modal State
  const [showAddDriveModal, setShowAddDriveModal] = useState(false);
  const [newCompany, setNewCompany] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newPackage, setNewPackage] = useState('');
  const [newCutoff, setNewCutoff] = useState('7.0');
  const [newBacklogs, setNewBacklogs] = useState('0');
  const [newSkills, setNewSkills] = useState([]);
  const [newBranches, setNewBranches] = useState(['CSE', 'ECE']);
  const [newDeadline, setNewDeadline] = useState('2026-07-10');
  const [newUrl, setNewUrl] = useState('');

  // Shortlisting Filters
  const [cgpaFilter, setCgpaFilter] = useState('7.5');
  const [backlogFilter, setBacklogFilter] = useState('0');
  const [skillsFilter, setSkillsFilter] = useState([]);
  const [branchesFilter, setBranchesFilter] = useState(['CSE']);
  const [shortlistResults, setShortlistResults] = useState(null);

  // Conduct Test Form
  const [testTitle, setTestTitle] = useState('');
  const [testTimeLimit, setTestTimeLimit] = useState('15');
  const [testPassingScore, setTestPassingScore] = useState('70');
  const [testEligible, setTestEligible] = useState('All Eligible CSE');

  const skillsList = ['Python', 'Java', 'C++', 'JavaScript', 'React', 'Docker', 'AWS', 'System Design', 'SQL', 'Spring Boot'];
  const branchList = ['CSE', 'ECE', 'ME', 'CE', 'EEE'];

  const dummyStudents = [
    { name: "Arjun K.", cgpa: 7.8, branch: "CSE", backlogs: 0, skills: ["Python", "React", "SQL"] },
    { name: "Sneha P.", cgpa: 8.2, branch: "CSE", backlogs: 0, skills: ["Java", "Docker", "AWS"] },
    { name: "Rahul S.", cgpa: 6.8, branch: "ECE", backlogs: 0, skills: ["Python", "SQL"] },
    { name: "Amit K.", cgpa: 7.2, branch: "ME", backlogs: 1, skills: ["C++", "SQL"] },
    { name: "Priya M.", cgpa: 8.6, branch: "CSE", backlogs: 0, skills: ["Python", "Spring Boot", "React"] }
  ];

  const handleAddDrive = (e) => {
    e.preventDefault();
    if (!newCompany || !newRole) return;

    addCompanyDrive({
      company: newCompany,
      role: newRole,
      pkg: newPackage + " LPA",
      cutoff: parseFloat(newCutoff),
      backlogs: parseInt(newBacklogs),
      skills: newSkills,
      branches: newBranches,
      deadline: newDeadline,
      url: newUrl || "https://careers.google.com"
    });

    setShowAddDriveModal(false);
    setNewCompany('');
    setNewRole('');
    setNewPackage('');
    setNewSkills([]);
  };

  const handleGenerateShortlist = () => {
    const cutoff = parseFloat(cgpaFilter) || 0;
    const backlogsAllowed = parseInt(backlogFilter) || 0;

    const matched = dummyStudents.filter(student => {
      const meetsCgpa = student.cgpa >= cutoff;
      const meetsBacklog = student.backlogs <= backlogsAllowed;
      const meetsBranch = branchesFilter.includes(student.branch);
      const meetsSkills = skillsFilter.length === 0 || skillsFilter.every(s => student.skills.includes(s));
      return meetsCgpa && meetsBacklog && meetsBranch && meetsSkills;
    });

    const partial = dummyStudents.filter(student => {
      const meetsCgpa = student.cgpa >= cutoff;
      const meetsBacklog = student.backlogs <= backlogsAllowed;
      const meetsBranch = branchesFilter.includes(student.branch);
      return meetsCgpa && meetsBacklog && meetsBranch && !matched.includes(student);
    });

    setShortlistResults({
      matched,
      partialCount: partial.length
    });
  };

  const handleExportShortlist = () => {
    if (!shortlistResults || shortlistResults.matched.length === 0) return;

    let csvContent = "data:text/csv;charset=utf-8,Name,CGPA,Branch,Backlogs,Skills\n";
    shortlistResults.matched.forEach(s => {
      csvContent += `${s.name},${s.cgpa},${s.branch},${s.backlogs},"${s.skills.join(', ')}"\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `shortlist_report_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePublishTest = (e) => {
    e.preventDefault();
    if (!testTitle) return;

    publishTest({
      title: testTitle,
      time: testTimeLimit,
      score: testPassingScore,
      eligible: testEligible
    });

    setTestTitle('');
  };

  const handleSkillToggle = (skill, list, setList) => {
    setList(prev => 
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  return (
    <div className="min-h-screen bg-darkBg text-textPrimary flex flex-col">
      <Navbar />

      <div className="flex flex-1 relative">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="flex-1 p-4 lg:p-8 overflow-y-auto pb-24 lg:pb-8 max-w-7xl mx-auto w-full">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 text-left">
            <div>
              <h2 className="text-xl font-bold text-textPrimary">Placement Officer Dashboard</h2>
              <p className="text-xs text-textMuted mt-0.5">Welcome, Meera R. • Manage campus recruitments</p>
            </div>
            {activeTab === 'drives' && (
              <button
                onClick={() => setShowAddDriveModal(true)}
                className="btn-primary py-2.5 px-4 text-xs font-bold flex items-center gap-1.5"
              >
                <Plus className="w-4.5 h-4.5" /> Add New Drive
              </button>
            )}
          </div>

          {/* Active Tab Contents */}
          {activeTab === 'drives' && (
            <div className="space-y-6 text-left">
              <h3 className="text-md font-bold text-textPrimary uppercase tracking-wider pl-1">Active Recruitment Drives</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {drives.map((drive) => (
                  <div key={drive.id} className="bg-darkSurface border border-darkBorder rounded-2xl p-5 flex flex-col justify-between hover:border-primaryAccent/30 transition-colors">
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div>
                          <h4 className="font-bold text-textPrimary leading-snug">{drive.company}</h4>
                          <span className="text-[10px] text-textMuted font-bold uppercase tracking-wider block mt-1">
                            {drive.role}
                          </span>
                        </div>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                          drive.status === 'Active' 
                            ? 'bg-secondaryAccent/15 border-secondaryAccent/30 text-secondaryAccent' 
                            : 'bg-customWarning/15 border-customWarning/30 text-customWarning'
                        }`}>
                          {drive.status}
                        </span>
                      </div>

                      <div className="space-y-2 border-t border-darkBorder/40 pt-3 text-xs mb-4">
                        <div className="flex justify-between">
                          <span className="text-textMuted">Salary Package</span>
                          <span className="font-semibold text-textPrimary">{drive.pkg}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-textMuted">CGPA Cutoff</span>
                          <span className="font-semibold text-textPrimary">{drive.cutoff}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-textMuted">Backlog Policy</span>
                          <span className="font-semibold text-textPrimary">
                            {drive.backlogs === 0 ? 'Zero backlogs allowed' : `Max ${drive.backlogs} backlog`}
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-4 text-center bg-darkBg/60 p-2.5 rounded-xl border border-darkBorder/30 mb-4">
                        <div className="flex-1">
                          <span className="text-[9px] text-textMuted font-bold block">Applied</span>
                          <span className="text-sm font-extrabold text-secondaryAccent">{drive.applied}</span>
                        </div>
                        <div className="flex-1 border-x border-darkBorder/40">
                          <span className="text-[9px] text-textMuted font-bold block">Eligible</span>
                          <span className="text-sm font-extrabold text-textPrimary">{drive.eligible}</span>
                        </div>
                        <div className="flex-1">
                          <span className="text-[9px] text-textMuted font-bold block">Shortlisted</span>
                          <span className="text-sm font-extrabold text-primaryAccent">{drive.shortlisted}</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5 pt-4 border-t border-darkBorder/40 mt-auto">
                      <button className="bg-darkBg hover:bg-darkBorder/50 text-[10px] text-textPrimary font-semibold py-2 rounded-lg border border-darkBorder text-center">
                        Applicants
                      </button>
                      <button 
                        onClick={() => { setActiveTab('shortlist'); setCgpaFilter(String(drive.cutoff)); setBacklogFilter(String(drive.backlogs)); }}
                        className="bg-darkBg hover:bg-darkBorder/50 text-[10px] text-textPrimary font-semibold py-2 rounded-lg border border-darkBorder text-center"
                      >
                        Shortlist
                      </button>
                      <button 
                        onClick={handleExportShortlist}
                        className="bg-secondaryAccent/10 hover:bg-secondaryAccent/20 text-[10px] text-secondaryAccent font-bold py-2 rounded-lg border border-secondaryAccent/20 flex items-center justify-center gap-1"
                      >
                        <Download className="w-3 h-3" /> Excel
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'shortlist' && (
            <div className="space-y-6 text-left">
              <h3 className="text-md font-bold text-textPrimary uppercase tracking-wider pl-1">Smart Shortlisting Filter Panel</h3>
              <div className="grid lg:grid-cols-3 gap-6 items-start">
                
                {/* Filters configuration */}
                <div className="lg:col-span-1 bg-darkSurface border border-darkBorder rounded-2xl p-5 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-textMuted uppercase tracking-wider mb-2">
                      CGPA Cutoff
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="10"
                      value={cgpaFilter}
                      onChange={(e) => setCgpaFilter(e.target.value)}
                      className="w-full bg-darkBg border border-darkBorder focus:border-primaryAccent rounded-xl px-4 py-2.5 text-sm text-textPrimary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-textMuted uppercase tracking-wider mb-2">
                      Backlog Restrictions
                    </label>
                    <select
                      value={backlogFilter}
                      onChange={(e) => setBacklogFilter(e.target.value)}
                      className="w-full bg-darkBg border border-darkBorder focus:border-primaryAccent rounded-xl px-4 py-2.5 text-sm text-textPrimary focus:outline-none cursor-pointer"
                    >
                      <option value="0">Zero Active Backlogs</option>
                      <option value="1">Max 1 Active Backlog</option>
                      <option value="2">Max 2 Active Backlogs</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-textMuted uppercase tracking-wider mb-2">
                      Required Skills
                    </label>
                    <div className="flex flex-wrap gap-1.5 max-h-[120px] overflow-y-auto p-1.5 bg-darkBg border border-darkBorder rounded-xl">
                      {skillsList.map(skill => {
                        const active = skillsFilter.includes(skill);
                        return (
                          <button
                            key={skill}
                            onClick={() => handleSkillToggle(skill, skillsFilter, setSkillsFilter)}
                            className={`text-[10px] font-semibold px-2 py-1 rounded-md border ${
                              active ? 'bg-primaryAccent/20 border-primaryAccent text-textPrimary' : 'border-darkBorder text-textMuted'
                            }`}
                          >
                            {skill}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-textMuted uppercase tracking-wider mb-2">
                      Eligible Branches
                    </label>
                    <div className="flex flex-wrap gap-1.5 p-1.5 bg-darkBg border border-darkBorder rounded-xl">
                      {branchList.map(branch => {
                        const active = branchesFilter.includes(branch);
                        return (
                          <button
                            key={branch}
                            onClick={() => handleSkillToggle(branch, branchesFilter, setBranchesFilter)}
                            className={`text-[10px] font-semibold px-2 py-1 rounded-md border ${
                              active ? 'bg-secondaryAccent/20 border-secondaryAccent text-textPrimary' : 'border-darkBorder text-textMuted'
                            }`}
                          >
                            {branch}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    onClick={handleGenerateShortlist}
                    className="btn-primary py-3 text-xs font-bold w-full"
                  >
                    Auto-Generate Shortlist
                  </button>
                </div>

                {/* Shortlist results table */}
                <div className="lg:col-span-2 bg-darkSurface border border-darkBorder rounded-2xl p-5 space-y-4">
                  {shortlistResults === null ? (
                    <div className="py-24 text-center space-y-2 text-textMuted">
                      <Users className="w-12 h-12 mx-auto opacity-40 text-primaryAccent mb-2" />
                      <p className="font-bold text-sm text-textPrimary">Configure filters and run shortlister</p>
                      <p className="text-xs">Candidate matching statistics will be rendered here.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Shortlist Summary Headers */}
                      <div className="flex items-center justify-between p-3.5 bg-secondaryAccent/10 border border-secondaryAccent/20 rounded-xl">
                        <div className="text-left">
                          <span className="text-xs text-secondaryAccent font-bold">Matching Statistics</span>
                          <h4 className="text-sm font-bold text-textPrimary mt-0.5">
                            {shortlistResults.matched.length} students meet ALL criteria. {shortlistResults.partialCount} meet partial constraints.
                          </h4>
                        </div>
                        {shortlistResults.matched.length > 0 && (
                          <button
                            onClick={handleExportShortlist}
                            className="btn-secondary py-1.5 text-xs flex items-center gap-1.5 bg-darkBg border border-darkBorder hover:border-secondaryAccent/30"
                          >
                            <Download className="w-3.5 h-3.5" />
                            Export Excel
                          </button>
                        )}
                      </div>

                      {/* Results Table */}
                      <div className="overflow-x-auto border border-darkBorder rounded-xl">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="bg-darkBg border-b border-darkBorder text-textMuted font-bold uppercase tracking-wider">
                              <th className="p-3">Student Name</th>
                              <th className="p-3">CGPA</th>
                              <th className="p-3">Branch</th>
                              <th className="p-3">Skills matched</th>
                              <th className="p-3 text-right">Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {shortlistResults.matched.length === 0 ? (
                              <tr>
                                <td colSpan="5" className="p-8 text-center text-textMuted">No candidates matched these filters. Try reducing CGPA cutoff.</td>
                              </tr>
                            ) : (
                              shortlistResults.matched.map((s, idx) => (
                                <tr key={idx} className="border-b border-darkBorder/40 hover:bg-darkBg/30 transition-colors">
                                  <td className="p-3 font-semibold text-textPrimary">{s.name}</td>
                                  <td className="p-3 text-textPrimary">{s.cgpa}</td>
                                  <td className="p-3 text-textPrimary">{s.branch}</td>
                                  <td className="p-3 text-textMuted">{s.skills.join(', ')}</td>
                                  <td className="p-3 text-right text-secondaryAccent font-bold">✅ Eligible</td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>

              </div>

              {/* SECTION 3: Batch Skill Gap (CSS Bar Chart) */}
              <div className="bg-darkSurface border border-darkBorder rounded-2xl p-6 space-y-4">
                <div>
                  <h3 className="text-md font-bold text-textPrimary uppercase tracking-wider">📊 Batch-Wide Skill Gap Analysis</h3>
                  <p className="text-xs text-textMuted mt-1">Recommend specific training in top batch-wide missing technical areas.</p>
                </div>
                
                {/* Bar Chart */}
                <div className="space-y-4 pt-2">
                  {[
                    { name: "System Design", percentage: 71, color: "from-[#6C63FF] to-[#8C83FF]" },
                    { name: "Docker Containerization", percentage: 67, color: "from-[#6C63FF] to-[#00D4AA]" },
                    { name: "AWS Cloud Infrastructure", percentage: 58, color: "from-[#6C63FF] to-[#00D4AA]" },
                    { name: "REST APIs Integration", percentage: 44, color: "from-[#8C83FF] to-[#00D4AA]" },
                    { name: "Spring Boot Microservices", percentage: 38, color: "from-[#8C83FF] to-[#00D4AA]" }
                  ].map((gap, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-textPrimary">{gap.name}</span>
                        <span className="text-customWarning">{gap.percentage}% lacks this</span>
                      </div>
                      <div className="w-full bg-darkBg h-4 border border-darkBorder/40 rounded-lg overflow-hidden">
                        <div 
                          className={`bg-gradient-to-r ${gap.color} h-full rounded-lg transition-all duration-[1.5s]`}
                          style={{ width: `${gap.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'tests' && (
            <div className="space-y-6 text-left">
              <h3 className="text-md font-bold text-textPrimary uppercase tracking-wider pl-1">Conduct Official Exams</h3>
              <div className="grid lg:grid-cols-3 gap-6 items-start">
                
                {/* Launch Form */}
                <form onSubmit={handlePublishTest} className="lg:col-span-1 bg-darkSurface border border-darkBorder rounded-2xl p-5 space-y-4">
                  <h4 className="font-bold text-sm text-textPrimary">Create Test Paper</h4>
                  
                  <div>
                    <label className="block text-xs font-semibold text-textMuted uppercase tracking-wider mb-2">
                      Test Title
                    </label>
                    <input
                      type="text"
                      required
                      value={testTitle}
                      onChange={(e) => setTestTitle(e.target.value)}
                      placeholder="e.g. Cognizant Mock Quantitative"
                      className="w-full bg-darkBg border border-darkBorder focus:border-primaryAccent rounded-xl px-4 py-2.5 text-sm text-textPrimary focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-textMuted uppercase tracking-wider mb-2">
                        Time Limit (Mins)
                      </label>
                      <input
                        type="number"
                        min="5"
                        required
                        value={testTimeLimit}
                        onChange={(e) => setTestTimeLimit(e.target.value)}
                        className="w-full bg-darkBg border border-darkBorder focus:border-primaryAccent rounded-xl px-4 py-2.5 text-sm text-textPrimary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-textMuted uppercase tracking-wider mb-2">
                        Pass Score (%)
                      </label>
                      <input
                        type="number"
                        min="30"
                        required
                        value={testPassingScore}
                        onChange={(e) => setTestPassingScore(e.target.value)}
                        className="w-full bg-darkBg border border-darkBorder focus:border-primaryAccent rounded-xl px-4 py-2.5 text-sm text-textPrimary focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-textMuted uppercase tracking-wider mb-2">
                      Eligible Target Group
                    </label>
                    <select
                      value={testEligible}
                      onChange={(e) => setTestEligible(e.target.value)}
                      className="w-full bg-darkBg border border-darkBorder focus:border-primaryAccent rounded-xl px-4 py-2.5 text-sm text-textPrimary focus:outline-none cursor-pointer"
                    >
                      <option value="All Eligible CSE">All Eligible CSE</option>
                      <option value="All Eligible ECE">All Eligible ECE</option>
                      <option value="All Engineering Streams">All Engineering Streams</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="btn-primary py-3 text-xs font-bold w-full flex items-center justify-center gap-1.5"
                  >
                    <PlaySquare className="w-4 h-4" />
                    Publish Test
                  </button>
                </form>

                {/* Published Tests list */}
                <div className="lg:col-span-2 bg-darkSurface border border-darkBorder rounded-2xl p-5 space-y-4">
                  <h4 className="font-bold text-sm text-textPrimary">Recent Assessments Audit</h4>
                  
                  <div className="overflow-x-auto border border-darkBorder rounded-xl">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-darkBg border-b border-darkBorder text-textMuted font-bold uppercase tracking-wider">
                          <th className="p-3">Test Name</th>
                          <th className="p-3">Published Date</th>
                          <th className="p-3">Average Score</th>
                          <th className="p-3 text-right">Pass Rate</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentTests.map((t, idx) => (
                          <tr key={idx} className="border-b border-darkBorder/40 hover:bg-darkBg/30 transition-colors">
                            <td className="p-3 font-semibold text-textPrimary">{t.name}</td>
                            <td className="p-3 text-textMuted">{t.date}</td>
                            <td className="p-3 text-textPrimary">{t.avgScore}</td>
                            <td className="p-3 text-right text-secondaryAccent font-bold">{t.passRate}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            </div>
          )}

          {activeTab === 'verify' && (
            <div className="space-y-6 text-left">
              <h3 className="text-md font-bold text-textPrimary uppercase tracking-wider pl-1">Verify Student Skill Badges</h3>
              
              <div className="bg-darkSurface border border-darkBorder rounded-2xl p-5 space-y-4">
                <div className="overflow-x-auto border border-darkBorder rounded-xl">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-darkBg border-b border-darkBorder text-textMuted font-bold uppercase tracking-wider">
                        <th className="p-3">Student Name</th>
                        <th className="p-3">Skill Badge</th>
                        <th className="p-3">Badge Status</th>
                        <th className="p-3">Certificate Uploaded</th>
                        <th className="p-3 text-right">Verify Review</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pendingVerifications.length === 0 ? (
                        <tr>
                          <td colSpan="5" className="p-12 text-center text-textMuted space-y-1">
                            <CheckCircle2 className="w-10 h-10 mx-auto text-secondaryAccent opacity-40 mb-1" />
                            <p className="text-textPrimary font-bold">All verifications cleared!</p>
                            <p className="text-[11px]">No pending badge approvals found.</p>
                          </td>
                        </tr>
                      ) : (
                        pendingVerifications.map((v) => (
                          <tr key={v.id} className="border-b border-darkBorder/40 hover:bg-darkBg/30 transition-colors">
                            <td className="p-3 font-semibold text-textPrimary">{v.studentName}</td>
                            <td className="p-3 font-medium text-primaryAccent">{v.skill}</td>
                            <td className="p-3">
                              <span className="inline-block bg-customWarning/15 text-customWarning border border-customWarning/25 text-[10px] font-bold px-2 py-0.5 rounded">
                                Certificate Uploaded
                              </span>
                            </td>
                            <td className="p-3 text-textMuted italic">{v.certificate}</td>
                            <td className="p-3 text-right flex items-center justify-end gap-2.5">
                              <button
                                onClick={() => verifyBadge(v.id, 'Approve')}
                                className="p-1.5 bg-secondaryAccent/10 border border-secondaryAccent/25 text-secondaryAccent hover:bg-secondaryAccent/20 rounded-lg transition-all"
                                title="Approve Badge"
                              >
                                <Check className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => verifyBadge(v.id, 'Reject')}
                                className="p-1.5 bg-customDanger/10 border border-customDanger/25 text-customDanger hover:bg-customDanger/20 rounded-lg transition-all"
                                title="Reject Badge"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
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
                <h3 className="text-xl font-bold text-textPrimary">AI Recruitment Coach</h3>
                <p className="text-sm text-textMuted leading-relaxed">
                  Draft recruitment notices, plan test syllabi, or prepare shortlists. Click on the floating 💬 button at the bottom-right of your screen to trigger your AI assistant.
                </p>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* Add New Drive Modal */}
      {showAddDriveModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="w-full max-w-lg bg-darkSurface border border-darkBorder rounded-2xl p-6 shadow-2xl glow-primary text-left relative my-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-textPrimary flex items-center gap-2">
                <FileText className="w-5 h-5 text-secondaryAccent" />
                Add New Campus Drive
              </h3>
              <button
                onClick={() => setShowAddDriveModal(false)}
                className="p-1 rounded-lg hover:bg-darkBg text-textMuted hover:text-textPrimary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleAddDrive} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-textMuted uppercase tracking-wider mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    required
                    value={newCompany}
                    onChange={(e) => setNewCompany(e.target.value)}
                    placeholder="e.g. Google India"
                    className="w-full bg-darkBg border border-darkBorder focus:border-primaryAccent rounded-xl px-4 py-3 text-sm text-textPrimary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-textMuted uppercase tracking-wider mb-2">
                    Designation Role
                  </label>
                  <input
                    type="text"
                    required
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value)}
                    placeholder="e.g. SDE Intern"
                    className="w-full bg-darkBg border border-darkBorder focus:border-primaryAccent rounded-xl px-4 py-3 text-sm text-textPrimary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-textMuted uppercase tracking-wider mb-2">
                    Package (LPA)
                  </label>
                  <input
                    type="text"
                    required
                    value={newPackage}
                    onChange={(e) => setNewPackage(e.target.value)}
                    placeholder="e.g. 12"
                    className="w-full bg-darkBg border border-darkBorder focus:border-primaryAccent rounded-xl px-4 py-3 text-sm text-textPrimary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-textMuted uppercase tracking-wider mb-2">
                    CGPA Cutoff
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="10"
                    required
                    value={newCutoff}
                    onChange={(e) => setNewCutoff(e.target.value)}
                    className="w-full bg-darkBg border border-darkBorder focus:border-primaryAccent rounded-xl px-4 py-3 text-sm text-textPrimary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-textMuted uppercase tracking-wider mb-2">
                    Backlog Limit
                  </label>
                  <select
                    value={newBacklogs}
                    onChange={(e) => setNewBacklogs(e.target.value)}
                    className="w-full bg-darkBg border border-darkBorder focus:border-primaryAccent rounded-xl px-4 py-3 text-sm text-textPrimary focus:outline-none cursor-pointer"
                  >
                    <option value="0">Zero Active</option>
                    <option value="1">Max 1 Active</option>
                    <option value="2">Max 2 Active</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-textMuted uppercase tracking-wider mb-2">
                  Select Required Skills
                </label>
                <div className="flex flex-wrap gap-1.5 p-2 bg-darkBg border border-darkBorder rounded-xl max-h-[100px] overflow-y-auto">
                  {skillsList.map(skill => {
                    const active = newSkills.includes(skill);
                    return (
                      <button
                        type="button"
                        key={skill}
                        onClick={() => handleSkillToggle(skill, newSkills, setNewSkills)}
                        className={`text-[10px] font-semibold px-2.5 py-1.5 rounded-lg border ${
                          active ? 'bg-primaryAccent/20 border-primaryAccent text-textPrimary' : 'border-darkBorder text-textMuted'
                        }`}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-textMuted uppercase tracking-wider mb-2">
                  Careers Page URL (For Apply Now)
                </label>
                <input
                  type="url"
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  placeholder="https://careers.google.com"
                  className="w-full bg-darkBg border border-darkBorder focus:border-primaryAccent rounded-xl px-4 py-3 text-sm text-textPrimary focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddDriveModal(false)}
                  className="px-4 py-2.5 text-sm font-semibold border border-darkBorder rounded-xl text-textPrimary hover:bg-darkBg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2.5 text-sm font-semibold bg-gradient-to-r from-primaryAccent to-secondaryAccent text-darkBg rounded-xl transition-all font-bold"
                >
                  Add Drive
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
