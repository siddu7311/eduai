import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { HelpCircle, Sparkles, Copy, Check } from "lucide-react";
import FileUpload from "@/components/FileUpload";
import LoadingSpinner from "@/components/LoadingSpinner";

interface Question {
  id: number;
  question: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export default function Questions() {
  const [files, setFiles] = useState<File[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedQuestions, setGeneratedQuestions] = useState<Question[] | null>(null);
  const [copied, setCopied] = useState(false);

  const handleFilesChange = (newFiles: File[]) => {
    setFiles(newFiles);
    setGeneratedQuestions(null);
  };

  const generateQuestions = async () => {
    if (files.length === 0) return;
    
    setIsGenerating(true);
    console.log('Generating questions for files:', files.map(f => f.name));
    
    // todo: remove mock functionality - integrate with FastAPI backend
    setTimeout(() => {
      const mockQuestions: Question[] = [
        {
          id: 1,
          question: "Explain the fundamental differences between supervised and unsupervised learning algorithms, providing examples of each.",
          difficulty: 'Medium'
        },
        {
          id: 2,
          question: "What is the bias-variance tradeoff in machine learning and how does it impact model performance?",
          difficulty: 'Hard'
        },
        {
          id: 3,
          question: "Define overfitting and underfitting. What techniques can be used to prevent each of these problems?",
          difficulty: 'Medium'
        },
        {
          id: 4,
          question: "Describe the backpropagation algorithm and its role in training neural networks.",
          difficulty: 'Hard'
        },
        {
          id: 5,
          question: "What is cross-validation and why is it important in machine learning model evaluation?",
          difficulty: 'Easy'
        },
        {
          id: 6,
          question: "Compare and contrast decision trees and random forests. When would you use each?",
          difficulty: 'Medium'
        },
        {
          id: 7,
          question: "Explain the concept of feature engineering and its importance in machine learning workflows.",
          difficulty: 'Easy'
        },
        {
          id: 8,
          question: "What are the key differences between classification and regression problems? Provide examples.",
          difficulty: 'Easy'
        },
        {
          id: 9,
          question: "Describe the working principle of Support Vector Machines (SVM) and their kernel trick.",
          difficulty: 'Hard'
        },
        {
          id: 10,
          question: "What is gradient descent and how does it optimize machine learning models?",
          difficulty: 'Medium'
        },
        {
          id: 11,
          question: "Explain the concept of regularization in machine learning and its different types.",
          difficulty: 'Medium'
        },
        {
          id: 12,
          question: "What is ensemble learning and how do bagging and boosting differ?",
          difficulty: 'Hard'
        },
        {
          id: 13,
          question: "Describe the process of feature selection and its impact on model performance.",
          difficulty: 'Medium'
        },
        {
          id: 14,
          question: "What are activation functions in neural networks and why are they necessary?",
          difficulty: 'Easy'
        },
        {
          id: 15,
          question: "Explain the concept of transfer learning and its applications in deep learning.",
          difficulty: 'Hard'
        }
      ];
      
      setGeneratedQuestions(mockQuestions);
      setIsGenerating(false);
    }, 3000);
  };

  const copyQuestions = async () => {
    if (!generatedQuestions) return;
    
    const questionsText = generatedQuestions
      .map((q, index) => `${index + 1}. ${q.question} (${q.difficulty})`)
      .join('\n\n');
    
    await navigator.clipboard.writeText(questionsText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    console.log('Questions copied to clipboard');
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-600 bg-green-50';
      case 'Medium': return 'text-yellow-600 bg-yellow-50';
      case 'Hard': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <HelpCircle className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold">Exam Questions Generator</h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Upload your study materials and get 15 important exam-style questions. 
          Perfect for test preparation and understanding key concepts.
        </p>
      </div>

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
                Upload up to 20 PDF or text files to generate exam-style questions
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
                    onClick={generateQuestions}
                    disabled={isGenerating}
                    className="hover-elevate"
                    data-testid="button-generate-questions"
                  >
                    {isGenerating ? (
                      <LoadingSpinner size="sm" />
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 mr-2" />
                        Generate Questions
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          {isGenerating && (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-8">
                  <LoadingSpinner size="lg" text="AI is analyzing your documents and creating exam questions..." />
                  <p className="text-sm text-muted-foreground mt-4">
                    Generating 15 important questions based on your content
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {generatedQuestions && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-primary" />
                    Exam Questions ({generatedQuestions.length})
                  </CardTitle>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={copyQuestions}
                    className="hover-elevate"
                    data-testid="button-copy-questions"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 mr-2" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 mr-2" />
                        Copy
                      </>
                    )}
                  </Button>
                </div>
                <CardDescription>
                  AI-generated exam-style questions from your uploaded documents
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {generatedQuestions.map((question, index) => (
                    <Card key={question.id} className="p-4" data-testid={`question-${index}`}>
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-medium text-primary">{index + 1}</span>
                        </div>
                        <div className="flex-1 space-y-2">
                          <p className="text-sm leading-relaxed">{question.question}</p>
                          <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(question.difficulty)}`}>
                            {question.difficulty}
                          </span>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {!isGenerating && !generatedQuestions && files.length === 0 && (
            <Card className="border-dashed">
              <CardContent className="pt-6">
                <div className="text-center py-8 text-muted-foreground">
                  <HelpCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Upload files to start generating exam questions</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}