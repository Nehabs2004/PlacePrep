import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { 
  Users, Briefcase, GraduationCap, BarChart3, CheckSquare, 
  UserPlus, FileSpreadsheet, PowerOff, ShieldCheck, Clock, Check, X
} from 'lucide-react';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const { currentUser, drives, auditLogs, approveDrive, rejectDrive } = useContext(AppContext);

  // Simulated Account Actions State
  const [successMsg, setSuccessMsg] = useState('');
  const [showAddOfficerModal, setShowAddOfficerModal] = useState(false);
  const [officerName, setOfficerName] = useState('');
  const [officerEmail, setOfficerEmail] = useState('');

  const pendingDrives = drives.filter(d => d.status === "Pending Approval");

  const triggerCsvUpload = () => {
    // Simulated CSV parse
    setSuccessMsg("CSV Processed: 142 new students imported successfully.");
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const handleAddOfficer = (e) => {
    e.preventDefault();
    if (!officerName || !officerEmail) return;

    setSuccessMsg(`Placement Officer ${officerName} created successfully. Welcome email sent.`);
    setShowAddOfficerModal(false);
    setOfficerName('');
    setOfficerEmail('');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const handleDeactivateBatch = () => {
    if (window.confirm("Are you sure you want to archive and deactivate the graduated batch (Class of 2025)? This action is irreversible.")) {
      setSuccessMsg("Batch of 2025 deactivated and archived successfully.");
      setTimeout(() => setSuccessMsg(''), 4000);
    }
  };

  return (
    <div className="min-h-screen bg-darkBg text-textPrimary flex flex-col">
      <Navbar />

      <div className="flex flex-1 relative">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="flex-1 p-4 lg:p-8 overflow-y-auto pb-24 lg:pb-8 max-w-7xl mx-auto w-full">
          {/* Header */}
          <div className="flex justify-between items-center mb-6 text-left">
            <div>
              <h2 className="text-xl font-bold text-textPrimary">System Administration Panel</h2>
              <p className="text-xs text-textMuted mt-0.5">Welcome, Administrator • Global Analytics & Audits</p>
            </div>
          </div>

          {/* Success Banner */}
          {successMsg && (
            <div className="mb-5 flex items-center gap-2.5 p-4 bg-secondaryAccent/10 border border-secondaryAccent/20 rounded-xl text-sm text-secondaryAccent text-left">
              <ShieldCheck className="w-5 h-5 flex-shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Stats Row */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Stat 1 */}
                <div className="bg-darkSurface border border-darkBorder rounded-2xl p-5 text-left space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-primaryAccent/10 text-primaryAccent flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-textMuted uppercase font-bold tracking-wider block">Total Students</span>
                    <h4 className="text-2xl font-extrabold text-textPrimary mt-1">847</h4>
                  </div>
                </div>

                {/* Stat 2 */}
                <div className="bg-darkSurface border border-darkBorder rounded-2xl p-5 text-left space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-secondaryAccent/10 text-secondaryAccent flex items-center justify-center">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-textMuted uppercase font-bold tracking-wider block">Placed batch</span>
                    <h4 className="text-2xl font-extrabold text-textPrimary mt-1">312 <span className="text-xs text-secondaryAccent font-semibold">(36.8%)</span></h4>
                  </div>
                </div>

                {/* Stat 3 */}
                <div className="bg-darkSurface border border-darkBorder rounded-2xl p-5 text-left space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-primaryAccent/10 text-primaryAccent flex items-center justify-center">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-textMuted uppercase font-bold tracking-wider block">Active Drives</span>
                    <h4 className="text-2xl font-extrabold text-textPrimary mt-1">{drives.filter(d=>d.status==='Active').length}</h4>
                  </div>
                </div>

                {/* Stat 4 */}
                <div className="bg-darkSurface border border-darkBorder rounded-2xl p-5 text-left space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-secondaryAccent/10 text-secondaryAccent flex items-center justify-center">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-textMuted uppercase font-bold tracking-wider block">Avg Package</span>
                    <h4 className="text-2xl font-extrabold text-textPrimary mt-1">₹4.2 LPA</h4>
                  </div>
                </div>
              </div>

              <div className="grid lg:grid-cols-3 gap-6">
                {/* Deptwise Placement Progress (CSS Bar) */}
                <div className="lg:col-span-2 bg-darkSurface border border-darkBorder rounded-2xl p-6 space-y-5 text-left">
                  <div>
                    <h3 className="text-md font-bold text-textPrimary uppercase tracking-wider">Department-wise Placements</h3>
                    <p className="text-xs text-textMuted mt-1">Relative placement conversions across academic streams.</p>
                  </div>

                  <div className="space-y-4">
                    {[
                      { dept: "CSE", percentage: 45, color: "bg-gradient-to-r from-primaryAccent to-secondaryAccent" },
                      { dept: "ECE", percentage: 32, color: "bg-gradient-to-r from-primaryAccent to-primaryAccent/60" },
                      { dept: "MECH", percentage: 28, color: "bg-darkBorder" },
                      { dept: "CE", percentage: 22, color: "bg-darkBorder" },
                      { dept: "EEE", percentage: 19, color: "bg-darkBorder" }
                    ].map((row, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <span className="w-12 text-xs font-bold text-textPrimary">{row.dept}</span>
                        <div className="flex-1 bg-darkBg h-4 rounded-lg overflow-hidden border border-darkBorder/40">
                          <div 
                            className={`${row.color} h-full rounded-lg transition-all duration-[1s]`}
                            style={{ width: `${row.percentage}%` }}
                          />
                        </div>
                        <span className="w-10 text-right text-xs font-semibold text-textMuted">{row.percentage}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Drive Approvals Queue */}
                <div className="bg-darkSurface border border-darkBorder rounded-2xl p-5 space-y-4 text-left">
                  <h3 className="text-md font-bold text-textPrimary uppercase tracking-wider">Pending Approvals</h3>
                  <div className="space-y-3">
                    {pendingDrives.length === 0 ? (
                      <div className="py-12 border border-dashed border-darkBorder rounded-xl text-center text-textMuted space-y-1">
                        <CheckSquare className="w-8 h-8 mx-auto text-secondaryAccent opacity-40 mb-1" />
                        <p className="font-bold text-xs text-textPrimary">All clear!</p>
                        <p className="text-[10px]">No drives pending approval.</p>
                      </div>
                    ) : (
                      pendingDrives.map((drive) => (
                        <div key={drive.id} className="p-4 bg-darkBg border border-darkBorder rounded-xl space-y-3">
                          <div>
                            <h4 className="font-bold text-xs text-textPrimary leading-none">{drive.company}</h4>
                            <span className="text-[10px] text-textMuted mt-1.5 block">Role: {drive.role} • Package: {drive.pkg}</span>
                          </div>
                          <div className="flex items-center gap-2 pt-1">
                            <button
                              onClick={() => approveDrive(drive.id)}
                              className="bg-secondaryAccent/10 hover:bg-secondaryAccent/20 border border-secondaryAccent/25 text-secondaryAccent font-bold px-3 py-1.5 rounded-lg text-xs flex items-center gap-1"
                            >
                              <Check className="w-3.5 h-3.5" /> Approve
                            </button>
                            <button
                              onClick={() => rejectDrive(drive.id)}
                              className="bg-customDanger/10 hover:bg-customDanger/20 border border-customDanger/25 text-customDanger font-bold px-3 py-1.5 rounded-lg text-xs flex items-center gap-1"
                            >
                              <X className="w-3.5 h-3.5" /> Reject
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* Audit Log Stream */}
              <div className="bg-darkSurface border border-darkBorder rounded-2xl p-6 text-left space-y-4">
                <h3 className="text-md font-bold text-textPrimary uppercase tracking-wider">System Audit Trail</h3>
                <div className="space-y-3 max-h-[250px] overflow-y-auto pr-2">
                  {auditLogs.map((log) => (
                    <div key={log.id} className="flex items-start justify-between gap-4 p-3 bg-darkBg/60 border border-darkBorder/40 rounded-xl">
                      <div className="flex items-center gap-3">
                        <Clock className="w-4 h-4 text-textMuted flex-shrink-0" />
                        <span className="text-xs text-textMuted">
                          <strong className="text-textPrimary">{log.user}</strong> {log.action}
                        </span>
                      </div>
                      <span className="text-[10px] text-textMuted uppercase font-bold font-mono tracking-tight whitespace-nowrap">{log.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'accounts' && (
            <div className="space-y-6 text-left">
              <h3 className="text-md font-bold text-textPrimary uppercase tracking-wider pl-1">Accounts & Batch Controls</h3>
              
              <div className="grid md:grid-cols-3 gap-6">
                {/* Import Students */}
                <div className="bg-darkSurface border border-darkBorder rounded-2xl p-5 space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <FileSpreadsheet className="w-8 h-8 text-secondaryAccent" />
                    <h4 className="font-bold text-sm text-textPrimary">Import Student CSV</h4>
                    <p className="text-xs text-textMuted leading-relaxed">
                      Upload batch files to seed students database automatically. Maps academic CGPA and branch headers.
                    </p>
                  </div>
                  <button
                    onClick={triggerCsvUpload}
                    className="btn-secondary py-2.5 text-xs font-bold w-full"
                  >
                    Add Students via CSV
                  </button>
                </div>

                {/* Add Officer */}
                <div className="bg-darkSurface border border-darkBorder rounded-2xl p-5 space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <UserPlus className="w-8 h-8 text-primaryAccent" />
                    <h4 className="font-bold text-sm text-textPrimary">Create Placement Officer</h4>
                    <p className="text-xs text-textMuted leading-relaxed">
                      Provision new administration profiles for department coordinators or placement officers.
                    </p>
                  </div>
                  <button
                    onClick={() => setShowAddOfficerModal(true)}
                    className="btn-primary py-2.5 text-xs font-bold w-full"
                  >
                    Add Placement Officer
                  </button>
                </div>

                {/* Batch Deactivation */}
                <div className="bg-darkSurface border border-darkBorder rounded-2xl p-5 space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <PowerOff className="w-8 h-8 text-customDanger" />
                    <h4 className="font-bold text-sm text-textPrimary">Deactivate Graduated Batch</h4>
                    <p className="text-xs text-textMuted leading-relaxed">
                      Archive profiles of students who have completed their coursework to clean dashboard logs.
                    </p>
                  </div>
                  <button
                    onClick={handleDeactivateBatch}
                    className="bg-customDanger/10 hover:bg-customDanger/20 border border-customDanger/20 text-customDanger py-2.5 text-xs font-bold w-full transition-colors rounded-xl"
                  >
                    Deactivate Graduated Batch
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'drives' && (
            <div className="space-y-6 text-left">
              <h3 className="text-md font-bold text-textPrimary uppercase tracking-wider pl-1">All Recruitment Drives</h3>
              <div className="bg-darkSurface border border-darkBorder rounded-2xl p-5">
                <div className="overflow-x-auto border border-darkBorder rounded-xl">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-darkBg border-b border-darkBorder text-textMuted font-bold uppercase tracking-wider">
                        <th className="p-3">Company</th>
                        <th className="p-3">Designation</th>
                        <th className="p-3">Required Cutoff</th>
                        <th className="p-3">Deadline</th>
                        <th className="p-3 text-right">Approval Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {drives.map((d, idx) => (
                        <tr key={idx} className="border-b border-darkBorder/40 hover:bg-darkBg/30 transition-colors">
                          <td className="p-3 font-semibold text-textPrimary">{d.company}</td>
                          <td className="p-3 text-textPrimary">{d.role}</td>
                          <td className="p-3 text-textMuted">{d.cutoff} CGPA</td>
                          <td className="p-3 text-textMuted">{d.deadline}</td>
                          <td className={`p-3 text-right font-bold ${d.status === 'Active' ? 'text-secondaryAccent' : 'text-customWarning'}`}>
                            {d.status}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-6 text-left">
              <h3 className="text-md font-bold text-textPrimary uppercase tracking-wider pl-1">Global Batch Statistics</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-darkSurface border border-darkBorder rounded-2xl p-5 space-y-4">
                  <h4 className="font-bold text-sm text-textPrimary">Recruitment Conversion Stats</h4>
                  <div className="bg-darkBg border border-darkBorder/60 rounded-xl p-6 text-center space-y-2">
                    <span className="text-4xl font-extrabold text-secondaryAccent">36.8%</span>
                    <p className="text-xs text-textMuted">Overall Placement success rate across engineering faculties.</p>
                  </div>
                </div>

                <div className="bg-darkSurface border border-darkBorder rounded-2xl p-5 space-y-4">
                  <h4 className="font-bold text-sm text-textPrimary">Average Package Target (LPA)</h4>
                  <div className="bg-darkBg border border-darkBorder/60 rounded-xl p-6 text-center space-y-2">
                    <span className="text-4xl font-extrabold text-primaryAccent">₹4.2 LPA</span>
                    <p className="text-xs text-textMuted">Average salary package for successfully placed students.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'audit' && (
            <div className="space-y-6 text-left">
              <h3 className="text-md font-bold text-textPrimary uppercase tracking-wider pl-1">All System Audit Logs</h3>
              <div className="bg-darkSurface border border-darkBorder rounded-2xl p-5 space-y-3">
                {auditLogs.map((log) => (
                  <div key={log.id} className="flex items-start justify-between gap-4 p-3 bg-darkBg/60 border border-darkBorder/40 rounded-xl">
                    <div className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-textMuted flex-shrink-0" />
                      <span className="text-xs text-textMuted">
                        <strong className="text-textPrimary">{log.user}</strong> {log.action}
                      </span>
                    </div>
                    <span className="text-[10px] text-textMuted uppercase font-bold font-mono tracking-tight whitespace-nowrap">{log.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Add Officer Modal */}
      {showAddOfficerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-darkSurface border border-darkBorder rounded-2xl p-6 shadow-2xl glow-primary text-left">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-textPrimary flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-secondaryAccent" />
                Add Placement Officer
              </h3>
              <button
                onClick={() => setShowAddOfficerModal(false)}
                className="p-1 rounded-lg hover:bg-darkBg text-textMuted hover:text-textPrimary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleAddOfficer} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-textMuted uppercase tracking-wider mb-2">
                  Officer Name
                </label>
                <input
                  type="text"
                  required
                  value={officerName}
                  onChange={(e) => setOfficerName(e.target.value)}
                  placeholder="e.g. Rajesh Kumar"
                  className="w-full bg-darkBg border border-darkBorder focus:border-primaryAccent rounded-xl px-4 py-3 text-sm text-textPrimary focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-textMuted uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={officerEmail}
                  onChange={(e) => setOfficerEmail(e.target.value)}
                  placeholder="rajesh@placement.edu"
                  className="w-full bg-darkBg border border-darkBorder focus:border-primaryAccent rounded-xl px-4 py-3 text-sm text-textPrimary focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddOfficerModal(false)}
                  className="px-4 py-2.5 text-sm font-semibold border border-darkBorder rounded-xl text-textPrimary hover:bg-darkBg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2.5 text-sm font-semibold bg-gradient-to-r from-primaryAccent to-secondaryAccent text-darkBg rounded-xl transition-all font-bold"
                >
                  Create Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
