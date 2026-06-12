import { useState } from 'react';
import { Check, X, Award, HelpCircle, ArrowRight, RotateCcw, Quote } from 'lucide-react';
import { QuizQuestion } from '../types';

const INITIAL_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "A block of mass 'm' is placed on a smooth inclined plane of angle 'θ'. What is the acceleration of the block down the incline when released?",
    options: [
      "g cos θ",
      "g sin θ",
      "g tan θ",
      "g (sin θ - μ cos θ)"
    ],
    correctIndex: 1,
    explanation: "Since the plane is smooth (frictionless, μ = 0), the only force active along the inclined direction is the component of gravity mass component, which is F = m·g·sin θ. Using Newton's second law, acceleration a = F/m = g sin θ.",
    topic: "Mechanics"
  },
  {
    id: 2,
    question: "How does the focal length of a convex lens change if it is immersed in water ( refractive index = 1.33 ) instead of air?",
    options: [
      "Focal length decreases",
      "Focal length increases",
      "Focal length remains exactly the same",
      "The lens behaves as a concave lens"
    ],
    correctIndex: 1,
    explanation: "According to the Lens Maker's Formula: 1/f = ( (n_lens / n_surroundings) - 1 ) * (1/R₁ - 1/R₂). Since the refractive index of water is greater than air, (n_lens / n_surroundings - 1) decreases, which means 1/f decreases, meaning the focal length 'f' increases.",
    topic: "Optics"
  },
  {
    id: 3,
    question: "A parallel plate capacitor is charged and then disconnected from the battery. If the distance between plates is doubled, how does the stored potential energy change?",
    options: [
      "No change happens",
      "Stored energy is halved",
      "Stored energy doubles",
      "Stored energy quadruples"
    ],
    correctIndex: 2,
    explanation: "Since the capacitor is disconnected from the battery, the charge 'Q' remains constant. The capacitance C = ε₀A/d. Doubling 'd' halves the capacitance (C' = C/2). The potential energy stored is U = Q² / (2C). Since C is halved, the energy U doubles (U' = 2U).",
    topic: "Electromagnetism"
  },
  {
    id: 4,
    question: "According to Bohr's model of the hydrogen atom, what is the relation between the orbit radius 'r' and the principal quantum number 'n'?",
    options: [
      "r is directly proportional to n",
      "r is directly proportional to n²",
      "r is inversely proportional to n",
      "r is inversely proportional to n²"
    ],
    correctIndex: 1,
    explanation: "In Bohr's theory, the radius of the nth orbit is expressed as: r_n = (n²h²ε₀) / (πm e²). Therefore, the orbital radius is directly proportional to the square of the quantum number (r ∝ n²).",
    topic: "Modern Physics"
  },
  {
    id: 5,
    question: "What is the escape velocity from the surface of Earth if a satellite of mass 'M' is launched?",
    options: [
      "√(GM / R)",
      "√(2GM / R)",
      "√(3GM / R)",
      "GM / R²"
    ],
    correctIndex: 1,
    explanation: "To escape gravitational pull, the kinetic energy of launch must equal the gravitational potential binding energy. ½ m v² = G M m / R, which simplifies to v_escape = √(2GM / R). It is crucial to note escape velocity is independent of the mass 'm' of the projectile satellite.",
    topic: "Mechanics"
  }
];

export default function PracticeQuiz() {
  const [selectedTopic, setSelectedTopic] = useState<string>('All');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [questionsAnswered, setQuestionsAnswered] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  // Filter questions based on selected topic
  const filteredQuestions = selectedTopic === 'All' 
    ? INITIAL_QUESTIONS 
    : INITIAL_QUESTIONS.filter(q => q.topic === selectedTopic);

  const currentQuestion = filteredQuestions[currentQuestionIndex];

  const handleOptionClick = (optionIndex: number) => {
    if (isAnswered) return;
    setSelectedOption(optionIndex);
    setIsAnswered(true);
    setQuestionsAnswered(prev => prev + 1);

    if (optionIndex === currentQuestion.correctIndex) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex + 1 < filteredQuestions.length) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleReset = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuestionsAnswered(0);
    setQuizFinished(false);
  };

  const handleTopicChange = (topic: string) => {
    setSelectedTopic(topic);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuestionsAnswered(0);
    setQuizFinished(false);
  };

  const topics = ['All', 'Mechanics', 'Optics', 'Electromagnetism', 'Modern Physics'];

  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl border border-slate-100">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 border-b border-slate-100 pb-5 gap-4">
        <div>
          <span className="text-blue-600 font-bold tracking-wider text-xs uppercase px-2.5 py-1 bg-blue-50 rounded-full border border-blue-100 inline-block">
            Self Assessment
          </span>
          <h3 className="text-2xl font-bold font-display text-slate-900 mt-2">
            Practice Physics Quiz
          </h3>
        </div>

        {/* Topic Filters */}
        <div className="flex flex-wrap gap-1.5 bg-slate-50 p-1 rounded-xl border border-slate-100">
          {topics.map(topic => (
            <button
              key={topic}
              onClick={() => handleTopicChange(topic)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                selectedTopic === topic
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      {filteredQuestions.length === 0 ? (
        <div className="text-center py-12">
          <HelpCircle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500 font-medium">No questions diagnostic in this topic right now.</p>
        </div>
      ) : quizFinished ? (
        <div className="text-center py-8">
          <div className="w-20 h-20 bg-amber-50 rounded-full border border-amber-100 flex items-center justify-center mx-auto mb-6">
            <Award className="w-10 h-10 text-amber-500" />
          </div>
          <h4 className="text-2xl font-bold text-slate-800 font-display">Evaluation Completed!</h4>
          <p className="text-slate-500 mt-2 max-w-sm mx-auto">
            You scored <span className="font-bold text-blue-600">{score}</span> out of <span className="font-bold text-slate-800">{filteredQuestions.length}</span> question{filteredQuestions.length > 1 ? 's' : ''} in <span className="italic font-medium">{selectedTopic} Physics</span>.
          </p>

          <div className="mt-4 max-w-md mx-auto p-4 bg-slate-50 rounded-xl border border-slate-100 text-sm text-slate-600 text-left relative">
            <Quote className="absolute -top-3 -left-1 text-slate-200 w-10 h-10 -z-0" />
            <p className="relative z-10 italic">
              {score === filteredQuestions.length 
                ? "Phenomenal clarity of concepts! You are fully equipped for JEE/NEET standard level questions. Keep up the high standard!"
                : score >= filteredQuestions.length / 2
                  ? "Good grasp on fundamentals. Correct those thin minor algebraic mistakes and revise formula conditions to secure top ranks!"
                  : "Needs conceptual review. Physics is highly intuitive once you focus on 'Why' rather than 'What'. Drop by the Gohana center for a doubt session!"}
            </p>
            <p className="text-right text-xs font-bold text-slate-700 mt-2">— Shruti Lathwal</p>
          </div>

          <button
            onClick={handleReset}
            className="mt-8 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-6 rounded-xl transition-all shadow-md shadow-blue-600/15"
          >
            <RotateCcw className="w-4 h-4" />
            Restart Assessment
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Progress Header */}
          <div className="flex justify-between items-center text-xs text-slate-500 font-medium">
            <span>Question {currentQuestionIndex + 1} of {filteredQuestions.length}</span>
            <span className="bg-slate-100 px-2 py-1 rounded text-slate-700 font-bold uppercase tracking-wider font-mono text-[10px]">
              {currentQuestion.topic}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-blue-600 transition-all duration-300"
              style={{ width: `${((currentQuestionIndex + 1) / filteredQuestions.length) * 100}%` }}
            ></div>
          </div>

          {/* Question Text */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100/80">
            <p className="text-lg font-bold text-slate-800 leading-normal">
              {currentQuestion.question}
            </p>
          </div>

          {/* Options List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {currentQuestion.options.map((option, idx) => {
              let btnClass = "border-slate-200 hover:border-blue-400 hover:bg-blue-50/20 text-slate-750";
              let iconElement = null;

              if (isAnswered) {
                if (idx === currentQuestion.correctIndex) {
                  // Correct answer
                  btnClass = "border-emerald-500 bg-emerald-50/50 text-emerald-900 font-semibold";
                  iconElement = <Check className="w-4.5 h-4.5 text-emerald-600 shrink-0" />;
                } else if (idx === selectedOption) {
                  // Wrong answer selected
                  btnClass = "border-rose-300 bg-rose-50/50 text-rose-900";
                  iconElement = <X className="w-4.5 h-4.5 text-rose-600 shrink-0" />;
                } else {
                  // Undisclosed regular option
                  btnClass = "border-slate-100 bg-slate-50/20 text-slate-400 cursor-not-allowed";
                }
              }

              return (
                <button
                  key={idx}
                  disabled={isAnswered}
                  onClick={() => handleOptionClick(idx)}
                  className={`border-2 p-4 rounded-xl text-left transition-all text-sm flex items-center justify-between gap-3 ${btnClass}`}
                >
                  <span className="flex gap-2">
                    <span className="font-mono text-slate-450 font-semibold">{String.fromCharCode(65 + idx)}.</span>
                    <span>{option}</span>
                  </span>
                  {iconElement}
                </button>
              );
            })}
          </div>

          {/* Explanation Modal card */}
          {isAnswered && (
            <div className="p-4 bg-blue-50/40 rounded-xl border border-blue-100/50 text-sm mt-6 text-slate-700 leading-relaxed transition-all">
              <div className="flex items-center gap-2 mb-2 text-blue-800 font-bold">
                <HelpCircle className="w-4 h-4" />
                <span>Pedagogical Analysis & Explanation:</span>
              </div>
              <p>{currentQuestion.explanation}</p>
            </div>
          )}

          {/* Next Button Action */}
          {isAnswered && (
            <div className="flex justify-end pt-4 border-t border-slate-100">
              <button
                onClick={handleNext}
                className="bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2.5 px-6 rounded-xl transition-all flex items-center gap-2"
              >
                <span>
                  {currentQuestionIndex + 1 === filteredQuestions.length ? 'Finish Evaluation' : 'Next Question'}
                </span>
                <ArrowRight className="w-4.5 h-4.5" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
