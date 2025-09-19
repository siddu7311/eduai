import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Upload, X, FileText, File } from "lucide-react";
import { cn } from "@/lib/utils";

interface FileUploadProps {
  onFilesChange?: (files: File[]) => void;
  maxFiles?: number;
  acceptedTypes?: string[];
  className?: string;
}

export default function FileUpload({ 
  onFilesChange, 
  maxFiles = 20, 
  acceptedTypes = ['.pdf', '.txt'], 
  className 
}: FileUploadProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (newFiles: FileList | null) => {
    if (!newFiles) return;
    
    const fileArray = Array.from(newFiles);
    const validFiles = fileArray.filter(file => {
      const extension = '.' + file.name.split('.').pop()?.toLowerCase();
      return acceptedTypes.includes(extension);
    });
    
    const updatedFiles = [...files, ...validFiles].slice(0, maxFiles);
    setFiles(updatedFiles);
    onFilesChange?.(updatedFiles);
    console.log('Files updated:', updatedFiles.map(f => f.name));
  };

  const removeFile = (index: number) => {
    const updatedFiles = files.filter((_, i) => i !== index);
    setFiles(updatedFiles);
    onFilesChange?.(updatedFiles);
    console.log('File removed, remaining:', updatedFiles.map(f => f.name));
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    handleFileChange(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  const getFileIcon = (fileName: string) => {
    const extension = fileName.split('.').pop()?.toLowerCase();
    return extension === 'pdf' ? <FileText className="w-4 h-4" /> : <File className="w-4 h-4" />;
  };

  return (
    <div className={cn("space-y-4", className)}>
      <Card
        className={cn(
          "border-2 border-dashed p-8 text-center cursor-pointer transition-colors hover-elevate",
          isDragOver ? "border-primary bg-primary/5" : "border-border",
          files.length >= maxFiles && "opacity-50 cursor-not-allowed"
        )}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={files.length < maxFiles ? openFileDialog : undefined}
        data-testid="file-upload-area"
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept={acceptedTypes.join(',')}
          onChange={(e) => handleFileChange(e.target.files)}
          className="hidden"
          data-testid="file-input"
        />
        
        <div className="flex flex-col items-center gap-4">
          <Upload className={cn("w-12 h-12", isDragOver ? "text-primary" : "text-muted-foreground")} />
          <div>
            <p className="text-lg font-medium">
              {files.length >= maxFiles 
                ? `Maximum ${maxFiles} files reached`
                : "Drop files here or click to browse"
              }
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Supports {acceptedTypes.join(', ')} files • Max {maxFiles} files
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {files.length} of {maxFiles} files selected
            </p>
          </div>
        </div>
      </Card>

      {files.length > 0 && (
        <div className="space-y-2">
          <h4 className="font-medium text-sm text-foreground">Selected Files ({files.length})</h4>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {files.map((file, index) => (
              <Card key={index} className="p-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    {getFileIcon(file.name)}
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate" data-testid={`file-name-${index}`}>
                        {file.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeFile(index)}
                    className="hover-elevate flex-shrink-0"
                    data-testid={`button-remove-${index}`}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}