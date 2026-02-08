import { Colors } from '../assets/Colors';
import { Images } from '../assets/images'


export default function MetricsCards() {
  const metrics = [
    { label: 'Total Progress', value: '78.6%', trend: 'up', icon: Images.progress, color: 'text-green-500' },
    { label: 'Total Errors', value: '95', trend: 'down', icon: Images.folder, color: 'text-red-500' },
    { label: 'Deliverables', value: '52', trend: 'up', icon: Images.folderCompleted, color: 'text-blue-500' },
    { label: 'Resource Utilization', value: '386', trend: 'up', icon: Images.evidence, color: 'text-purple-500' },
    { label: 'Timeline Efficiency', value: '302', trend: 'down', icon: Images.evidenceCompleted, color: 'text-orange-500' },
    { label: 'Completion Time', value: '258', trend: 'up', icon: Images.upload, color: 'text-pink-500' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 xl:grid-cols-6 gap-4">
      {metrics.map((metric, index) => {
        const Icon = metric.icon;
        return (
          <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className="text-2xl font-bold" style={{ color: Colors.primary }}>
                {metric.value}
              </div>
              <img
                src={Icon}
                alt="metric icon"
                className="w-6 h-6"
                style={{ objectFit: "contain" }}
              />
            </div>
            <span className="text-xs" style={{ color: Colors.secondary }}>
              {metric.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
