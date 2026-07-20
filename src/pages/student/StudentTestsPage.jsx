import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Play,
  Clock,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Award,
  BookOpen,
  RotateCcw,
  ChevronRight,
  BrainCircuit,
  Timer,
  Check
} from 'lucide-react';
import { Card, CardHeader, CardTitle } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { StatCard } from '../../components/common/StatCard';
import { useToast } from '../../context/ToastContext';

export const StudentTestsPage = () => {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState('Upcoming');
  const [selectedTestForStart, setSelectedTestForStart] = useState(null);
  const [selectedTestForInstructions, setSelectedTestForInstructions] = useState(null);
  const [isCbtExamActive, setIsCbtExamActive] = useState(false);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);

  const testsList = [
    {
      id: 'TST-901',
      title: 'All India Grand Mock Test #5 (CBT Pattern)',
      category: 'AI Mock Tests',
      questions: 75,
      marks: 300,
      duration: '180 Mins',
      date: 'Sunday, 26 Jul 2026',
      time: '09:00 AM - 12:00 PM',
      status: 'Upcoming',
      difficulty: 'Advanced Level',
      gradient: 'from-blue-600 to-indigo-700'
    },
    {
      id: 'TST-902',
      title: 'Rotational Mechanics & Torque Mastery Chapter Test',
      category: 'Chapter Tests',
      questions: 30,
      marks: 120,
      duration: '60 Mins',
      date: 'Available Now',
      time: 'Self Paced',
      status: 'Ready to Start',
      difficulty: 'Medium-Hard',
      gradient: 'from-purple-600 to-pink-600'
    },
    {
      id: 'TST-903',
      title: 'Organic Reaction Mechanism DPP #14 Test',
      category: 'Homework Tests',
      questions: 20,
      marks: 80,
      duration: '45 Mins',
      date: 'Due Tomorrow 11:59 PM',
      time: 'Self Paced',
      status: 'In Progress',
      difficulty: 'Medium',
      gradient: 'from-emerald-600 to-teal-700'
    },
    {
      id: 'TST-904',
      title: 'Calculus Integration & Area Under Curve Practice Test',
      category: 'Practice Tests',
      questions: 25,
      marks: 100,
      duration: '50 Mins',
      date: 'Available Now',
      time: 'Self Paced',
      status: 'Ready to Start',
      difficulty: 'Hard',
      gradient: 'from-amber-500 to-orange-600'
    }
  ];

  const recentAttempts = [
    { id: 'ATT-101', title: 'JEE Main Full Length Mock #4', date: '12 Jul 2026', score: '282 / 300', percentile: '99.84 %ile', rank: 'Rank #1', status: 'Passed' },
    { id: 'ATT-102', title: 'Physics Mechanics Mastery Test', date: '05 Jul 2026', score: '92 / 100', percentile: '99.20 %ile', rank: 'Rank #2', status: 'Passed' },
    { id: 'ATT-103', title: 'Chemistry Organic Name Reactions', date: '28 Jun 2026', score: '95 / 100', percentile: '99.50 %ile', rank: 'Rank #1', status: 'Passed' },
  ];

  const sampleQuestions = [
    { id: 1, text: 'A uniform disc of mass M and radius R rolls without slipping down an inclined plane of inclination θ. The acceleration of the center of mass is:', options: ['g sinθ', '(2/3) g sinθ', '(1/2) g sinθ', '(3/4) g sinθ'], answer: 1 },
    { id: 2, text: 'What is the principal product formed when benzene reacts with CH3COCl in the presence of anhydrous AlCl3?', options: ['Toluene', 'Acetophenone', 'Chlorobenzene', 'Benzoic Acid'], answer: 1 },
    { id: 3, text: 'Find the integral of ∫ (x² · e^x) dx:', options: ['e^x (x² - 2x + 2) + C', 'e^x (x² + 2x - 2) + C', 'x² e^x - 2x + C', 'e^x (2x² - x + 1) + C'], answer: 0 },
  ];

  const handleStartExam = (test) => {
    setSelectedTestForStart(test);
    setIsCbtExamActive(true);
    setCurrentQuestionIdx(0);
    showToast(`Started ${test.title} Exam Session`, 'info');
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
            <FileText className="w-7 h-7 text-primary" /> Online Test Gateway & CBT Examinations
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
            AI-powered computer based tests (CBT), chapter speed tests, and instant OMR analytics.
          </p>
        </div>

        <Badge variant="primary" size="lg">
          IIT-JEE 2026 Exam Pattern Active
        </Badge>
      </div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          index={0}
          title="Tests Completed"
          value="24 Tests"
          subtitle="All India Mocks & Chapter DPPS"
          icon={CheckCircle2}
          badgeColor="bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400"
        />
        <StatCard
          index={1}
          title="Average Percentile"
          value="99.42 %ile"
          subtitle="Top 0.5% Nationally"
          trend="+0.6%"
          trendType="up"
          icon={Award}
          badgeColor="bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400"
        />
        <StatCard
          index={2}
          title="Upcoming Grand Mock"
          value="Grand Mock #5"
          subtitle="Sunday, 26 Jul 09:00 AM"
          icon={Timer}
          badgeColor="bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400"
        />
        <StatCard
          index={3}
          title="Accuracy Rate"
          value="94.2%"
          subtitle="Low Negative Marking"
          icon={Sparkles}
          badgeColor="bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400"
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl">
        {['Upcoming', 'AI Mock Tests', 'Chapter Tests', 'Homework Tests', 'Practice Tests'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === tab
                ? 'bg-primary text-white shadow-md shadow-primary/20'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tests Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {testsList.map((test) => (
          <motion.div key={test.id} whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
            <Card topAccent className="h-full flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Badge variant="primary" size="sm">{test.category}</Badge>
                  <span className="text-xs font-mono font-bold text-slate-400">{test.id}</span>
                </div>

                <h3 className="text-lg font-black text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                  {test.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
                  Difficulty: <strong className="text-slate-800 dark:text-slate-200">{test.difficulty}</strong>
                </p>

                <div className="grid grid-cols-3 gap-3 my-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Questions</span>
                    <span className="font-extrabold text-slate-900 dark:text-white">{test.questions} MCQs</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Marks</span>
                    <span className="font-extrabold text-primary">{test.marks} Marks</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Duration</span>
                    <span className="font-extrabold text-slate-900 dark:text-white">{test.duration}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                  <span>Date: <strong className="text-slate-800 dark:text-slate-200">{test.date}</strong></span>
                  <span>{test.time}</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedTestForInstructions(test)}
                >
                  Instructions
                </Button>
                <Button
                  variant="gradient"
                  size="sm"
                  icon={Play}
                  onClick={() => handleStartExam(test)}
                >
                  {test.status === 'In Progress' ? 'Continue Test' : 'Start Test Now'}
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Previous Attempts & Recent Scores Table */}
      <Card topAccent className="space-y-4">
        <CardHeader>
          <CardTitle icon={RotateCcw} subtitle="Review past test scores and OMR evaluation reports">
            Previous Test Attempts & Recent Scores
          </CardTitle>
          <Badge variant="success">100% Evaluated</Badge>
        </CardHeader>

        <div className="space-y-3">
          {recentAttempts.map((att) => (
            <div key={att.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono font-bold text-primary">{att.id}</span>
                  <Badge variant="success" size="sm">{att.status}</Badge>
                </div>
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">{att.title}</h4>
                <p className="text-xs text-slate-400 font-medium mt-0.5">Attempted on: {att.date}</p>
              </div>

              <div className="flex items-center gap-6 text-xs">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Score</span>
                  <span className="font-black text-slate-900 dark:text-white text-sm">{att.score}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Percentile</span>
                  <span className="font-extrabold text-emerald-600 dark:text-emerald-400 text-sm">{att.percentile}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Rank</span>
                  <Badge variant="warning">{att.rank}</Badge>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Test Instructions Modal */}
      {selectedTestForInstructions && (
        <Modal
          isOpen={!!selectedTestForInstructions}
          onClose={() => setSelectedTestForInstructions(null)}
          title={`Test Guidelines — ${selectedTestForInstructions.title}`}
          subtitle={`Duration: ${selectedTestForInstructions.duration} • Marks: ${selectedTestForInstructions.marks}`}
        >
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2">
              <h4 className="font-extrabold text-slate-900 dark:text-white text-sm">Official NTA Test Rules</h4>
              <ul className="list-disc list-inside text-slate-600 dark:text-slate-300 space-y-1.5 font-medium leading-relaxed">
                <li>Correct Answer: <strong>+4 Marks</strong> | Incorrect Answer: <strong>-1 Mark</strong></li>
                <li>Unattempted questions carry zero penalty.</li>
                <li>Ensure stable internet connection during the test window.</li>
                <li>Calculator or external formula tables are strictly prohibited.</li>
              </ul>
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setSelectedTestForInstructions(null)}>Close</Button>
              <Button
                variant="gradient"
                icon={Play}
                onClick={() => {
                  handleStartExam(selectedTestForInstructions);
                  setSelectedTestForInstructions(null);
                }}
              >
                Proceed to Test
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Interactive CBT Examination Viewfinder Modal */}
      {isCbtExamActive && selectedTestForStart && (
        <Modal
          isOpen={isCbtExamActive}
          onClose={() => setIsCbtExamActive(false)}
          title={`NTA CBT Live Test Window — ${selectedTestForStart.title}`}
          subtitle="Time Remaining: 02:45:18 • Secure Exam Environment Active"
        >
          <div className="space-y-6 text-xs">
            {/* Question Header */}
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700">
              <span className="font-extrabold text-slate-900 dark:text-white text-sm">
                Question {currentQuestionIdx + 1} of {sampleQuestions.length}
              </span>
              <Badge variant="primary">Physics Mechanics</Badge>
            </div>

            {/* Question Text */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
              <p className="text-slate-900 dark:text-white font-extrabold text-sm leading-relaxed">
                {sampleQuestions[currentQuestionIdx].text}
              </p>

              <div className="space-y-2 pt-2">
                {sampleQuestions[currentQuestionIdx].options.map((opt, i) => (
                  <label key={i} className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-primary cursor-pointer transition-colors">
                    <input type="radio" name="opt" className="accent-primary w-4 h-4" />
                    <span className="font-bold text-slate-800 dark:text-slate-200">{opt}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Navigation Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
              <Button
                variant="outline"
                disabled={currentQuestionIdx === 0}
                onClick={() => setCurrentQuestionIdx(currentQuestionIdx - 1)}
              >
                Previous Question
              </Button>

              <div className="flex gap-2">
                {currentQuestionIdx < sampleQuestions.length - 1 ? (
                  <Button
                    variant="gradient"
                    onClick={() => setCurrentQuestionIdx(currentQuestionIdx + 1)}
                  >
                    Save & Next Question
                  </Button>
                ) : (
                  <Button
                    variant="gradient"
                    icon={Check}
                    onClick={() => {
                      setIsCbtExamActive(false);
                      showToast('Test Submitted Successfully! Generating AI Performance Analysis...', 'success');
                    }}
                  >
                    Submit Final Test Paper
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
