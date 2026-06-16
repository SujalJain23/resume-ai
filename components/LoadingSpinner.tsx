interface LoadingSpinnerProps {
  size?: number;
  color?: string;
}

export default function LoadingSpinner({ size = 24, color = '#ffffff' }: LoadingSpinnerProps) {
  return (
    <div
      className="inline-block animate-spin rounded-full border-2 border-solid border-current border-r-transparent"
      style={{
        width: size,
        height: size,
        color,
      }}
      role="status"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
}