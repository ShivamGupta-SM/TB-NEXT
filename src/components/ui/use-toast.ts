// Simple toast hook for now - will be replaced with proper implementation
export const toast = ({ title, description, variant }: { title: string; description?: string; variant?: 'default' | 'destructive' }) => {
  console.log(`[TOAST ${variant || 'default'}]`, title, description)
  if (typeof window !== 'undefined') {
    alert(`${title}\n${description || ''}`)
  }
}
