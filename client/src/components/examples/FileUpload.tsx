import FileUpload from '../FileUpload'

export default function FileUploadExample() {
  const handleFilesChange = (files: File[]) => {
    console.log('Files changed:', files.map(f => f.name));
  };

  return (
    <div className="p-8 max-w-2xl">
      <h3 className="text-lg font-medium mb-4">File Upload Component</h3>
      <FileUpload 
        onFilesChange={handleFilesChange}
        maxFiles={20}
        acceptedTypes={['.pdf', '.txt']}
      />
    </div>
  )
}