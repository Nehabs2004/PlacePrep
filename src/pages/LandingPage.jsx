import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Target, Search, Bot, ArrowRight, Award, Compass, ShieldCheck } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-darkBg text-textPrimary flex flex-col relative overflow-hidden">
      {/* Decorative blurred background shapes */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-primaryAccent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-secondaryAccent/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Header / Nav */}
      <nav className="w-full border-b border-darkBorder/60 bg-darkBg/60 backdrop-blur-md px-6 py-4 flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primaryAccent to-secondaryAccent flex items-center justify-center text-darkBg font-bold text-lg shadow-lg shadow-primaryAccent/20">
            PP
          </div>
          <span className="font-extrabold text-xl tracking-wider text-textPrimary">
            Place<span className="text-secondaryAccent font-semibold">Prep</span>
          </span>
        </div>
        <button
          onClick={() => navigate('/login')}
          className="btn-secondary text-xs px-4 py-2 hover:bg-darkBorder/50"
        >
          Sign In
        </button>
      </nav>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto py-16 lg:py-24 z-10">
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primaryAccent/10 to-secondaryAccent/10 border border-primaryAccent/30 rounded-full px-4.5 py-1.5 mb-6 hover:scale-105 transition-transform">
          <Compass className="w-4 h-4 text-secondaryAccent animate-spin [animation-duration:10s]" />
          <span className="text-xs font-semibold bg-gradient-to-r from-primaryAccent to-secondaryAccent bg-clip-text text-transparent">
            Your Personalized Placement Success Partner
          </span>
        </div>
        
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-textPrimary">
          Know Exactly Where You Stand. <br />
          <span className="bg-gradient-to-r from-primaryAccent to-secondaryAccent bg-clip-text text-transparent">
            Before Placement Season Hits.
          </span>
        </h1>
        
        <p className="mt-6 text-base sm:text-lg text-textMuted max-w-2xl leading-relaxed">
          PlacePrep gives every student a readiness score, skill gap report, and a clear path to their dream company. Don't guess your readiness. Prove it.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center w-full max-w-md">
          <button
            onClick={() => navigate('/login')}
            className="btn-primary flex items-center justify-center gap-2 py-4 font-bold text-sm shadow-xl shadow-primaryAccent/10"
          >
            Get Started as Student
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => navigate('/login')}
            className="btn-secondary flex items-center justify-center gap-2 py-4 text-sm hover:border-secondaryAccent/40"
          >
            Placement Cell Login
          </button>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 w-full mt-20 lg:mt-28 text-left">
          {/* Card 1 */}
          <div className="card-gradient rounded-2xl p-6 border border-darkBorder hover:border-primaryAccent/40 transition-all duration-300 group hover:-translate-y-1">
            <div className="w-12 h-12 rounded-xl bg-primaryAccent/10 text-primaryAccent flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-textPrimary mb-2">🎯 Readiness Score</h3>
            <p className="text-sm text-textMuted leading-relaxed">
              See your score for every company drive, instantly calculated based on CGPA, branch, active backlogs, and key skill requirements.
            </p>
          </div>

          {/* Card 2 */}
          <div className="card-gradient rounded-2xl p-6 border border-darkBorder hover:border-secondaryAccent/40 transition-all duration-300 group hover:-translate-y-1">
            <div className="w-12 h-12 rounded-xl bg-secondaryAccent/10 text-secondaryAccent flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-textPrimary mb-2">🔍 Skill Gap Analysis</h3>
            <p className="text-sm text-textMuted leading-relaxed">
              Know exactly which skills are keeping you out of recruitment eligibility. Access direct learning paths to fix them.
            </p>
          </div>

          {/* Card 3 */}
          <div className="card-gradient rounded-2xl p-6 border border-darkBorder hover:border-primaryAccent/40 transition-all duration-300 group hover:-translate-y-1">
            <div className="w-12 h-12 rounded-xl bg-primaryAccent/10 text-primaryAccent flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Bot className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-textPrimary mb-2">🤖 AI-Powered Guidance</h3>
            <p className="text-sm text-textMuted leading-relaxed">
              Get a personal placement coach powered by Claude AI to guide you on certification verification, code reviews, and mock tests.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-darkBorder/60 bg-darkSurface/30 py-8 px-6 text-center text-xs text-textMuted z-10 mt-auto">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-secondaryAccent" />
            Trusted by placement cells across India
          </span>
          <span>© 2026 PlacePrep. Built for career readiness.</span>
        </div>
      </footer>
    </div>
  );
}
