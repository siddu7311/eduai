import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FileText, Download, Sparkles } from "lucide-react";
import FileUpload from "@/components/FileUpload";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function Notes() {
  const [files, setFiles] = useState<File[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedNotes, setGeneratedNotes] = useState<string | null>(null);

  const handleFilesChange = (newFiles: File[]) => {
    setFiles(newFiles);
    setGeneratedNotes(null); // Reset notes when files change
  };

  const generateNotes = async () => {
    if (files.length === 0) return;
    
    setIsGenerating(true);
    console.log('Generating notes for files:', files.map(f => f.name));
    
    // todo: remove mock functionality - integrate with FastAPI backend
    setTimeout(() => {
      const mockNotes = `# AI-Generated Study Notes

## Key Concepts

### Machine Learning Fundamentals
- **Supervised Learning**: Uses labeled data to train models for prediction
- **Unsupervised Learning**: Finds patterns in unlabeled data
- **Reinforcement Learning**: Learns through interaction and feedback

### Neural Networks
- **Perceptron**: Simplest form of neural network
- **Deep Learning**: Multiple hidden layers for complex pattern recognition
- **Backpropagation**: Algorithm for training neural networks

## Important Definitions

**Algorithm**: A set of rules or instructions for solving a problem

**Feature**: An individual measurable property of observed phenomena

**Model**: A mathematical representation of a real-world process

## Study Tips

1. Practice implementing algorithms from scratch
2. Understand the mathematical foundations
3. Work on real-world projects to gain experience
4. Stay updated with latest research papers

## Summary

These notes cover the fundamental concepts essential for understanding artificial intelligence and machine learning. Focus on hands-on practice and theoretical understanding for best results.`;
      
      setGeneratedNotes(mockNotes);
      setIsGenerating(false);
    }, 3000);
  };

  const downloadNotes = () => {
    if (!generatedNotes) return;
    
    const blob = new Blob([generatedNotes], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ai-generated-notes.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    console.log('Notes downloaded');
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <FileText className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold">AI Notes Generator</h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Upload your study materials and get comprehensive, structured notes powered by AI. 
          Perfect for creating study guides from textbooks, lectures, and research papers.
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
                Upload up to 20 PDF or text files to generate AI-powered study notes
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
                    onClick={generateNotes}
                    disabled={isGenerating}
                    className="hover-elevate"
                    data-testid="button-generate-notes"
                  >
                    {isGenerating ? (
                      <LoadingSpinner size="sm" />
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 mr-2" />
                        Generate Notes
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
                  <LoadingSpinner size="lg" text="AI is analyzing your documents and generating comprehensive notes..." />
                  <p className="text-sm text-muted-foreground mt-4">
                    This may take a few moments depending on the amount of content
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {generatedNotes && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-primary" />
                    Generated Notes
                  </CardTitle>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={downloadNotes}
                    className="hover-elevate"
                    data-testid="button-download-notes"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </Button>
                </div>
                <CardDescription>
                  AI-generated study notes from your uploaded documents
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-muted/30 rounded-lg p-4 max-h-96 overflow-y-auto">
                  <pre className="whitespace-pre-wrap text-sm" data-testid="generated-notes-content">
                    {generatedNotes}
                  </pre>
                </div>
              </CardContent>
            </Card>
          )}

          {!isGenerating && !generatedNotes && files.length === 0 && (
            <Card className="border-dashed">
              <CardContent className="pt-6">
                <div className="text-center py-8 text-muted-foreground">
                  <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Upload files to start generating AI-powered notes</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}