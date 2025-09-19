import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Brain, Sparkles, Check, X, RotateCcw } from "lucide-react";
import FileUpload from "@/components/FileUpload";
import LoadingSpinner from "@/components/LoadingSpinner";

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

interface QuizResult {
  score: number;
  total: number;
  percentage: number;
  answers: { questionId: number; correct: boolean; userAnswer: number; correctAnswer: number }[];
}

export default function Quiz() {
  const [files, setFiles] = useState<File[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[] | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);

  const handleFilesChange = (newFiles: File[]) => {
    setFiles(newFiles);
    resetQuiz();
  };

  const resetQuiz = () => {
    setQuizQuestions(null);
    setCurrentQuestion(0);
    setUserAnswers([]);
    setSelectedAnswer(null);
    setShowResults(false);
    setQuizResult(null);
  };

  const generateQuiz = async () => {
    if (files.length === 0) return;
    
    setIsGenerating(true);
    console.log('Generating quiz for files:', files.map(f => f.name));
    
    // todo: remove mock functionality - integrate with FastAPI backend
    setTimeout(() => {
      const mockQuestions: QuizQuestion[] = [
        {
          id: 1,
          question: "What is the primary goal of supervised learning?",
          options: [
            "To find hidden patterns in unlabeled data",
            "To learn a mapping from input to output using labeled examples",
            "To maximize rewards through trial and error",
            "To reduce the dimensionality of data"
          ],
          correctAnswer: 1
        },
        {
          id: 2,
          question: "Which algorithm is commonly used for classification tasks?",
          options: [
            "K-means clustering",
            "Principal Component Analysis",
            "Random Forest",
            "DBSCAN"
          ],
          correctAnswer: 2
        },
        {
          id: 3,
          question: "What does overfitting mean in machine learning?",
          options: [
            "The model performs well on both training and test data",
            "The model performs poorly on training data",
            "The model performs well on training data but poorly on new data",
            "The model cannot learn from the training data"
          ],
          correctAnswer: 2
        },
        {
          id: 4,
          question: "What is the purpose of cross-validation?",
          options: [
            "To increase the size of the training dataset",
            "To evaluate model performance and prevent overfitting",
            "To reduce the complexity of the model",
            "To speed up the training process"
          ],
          correctAnswer: 1
        },
        {
          id: 5,
          question: "Which activation function is commonly used in hidden layers of neural networks?",
          options: [
            "Linear",
            "Sigmoid",
            "ReLU",
            "Step function"
          ],
          correctAnswer: 2
        }
      ];
      
      setQuizQuestions(mockQuestions);
      setIsGenerating(false);
    }, 2500);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const nextQuestion = () => {
    if (selectedAnswer !== null) {
      const newAnswers = [...userAnswers, selectedAnswer];
      setUserAnswers(newAnswers);
      setSelectedAnswer(null);
      
      if (currentQuestion + 1 < (quizQuestions?.length || 0)) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        // Quiz finished, calculate results
        calculateResults(newAnswers);
      }
    }
  };

  const calculateResults = (answers: number[]) => {
    if (!quizQuestions) return;
    
    const resultAnswers = answers.map((answer, index) => ({
      questionId: quizQuestions[index].id,
      correct: answer === quizQuestions[index].correctAnswer,
      userAnswer: answer,
      correctAnswer: quizQuestions[index].correctAnswer
    }));
    
    const correctCount = resultAnswers.filter(a => a.correct).length;
    const result: QuizResult = {
      score: correctCount,
      total: quizQuestions.length,
      percentage: Math.round((correctCount / quizQuestions.length) * 100),
      answers: resultAnswers
    };
    
    setQuizResult(result);
    setShowResults(true);
    console.log('Quiz completed. Score:', `${correctCount}/${quizQuestions.length}`);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setUserAnswers([]);
    setSelectedAnswer(null);
    setShowResults(false);
    setQuizResult(null);
  };

  const getScoreColor = (percentage: number) => {
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (showResults && quizResult) {
    return (
      <div className="max-w-4xl mx-auto p-6 space-y-8">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <Brain className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold">Quiz Results</h1>
          </div>
        </div>

        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">
              <span className={getScoreColor(quizResult.percentage)}>
                {quizResult.score}/{quizResult.total} ({quizResult.percentage}%)
              </span>
            </CardTitle>
            <CardDescription>
              {quizResult.percentage >= 80 ? 'Excellent work!' : 
               quizResult.percentage >= 60 ? 'Good job!' : 'Keep studying!'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-center gap-4">
              <Button onClick={restartQuiz} className="hover-elevate" data-testid="button-restart-quiz">
                <RotateCcw className="w-4 h-4 mr-2" />
                Take Quiz Again
              </Button>
              <Button variant="outline" onClick={resetQuiz} className="hover-elevate" data-testid="button-new-quiz">
                Generate New Quiz
              </Button>
            </div>
            
            <div className="space-y-3">
              {quizResult.answers.map((answer, index) => (
                <Card key={answer.questionId} className="p-4" data-testid={`result-${index}`}>
                  <div className="flex items-start gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                      answer.correct ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                    }`}>
                      {answer.correct ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium mb-1">
                        Question {index + 1}: {quizQuestions?.[index]?.question}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Your answer: {quizQuestions?.[index]?.options[answer.userAnswer]}
                        {!answer.correct && (
                          <span className="block mt-1 text-green-600">
                            Correct: {quizQuestions?.[index]?.options[answer.correctAnswer]}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <Brain className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold">Interactive Quiz</h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Upload your study materials and take an interactive quiz with multiple choice questions. 
          Perfect for testing your knowledge and exam preparation.
        </p>
      </div>

      {!quizQuestions ? (
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  Upload Documents
                </CardTitle>
                <CardDescription>
                  Upload up to 20 PDF or text files to generate an interactive quiz
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FileUpload 
                  onFilesChange={handleFilesChange}
                  maxFiles={20}
                  acceptedTypes={['.pdf', '.txt']}
                />
              </CardContent>
            </Card>

            {files.length > 0 && (
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{files.length} files ready</p>
                      <p className="text-sm text-muted-foreground">
                        Total size: {(files.reduce((acc, file) => acc + file.size, 0) / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    <Button 
                      onClick={generateQuiz}
                      disabled={isGenerating}
                      className="hover-elevate"
                      data-testid="button-generate-quiz"
                    >
                      {isGenerating ? (
                        <LoadingSpinner size="sm" />
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 mr-2" />
                          Generate Quiz
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Placeholder Section */}
          <div className="space-y-6">
            {isGenerating ? (
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center py-8">
                    <LoadingSpinner size="lg" text="AI is creating your interactive quiz..." />
                    <p className="text-sm text-muted-foreground mt-4">
                      Generating multiple choice questions from your content
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-dashed">
                <CardContent className="pt-6">
                  <div className="text-center py-8 text-muted-foreground">
                    <Brain className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Upload files to start generating your interactive quiz</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      ) : (
        /* Quiz Section */
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Question {currentQuestion + 1} of {quizQuestions.length}</CardTitle>
              <Badge variant="outline">
                {Math.round(((currentQuestion + 1) / quizQuestions.length) * 100)}% Complete
              </Badge>
            </div>
            <Progress value={((currentQuestion + 1) / quizQuestions.length) * 100} className="w-full" />
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-4" data-testid="quiz-question">
                {quizQuestions[currentQuestion]?.question}
              </h3>
              <div className="space-y-3">
                {quizQuestions[currentQuestion]?.options.map((option, index) => (
                  <Card 
                    key={index} 
                    className={`p-4 cursor-pointer hover-elevate transition-colors ${
                      selectedAnswer === index ? 'ring-2 ring-primary bg-primary/5' : ''
                    }`}
                    onClick={() => handleAnswerSelect(index)}
                    data-testid={`option-${index}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        selectedAnswer === index ? 'border-primary bg-primary' : 'border-border'
                      }`}>
                        {selectedAnswer === index && (
                          <div className="w-2 h-2 bg-primary-foreground rounded-full" />
                        )}
                      </div>
                      <span className="text-sm">{option}</span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
            
            <div className="flex justify-end">
              <Button 
                onClick={nextQuestion}
                disabled={selectedAnswer === null}
                className="hover-elevate"
                data-testid="button-next-question"
              >
                {currentQuestion + 1 === quizQuestions.length ? 'Finish Quiz' : 'Next Question'}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}