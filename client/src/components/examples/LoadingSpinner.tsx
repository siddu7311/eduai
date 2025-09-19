import LoadingSpinner from '../LoadingSpinner'

export default function LoadingSpinnerExample() {
  return (
    <div className="p-8 space-y-8">
      <div className="space-y-4">
        <h3 className="text-lg font-medium">Loading Spinner Sizes</h3>
        <div className="flex items-center gap-8">
          <LoadingSpinner size="sm" />
          <LoadingSpinner size="md" />
          <LoadingSpinner size="lg" />
        </div>
      </div>
      <div className="space-y-4">
        <h3 className="text-lg font-medium">With Text</h3>
        <LoadingSpinner size="md" text="Generating AI content..." />
      </div>
    </div>
  )
}