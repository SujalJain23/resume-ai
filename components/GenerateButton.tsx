import { TbSparkles } from 'react-icons/tb';
import LoadingSpinner from './LoadingSpinner';

interface GenerateButtonProps {
  onClick: () => void;
  loading: boolean;
  disabled?: boolean;
}

export default function GenerateButton({ onClick, loading, disabled }: GenerateButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={loading || disabled}
      className="w-full btn-gradient py-4 px-6 rounded-xl text-lg font-semibold flex items-center justify-center gap-3"
    >
      {loading ? (
        <>
          <LoadingSpinner size={22} />
          <span>Analyzing & Optimizing...</span>
        </>
      ) : (
        <>
          <TbSparkles size={22} />
          <span>Generate Tailored Resume</span>
        </>
      )}
    </button>
  );
}