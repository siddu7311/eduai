import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, Sparkles, Copy, Check } from "lucide-react";
import FileUpload from "@/components/FileUpload";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function Summarize() {
  const [files, setFiles] = useState<File[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedSummary, setGeneratedSummary] = useState<string[] | null>(null);
  const [copied, setCopied] = useState(false);

  const handleFilesChange = (newFiles: File[]) => {
    setFiles(newFiles);
    setGeneratedSummary(null);
  };

  const generateSummary = async () => {
    if (files.length === 0) return;
    
    setIsGenerating(true);
    console.log('Generating summary for files:', files.map(f => f.name));
    
    // todo: remove mock functionality - integrate with FastAPI backend
    setTimeout(() => {
      const mockSummary = [
        "Machine learning is a subset of artificial intelligence that enables computers to learn and improve from experience without being explicitly programmed",
        "Supervised learning uses labeled training data to learn a mapping function from input variables to output variables for prediction tasks",
        "Unsupervised learning finds hidden patterns and structures in data without using labeled examples or target variables",
        "Reinforcement learning involves an agent learning to make decisions by taking actions in an environment to maximize cumulative reward",
        "Neural networks are computational models inspired by biological neural networks, consisting of interconnected nodes that process information",
        "Deep learning uses neural networks with multiple hidden layers to automatically learn complex patterns and representations from data",
        "Feature engineering involves selecting, transforming, and creating relevant input variables to improve model performance",
        "Cross-validation is a technique used to assess model performance by splitting data into training and testing sets multiple times",
        "Overfitting occurs when a model performs well on training data but poorly on new, unseen data due to excessive complexity",
        "Common algorithms include linear regression, decision trees, random forests, support vector machines, and k-means clustering"
      ];
      
      setGeneratedSummary(mockSummary);
      setIsGenerating(false);
    }, 2500);
  };

  const copySummary = async () => {
    if (!generatedSummary) return;
    
    const summaryText = generatedSummary.map((point, index) => `${index + 1}. ${point}`).join('\n\n');
    await navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    console.log('Summary copied to clipboard');
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <MessageSquare className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold">Smart Summarizer</h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Upload your documents and get concise bullet-point summaries. 
          Perfect for quickly understanding key concepts and main ideas.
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
                Upload up to 20 PDF or text files to generate bullet-point summaries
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
                    onClick={generateSummary}
                    disabled={isGenerating}
                    className="hover-elevate"
                    data-testid="button-generate-summary"
                  >
                    {isGenerating ? (
                      <LoadingSpinner size="sm" />
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 mr-2" />
                        Generate Summary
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
                  <LoadingSpinner size="lg" text="AI is analyzing your documents and creating bullet-point summaries..." />
                  <p className="text-sm text-muted-foreground mt-4">
                    Extracting key concepts and main ideas
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {generatedSummary && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-primary" />
                    Key Points Summary
                  </CardTitle>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={copySummary}
                    className="hover-elevate"
                    data-testid="button-copy-summary"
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
                  AI-generated bullet-point summary from your uploaded documents
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {generatedSummary.map((point, index) => (
                    <div key={index} className="flex gap-3" data-testid={`summary-point-${index}`}>
                      <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-medium text-primary">{index + 1}</span>
                      </div>
                      <p className="text-sm leading-relaxed">{point}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {!isGenerating && !generatedSummary && files.length === 0 && (
            <Card className="border-dashed">
              <CardContent className="pt-6">
                <div className="text-center py-8 text-muted-foreground">
                  <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Upload files to start generating bullet-point summaries</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}