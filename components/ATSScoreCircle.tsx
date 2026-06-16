import { getScoreColor } from '@/lib/utils';

interface ATSScoreCircleProps {
  score: number;
  size?: number;
  label?: string;
}

export default function ATSScoreCircle({ score, size = 140, label }: ATSScoreCircleProps) {
  const color = getScoreColor(score);
  const deg = (score / 100) * 360;

  return (
    <div className="flex flex-col items-center">
      <div
        className="score-circle"
        style={{
          width: size,
          height: size,
          ['--score-color' as any]: color,
          ['--score-deg' as any]: `${deg}deg`,
        }}
      >
        <span
          className="relative z-10 text-3xl font-bold"
          style={{ color }}
        >
          {score}
        </span>
      </div>
      {label && (
        <p className="mt-3 text-sm font-medium text-gray-400">{label}</p>
      )}
    </div>
  );
}