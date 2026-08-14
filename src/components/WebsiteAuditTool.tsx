import React, { useState } from 'react';
import { AUDIT_QUESTIONS } from '../data/portfolioData';
import { Sparkles, CheckCircle2, ArrowRight, RotateCcw, ShieldAlert, Award, Send } from 'lucide-react';

interface WebsiteAuditToolProps {
  onDirectContact?: (auditResultNotes?: string) => void;
  onBookConsultation?: (service: string) => void;
}

interface AnswerRecord {
  label: string;
  points: number;
}

export const WebsiteAuditTool: React.FC<WebsiteAuditToolProps> = ({ onDirectContact, onBookConsultation }) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, AnswerRecord>>({});
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  const handleSelectOption = (questionId: number, label: string, points: number) => {
    const updated: Record<number, AnswerRecord> = { ...answers, [questionId]: { label, points } };
    setAnswers(updated);

    if (currentStep < AUDIT_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const calculateScore = () => {
    const entries = Object.values(answers) as AnswerRecord[];
    const totalPoints = entries.reduce((acc, curr) => acc + curr.points, 0);
    const maxPoints = AUDIT_QUESTIONS.length * 40;
    return Math.round((totalPoints / maxPoints) * 100);
  };

  const resetAudit = () => {
    setAnswers({});
    setCurrentStep(0);
    setIsCompleted(false);
  };

  const score = calculateScore();


  const getScoreSummary = (scoreVal: number) => {
    if (scoreVal < 45) {
      return {
        level: 'Critical Friction Alert',
        color: 'text-red-600 bg-red-50 border-red-200',
        badge: 'bg-red-600 text-white',
        summary: 'Your website is currently creating significant friction. Visitors are likely bouncing due to outdated visuals, confusing navigation, or weak mobile responsiveness.',
        recommendation: 'A comprehensive Wix or platform redesign will immediately modernize your brand, protect lost inquiries, and establish trust in the first 3 seconds.',
      };
    } else if (scoreVal < 75) {
      return {
        level: 'Moderate Conversion Bottlenecks',
        color: 'text-amber-700 bg-amber-50 border-amber-200',
        badge: 'bg-amber-500 text-neutral-950',
        summary: 'Your website has good foundational elements, but key conversion triggers, value positioning, or mobile refinements are missing.',
        recommendation: 'A targeted UX elevation and visual restructuring will eliminate friction and double your lead conversion rate.',
      };
    } else {
      return {
        level: 'Solid Foundation — Ready for Scale',
        color: 'text-emerald-700 bg-emerald-50 border-emerald-200',
        badge: 'bg-emerald-600 text-white',
        summary: 'Your site is doing well! You are ready for high-converting custom landing pages, refined micro-interactions, and continuous A/B optimization.',
        recommendation: 'Focus on dedicated campaign landing pages and high-impact case study presentation.',
      };
    }
  };

  const result = getScoreSummary(score);

  return (
    <section id="audit" className="py-20 bg-white border-b border-neutral-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-extrabold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Interactive Diagnostic Tool</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">
            Free 60-Second Website <span className="bg-amber-300 px-2 py-0.5 rounded text-neutral-950">Friction & Readiness Audit</span>
          </h2>
          <p className="mt-3 text-neutral-600 text-sm sm:text-base">
            Answer 4 quick diagnostic questions to discover what is holding back your conversions and get actionable redesign recommendations.
          </p>
        </div>

        {/* Audit Container */}
        <div className="bg-[#FAF9F5] rounded-3xl p-6 sm:p-10 border border-neutral-200 shadow-lg">
          {!isCompleted ? (
            <div>
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex justify-between items-center text-xs font-bold text-neutral-500 uppercase tracking-wider mb-2">
                  <span>Question {currentStep + 1} of {AUDIT_QUESTIONS.length}</span>
                  <span>{Math.round(((currentStep + 1) / AUDIT_QUESTIONS.length) * 100)}% Complete</span>
                </div>
                <div className="w-full h-2.5 bg-neutral-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-400 rounded-full transition-all duration-300"
                    style={{ width: `${((currentStep + 1) / AUDIT_QUESTIONS.length) * 100}%` }}
                  />
                </div>
              </div>

              {/* Current Question */}
              <div className="mb-8">
                <h3 className="text-xl sm:text-2xl font-extrabold text-neutral-900 mb-2">
                  {AUDIT_QUESTIONS[currentStep].question}
                </h3>
                <p className="text-sm text-neutral-500">
                  Select the option that most accurately reflects your current situation:
                </p>
              </div>

              {/* Options Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {AUDIT_QUESTIONS[currentStep].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(AUDIT_QUESTIONS[currentStep].id, option.label, option.points)}
                    className="text-left p-5 rounded-2xl bg-white border border-neutral-200 hover:border-amber-400 hover:bg-amber-50/40 hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between group"
                  >
                    <div>
                      <div className="font-bold text-neutral-900 group-hover:text-neutral-950 text-base mb-1.5 flex items-center justify-between">
                        <span>{option.label}</span>
                        <div className="w-5 h-5 rounded-full border border-neutral-300 group-hover:border-amber-500 group-hover:bg-amber-400 flex items-center justify-center transition-colors">
                          <CheckCircle2 className="w-3.5 h-3.5 text-neutral-950 opacity-0 group-hover:opacity-100" />
                        </div>
                      </div>
                      <p className="text-xs text-neutral-600 leading-relaxed">
                        {option.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              {/* Navigation Footer */}
              <div className="mt-8 pt-6 border-t border-neutral-200 flex justify-between items-center text-xs text-neutral-500">
                {currentStep > 0 ? (
                  <button
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="font-semibold text-neutral-700 hover:text-black cursor-pointer underline"
                  >
                    ← Previous Question
                  </button>
                ) : (
                  <span>Instant diagnosis • 100% Free</span>
                )}
                <span className="italic">Click any option to proceed</span>
              </div>
            </div>
          ) : (
            /* Results Screen */
            <div className="text-center py-4">
              <div className="w-16 h-16 rounded-full bg-amber-400/20 text-amber-500 mx-auto flex items-center justify-center mb-4">
                <Award className="w-8 h-8 text-neutral-900" />
              </div>

              <div className="inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider mb-2 bg-neutral-900 text-white">
                Diagnostic Result
              </div>

              <h3 className="text-3xl sm:text-4xl font-black text-neutral-900">
                Website Clarity & Conversion Score: <span className="text-amber-500">{score} / 100</span>
              </h3>

              {/* Assessment Box */}
              <div className={`mt-6 p-6 sm:p-8 rounded-2xl border ${result.color} text-left max-w-3xl mx-auto shadow-sm`}>
                <div className="flex items-center gap-2 mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-extrabold tracking-wide uppercase ${result.badge}`}>
                    {result.level}
                  </span>
                </div>
                <h4 className="text-lg font-bold text-neutral-900 mb-2">
                  What This Means For Your Business
                </h4>
                <p className="text-sm text-neutral-700 mb-4 leading-relaxed">
                  {result.summary}
                </p>
                <div className="p-4 rounded-xl bg-white/80 border border-neutral-200/80">
                  <div className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1">
                    Rex's Strategic Fix
                  </div>
                  <p className="text-sm font-semibold text-neutral-900">
                    {result.recommendation}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={() => {
                    const notes = `Audit Score: ${score}/100 - ${result.level}`;
                    if (onBookConsultation) {
                      onBookConsultation(`Website Redesign (${notes})`);
                    } else if (onDirectContact) {
                      onDirectContact(notes);
                    }
                  }}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4 text-amber-400" />
                  <span>Discuss Your Fix With Rex</span>
                </button>
                <button
                  onClick={resetAudit}
                  className="w-full sm:w-auto px-6 py-4 rounded-xl bg-white hover:bg-neutral-100 text-neutral-700 border border-neutral-300 font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Retake Audit</span>
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
