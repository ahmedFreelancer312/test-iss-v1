import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, RefreshCcw } from "lucide-react";

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const quizData: Question[] = [
  {
    question: "When was the International Space Station first launched?",
    options: ["1996", "1998", "2000", "2002"],
    correctAnswer: 1,
    explanation: "The first ISS module, Zarya, was launched on November 20, 1998.",
  },
  {
    question: "How fast does the ISS orbit Earth?",
    options: ["17,500 mph", "25,000 mph", "10,000 mph", "30,000 mph"],
    correctAnswer: 0,
    explanation: "The ISS travels at approximately 17,500 mph (28,000 km/h), completing one orbit every 90 minutes.",
  },
  {
    question: "How many times does the ISS orbit Earth each day?",
    options: ["8 times", "12 times", "16 times", "20 times"],
    correctAnswer: 2,
    explanation: "The ISS completes approximately 16 orbits of Earth every 24 hours.",
  },
  {
    question: "What is the size of the ISS?",
    options: [
      "As big as a house",
      "As big as a football field",
      "As big as a basketball court",
      "As big as a tennis court",
    ],
    correctAnswer: 1,
    explanation: "The ISS is about the size of an American football field, including the end zones.",
  },
];

export const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const handleAnswerSelect = (answerIndex: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(answerIndex);
    if (answerIndex === quizData[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
    setShowResult(true);
  };

  const handleNext = () => {
    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setQuizCompleted(false);
  };

  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            ISS KNOWLEDGE QUIZ
          </h2>
          <p className="text-muted-foreground">
            Test your knowledge about the International Space Station
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            {!quizCompleted ? (
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
              >
                <Card className="bg-card/80 backdrop-blur border-primary/30 shadow-card-space">
                  <div className="p-6 md:p-8">
                    {/* Progress */}
                    <div className="mb-6">
                      <div className="flex justify-between text-sm text-muted-foreground mb-2">
                        <span>Question {currentQuestion + 1} of {quizData.length}</span>
                        <span>Score: {score}/{quizData.length}</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <motion.div
                          className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${((currentQuestion + 1) / quizData.length) * 100}%` }}
                          transition={{ duration: 0.5 }}
                        />
                      </div>
                    </div>

                    {/* Question */}
                    <h3 className="text-xl md:text-2xl font-bold mb-6 text-foreground">
                      {quizData[currentQuestion].question}
                    </h3>

                    {/* Options */}
                    <div className="space-y-3 mb-6">
                      {quizData[currentQuestion].options.map((option, index) => {
                        const isSelected = selectedAnswer === index;
                        const isCorrect = index === quizData[currentQuestion].correctAnswer;
                        const showCorrect = showResult && isCorrect;
                        const showIncorrect = showResult && isSelected && !isCorrect;

                        return (
                          <motion.button
                            key={index}
                            whileHover={{ scale: selectedAnswer === null ? 1.02 : 1 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleAnswerSelect(index)}
                            disabled={selectedAnswer !== null}
                            className={`w-full p-4 rounded-lg border-2 text-left transition-all duration-300 ${
                              showCorrect
                                ? "border-green-500 bg-green-500/10"
                                : showIncorrect
                                ? "border-red-500 bg-red-500/10"
                                : isSelected
                                ? "border-primary bg-primary/10"
                                : "border-border hover:border-primary/50 bg-card/50"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-foreground">{option}</span>
                              {showCorrect && <CheckCircle2 className="w-6 h-6 text-green-500" />}
                              {showIncorrect && <XCircle className="w-6 h-6 text-red-500" />}
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>

                    {/* Explanation */}
                    <AnimatePresence>
                      {showResult && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mb-6 p-4 bg-primary/10 border border-primary/30 rounded-lg"
                        >
                          <p className="text-sm text-muted-foreground">
                            {quizData[currentQuestion].explanation}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Next Button */}
                    {showResult && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <Button
                          onClick={handleNext}
                          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
                        >
                          {currentQuestion < quizData.length - 1 ? "Next Question" : "View Results"}
                        </Button>
                      </motion.div>
                    )}
                  </div>
                </Card>
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <Card className="bg-card/80 backdrop-blur border-primary/30 shadow-glow">
                  <div className="p-6 md:p-8 text-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", duration: 0.5 }}
                      className="mb-6"
                    >
                      <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-glow">
                        <span className="text-5xl font-bold text-white">
                          {score}/{quizData.length}
                        </span>
                      </div>
                    </motion.div>

                    <h3 className="text-3xl font-bold mb-4 text-foreground">
                      {score === quizData.length
                        ? "Perfect Score! 🚀"
                        : score >= quizData.length / 2
                        ? "Great Job! 🌟"
                        : "Keep Learning! 📚"}
                    </h3>

                    <p className="text-muted-foreground mb-8">
                      You got {score} out of {quizData.length} questions correct.
                    </p>

                    <Button
                      onClick={handleRestart}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
                    >
                      <RefreshCcw className="w-4 h-4 mr-2" />
                      Restart Quiz
                    </Button>
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
