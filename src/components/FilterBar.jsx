'use client';

export default function FilterBar() {
  const filters = [
    'Not Started',
    'In Progress',
    'Completed',
    'Partially Uploaded',
    'Fully Uploaded',
    'Delayed'
  ];

  const getFilterColor = (filter) => {
    switch (filter) {
      case 'Not Started':
        return 'bg-[#8597A8]';
      case 'In Progress':
        return 'bg-[#F59F0A]';
      case 'Completed':
        return 'bg-[#1EA54E]';
      case 'Partially Uploaded':
        return 'bg-[#004479]';
      case 'Fully Uploaded':
        return 'bg-[#0078D7]';
      case 'Delayed':
        return 'bg-[#F50A0A]';
      default:
        return 'bg-gray-600';
    }
  };

  return (
    <div className="flex gap-4 flex-wrap items-center">
      {filters.map((filter) => (
        <div key={filter} className="flex items-center gap-2 text-sm">
          <span className={`w-3 h-3 rounded-full ${getFilterColor(filter)}`}></span>
          <span className="text-[#1D3557]">{filter}</span>
        </div>
      ))}
    </div>
  );
}
