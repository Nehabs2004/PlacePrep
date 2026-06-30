import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

const DEFAULT_STUDENT_PROFILE = {
  name: "Arjun K.",
  email: "student@demo.com",
  cgpa: 7.8,
  branch: "CSE",
  backlogs: 0,
  skills: ["Python", "Django", "SQL", "JavaScript", "React"],
  projects: 3,
  internships: 1,
  certifications: ["Python for Data Science - Coursera"],
  interestedRoles: ["Software Engineer", "Backend Dev"],
  preferredLocations: ["Bangalore", "Remote"],
  wishlist: ["Google", "Microsoft", "Zoho"],
  // badge statuses for skills: "Self Declared", "Certificate Uploaded", "Institution Verified", "Test Verified"
  skillBadges: {
    "Python": "Institution Verified",
    "Django": "Self Declared",
    "SQL": "Test Verified",
    "JavaScript": "Certificate Uploaded",
    "React": "Self Declared"
  }
};

const DEFAULT_COMPANIES = [
  { "name": "TCS NextStep", "cgpa": 6.0, "backlogs": 0, "skills": ["Python", "SQL", "Docker", "REST APIs"], "url": "https://www.tcs.com/careers", "score": 82 },
  { "name": "Infosys Systems", "cgpa": 6.5, "backlogs": 0, "skills": ["Java", "Spring Boot", "SQL", "Agile"], "url": "https://www.infosys.com/careers/", "score": 74 },
  { "name": "Amazon SDE", "cgpa": 8.0, "backlogs": 0, "skills": ["DSA Advanced", "System Design", "AWS", "Python"], "url": "https://www.amazon.jobs/", "score": 54 },
  { "name": "Wipro Elite", "cgpa": 7.0, "backlogs": 1, "skills": ["Python", "SQL Advanced", "Cloud"], "url": "https://careers.wipro.com/", "score": 68 },
  { "name": "Google", "cgpa": 8.5, "backlogs": 0, "skills": ["DSA Advanced", "System Design", "ML", "Python"], "url": "https://careers.google.com/", "score": 38 },
  { "name": "Zoho", "cgpa": 6.0, "backlogs": 0, "skills": ["Java", "React", "SQL"], "url": "https://careers.zoho.com/", "score": 79 }
];

const DEFAULT_DRIVES = [
  { id: 1, company: "TCS NextStep", role: "Ninja / Digital SDE", pkg: "3.6 - 7.0 LPA", cutoff: 6.0, backlogs: 0, skills: ["Python", "SQL", "Docker"], branches: ["CSE", "ECE", "EEE"], date: "2026-07-15", deadline: "2026-07-05", url: "https://www.tcs.com/careers", applied: 189, eligible: 234, shortlisted: 45, status: "Active" },
  { id: 2, company: "Infosys Systems", role: "Specialist Programmer", pkg: "6.2 - 9.5 LPA", cutoff: 6.5, backlogs: 0, skills: ["Java", "Spring Boot", "SQL"], branches: ["CSE", "ECE"], date: "2026-07-20", deadline: "2026-07-10", url: "https://www.infosys.com/careers/", applied: 167, eligible: 198, shortlisted: 0, status: "Active" },
  { id: 3, company: "Wipro Elite", role: "Project Engineer", pkg: "3.5 - 5.0 LPA", cutoff: 7.0, backlogs: 1, skills: ["Python", "SQL Advanced", "Cloud"], branches: ["CSE", "ECE", "ME", "CE"], date: "2026-07-25", deadline: "2026-07-12", url: "https://careers.wipro.com/", applied: 92, eligible: 145, shortlisted: 28, status: "Active" }
];

export const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('placeprep_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [studentProfile, setStudentProfile] = useState(() => {
    const saved = localStorage.getItem('placeprep_student_profile');
    return saved ? JSON.parse(saved) : DEFAULT_STUDENT_PROFILE;
  });

  const [companies, setCompanies] = useState(() => {
    const saved = localStorage.getItem('placeprep_companies');
    return saved ? JSON.parse(saved) : DEFAULT_COMPANIES;
  });

  const [drives, setDrives] = useState(() => {
    const saved = localStorage.getItem('placeprep_drives');
    return saved ? JSON.parse(saved) : DEFAULT_DRIVES;
  });

  const [wishlist, setWishlist] = useState(() => {
    return studentProfile?.wishlist || ["Google", "Microsoft", "Zoho"];
  });

  const [apiKey, setApiKeyState] = useState(() => {
    return localStorage.getItem('placeprep_api_key') || '';
  });

  const [chatHistory, setChatHistory] = useState([]);

  const [pendingVerifications, setPendingVerifications] = useState([
    { id: 1, studentName: "Rahul S.", skill: "React", status: "Pending", certificate: "React Advanced - Udemy" },
    { id: 2, studentName: "Sneha P.", skill: "Docker", status: "Pending", certificate: "Docker Certified Associate" },
    { id: 3, studentName: "Amit K.", skill: "AWS", status: "Pending", certificate: "AWS Solutions Architect" },
    { id: 4, studentName: "Arjun K.", skill: "Docker", status: "Pending", certificate: "Docker Course Completion" },
    { id: 5, studentName: "Priya M.", skill: "Spring Boot", status: "Pending", certificate: "Spring Boot Developer Cert" }
  ]);

  const [recentTests, setRecentTests] = useState([
    { name: "Cognizant Prep Aptitude", date: "2026-06-25", avgScore: "7.2/10", passRate: "84%" },
    { name: "Wipro Elite Coding Quiz", date: "2026-06-22", avgScore: "12.4/15", passRate: "72%" }
  ]);

  const [auditLogs, setAuditLogs] = useState([
    { id: 1, user: "Meera R. (Officer)", action: "added TCS Drive", time: "2 hrs ago" },
    { id: 2, user: "Arjun K. (Student)", action: "updated skills: Python, Django, React", time: "3 hrs ago" },
    { id: 3, user: "Admin", action: "approved Infosys Drive", "time": "yesterday" },
    { id: 4, user: "Meera R. (Officer)", action: "shortlisted 45 students for TCS", time: "2 days ago" }
  ]);

  const [hasOnboarded, setHasOnboarded] = useState(() => {
    return localStorage.getItem('placeprep_has_onboarded') === 'true';
  });

  // Sync state changes to LocalStorage
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('placeprep_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('placeprep_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('placeprep_student_profile', JSON.stringify(studentProfile));
    setWishlist(studentProfile?.wishlist || []);
  }, [studentProfile]);

  useEffect(() => {
    localStorage.setItem('placeprep_companies', JSON.stringify(companies));
  }, [companies]);

  useEffect(() => {
    localStorage.setItem('placeprep_drives', JSON.stringify(drives));
  }, [drives]);

  useEffect(() => {
    localStorage.setItem('placeprep_has_onboarded', String(hasOnboarded));
  }, [hasOnboarded]);

  const login = (email, password, role) => {
    // Standard mock credentials check
    const creds = {
      Student: { email: 'student@demo.com', password: 'student123', name: 'Arjun K.' },
      Officer: { email: 'officer@demo.com', password: 'officer123', name: 'Meera R.' },
      Admin: { email: 'admin@demo.com', password: 'admin123', name: 'Admin Account' }
    };

    const match = creds[role];
    if (match && match.email === email && match.password === password) {
      const user = { email: match.email, name: match.name, role: role };
      setCurrentUser(user);
      addAuditLog(match.name, `logged in as ${role}`);
      return { success: true };
    }
    return { success: false, error: 'Invalid email or password.' };
  };

  const logout = () => {
    if (currentUser) {
      addAuditLog(currentUser.name, 'logged out');
    }
    setCurrentUser(null);
  };

  const updateStudentProfile = (profile) => {
    setStudentProfile(prev => {
      const updated = { ...prev, ...profile };
      return updated;
    });
    addAuditLog(profile.name || "Student", "updated onboarding profile");
  };

  const setApiKey = (key) => {
    setApiKeyState(key);
    localStorage.setItem('placeprep_api_key', key);
  };

  const addToWishlist = (companyName) => {
    if (!studentProfile.wishlist.includes(companyName)) {
      const updatedWish = [...studentProfile.wishlist, companyName];
      setStudentProfile(prev => ({
        ...prev,
        wishlist: updatedWish
      }));
      addAuditLog(studentProfile.name, `added ${companyName} to wishlist`);
    }
  };

  const removeFromWishlist = (companyName) => {
    const updatedWish = studentProfile.wishlist.filter(c => c !== companyName);
    setStudentProfile(prev => ({
      ...prev,
      wishlist: updatedWish
    }));
    addAuditLog(studentProfile.name, `removed ${companyName} from wishlist`);
  };

  const addCompanyDrive = (drive) => {
    const newDrive = {
      id: Date.now(),
      applied: 0,
      eligible: 100, // mock
      shortlisted: 0,
      status: "Pending Approval",
      ...drive
    };
    setDrives(prev => [newDrive, ...prev]);
    
    // Add company to global list
    const newCompany = {
      name: drive.company,
      cgpa: parseFloat(drive.cutoff),
      backlogs: drive.backlogs,
      skills: drive.skills,
      url: drive.url || "https://careers.google.com",
      score: 50 // default score
    };
    setCompanies(prev => [newCompany, ...prev]);
    addAuditLog(currentUser?.name || "Officer", `submitted new drive: ${drive.company} for approval`);
  };

  const approveDrive = (id) => {
    setDrives(prev => prev.map(d => d.id === id ? { ...d, status: "Active" } : d));
    const d = drives.find(d => d.id === id);
    addAuditLog(currentUser?.name || "Admin", `approved recruitment drive: ${d?.company}`);
  };

  const rejectDrive = (id) => {
    setDrives(prev => prev.filter(d => d.id !== id));
    const d = drives.find(d => d.id === id);
    addAuditLog(currentUser?.name || "Admin", `rejected recruitment drive: ${d?.company}`);
  };

  const verifyBadge = (id, action) => {
    const cert = pendingVerifications.find(v => v.id === id);
    if (!cert) return;

    if (action === 'Approve') {
      // If approved, verify the badge for the student
      if (cert.studentName === "Arjun K.") {
        setStudentProfile(prev => {
          const updatedBadges = { ...prev.skillBadges };
          updatedBadges[cert.skill] = "Institution Verified";
          // Also add skill to skills list if not already present
          const updatedSkills = [...prev.skills];
          if (!updatedSkills.includes(cert.skill)) {
            updatedSkills.push(cert.skill);
          }
          return {
            ...prev,
            skills: updatedSkills,
            skillBadges: updatedBadges
          };
        });
      }
      addAuditLog(currentUser?.name || "Officer", `approved skill badge (${cert.skill}) for ${cert.studentName}`);
    } else {
      addAuditLog(currentUser?.name || "Officer", `rejected skill badge (${cert.skill}) for ${cert.studentName}`);
    }

    // Remove from pending
    setPendingVerifications(prev => prev.filter(v => v.id !== id));
  };

  const publishTest = (test) => {
    const newTest = {
      name: test.title,
      date: new Date().toISOString().split('T')[0],
      avgScore: "Pending",
      passRate: "Pending"
    };
    setRecentTests(prev => [newTest, ...prev]);
    addAuditLog(currentUser?.name || "Officer", `published official test: ${test.title}`);
  };

  const addAuditLog = (user, action) => {
    const newLog = {
      id: Date.now(),
      user: user,
      action: action,
      time: "Just now"
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Helper function to calculate readiness score dynamically
  const getReadinessScore = (student, company) => {
    let score = 100;
    
    // CGPA Gap
    if (student.cgpa < company.cgpa) {
      const gap = company.cgpa - student.cgpa;
      score -= Math.min(gap * 40, 50); // deduct up to 50 points
    }

    // Backlog Check
    if (student.backlogs > company.backlogs) {
      score -= 30;
    }

    // Skill Gap
    const missing = company.skills.filter(s => !student.skills.includes(s));
    const missingDeduction = (missing.length / company.skills.length) * 40;
    score -= missingDeduction;

    return Math.max(Math.round(score), 10);
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      studentProfile,
      companies,
      drives,
      wishlist,
      apiKey,
      chatHistory,
      pendingVerifications,
      recentTests,
      auditLogs,
      hasOnboarded,
      setHasOnboarded,
      login,
      logout,
      updateStudentProfile,
      setApiKey,
      addToWishlist,
      removeFromWishlist,
      addCompanyDrive,
      approveDrive,
      rejectDrive,
      verifyBadge,
      publishTest,
      getReadinessScore,
      setChatHistory
    }}>
      {children}
    </AppContext.Provider>
  );
};
