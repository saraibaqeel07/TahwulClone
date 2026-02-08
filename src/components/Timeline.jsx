import { Colors } from "../assets/Colors";


export default function Timeline() {
  const phases = [
    { date: 'Mar 17', label: 'Kickoff Workshop', status: 'done' },
    { date: 'March 18', label: 'Data Collection', status: 'done' },
    { date: 'May 8', label: 'Initial Phase', status: 'upcoming' },
    { date: 'May 9 – July 12', label: 'Verification', status: 'upcoming' },
    { date: 'July 13', label: 'Completion Reviews', status: 'upcoming' },
    { date: 'August 21', label: 'Cycle Conclusion', status: 'upcoming' },
  ];

  const currentIndex = 2;
  const progressPercent = (currentIndex / (phases.length - 1)) * 100;

  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200">
      {/* Progress Bar + Dots */}
      <div className="relative px-4">
        {/* Bar background */}
        <div className="h-[14px] bg-[#E5EAF0] rounded-full overflow-hidden">
          {/* Filled progress */}
          <div
            className="h-full bg-[#1EA54E] rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Dots INSIDE bar */}
        <div className="absolute inset-0 grid grid-cols-6 items-center">
          {phases.map((phase, i) => (
            <div key={i} className="flex justify-center">
              <div
                className={`w-[12px] h-[12px] rounded-full ${
                  phase.status === 'done' || phase.status === 'current'
                    ? 'bg-white'
                    : 'bg-[#E84C3D]'
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Dates & Labels */}
      <div className="mt-6 grid grid-cols-6 text-center">
        {phases.map((phase, i) => (
          <div key={i}>
            <p className="text-[11px]" style={{ color: Colors.secondary }}>
              {phase.date}
            </p>
            <p className="text-[12px] font-medium mt-1" style={{ color: Colors.primary }}>
              {phase.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
