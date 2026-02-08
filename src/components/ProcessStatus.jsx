import { useNavigate } from "react-router-dom";

export default function ProgressStatus() {
  const navigate = useNavigate();
  const data = [
    {
      title: 'Strategy And Planning',
      percentage: 97.78,
      children: [
        { title: 'Digital Transformation', statuses: ['Completed', 'Completed', 'Completed'] },
        { title: 'Digital Governance', statuses: ['Completed', 'Completed', 'In Progress'] },
        { title: 'Enterprise Architecture', statuses: ['Completed', 'Completed', 'Completed', 'Completed'] },
      ],
      link:'/detail'
    },
    {
      title: 'Organization And Culture',
      percentage: 70.83,
      children: [
        { title: 'Digital Culture And Environment', statuses: ['Completed', 'In Progress', 'In Progress'] },
        { title: 'Leadership Development', statuses: ['Completed', 'Completed', 'Completed', 'Completed'] },
        { title: 'Skills & Capacity Building', statuses: ['In Progress', 'In Progress', 'In Progress'] },
      ],
    },
    {
      title: 'Operations And Execution',
      percentage: 80.0,
      children: [
        { title: 'Business Processes', statuses: ['Completed', 'In Progress', 'In Progress', 'Completed'] },
      ],
    },
    {
      title: 'Business Continuity Group',
      percentage: 90.59,
      children: [
        { title: 'Risk Management', statuses: ['Completed', 'Completed', 'Completed', 'Completed', 'Completed'] },
        { title: 'Business Continuity', statuses: ['Completed', 'Completed', 'Completed', 'Completed', 'Completed', 'Completed'] },
      ],
    },
    {
      title: 'Information Technology',
      percentage: 75.0,
      children: [
        { title: 'Support Systems', statuses: ['Completed', 'Completed', 'Completed'] },
        { title: 'IT Infrastructure', statuses: ['Completed', 'Completed', 'Completed', 'Completed', 'Completed', 'Completed'] },
        { title: 'Cloud Infrastructure', statuses: ['Completed', 'Completed', 'In Progress'] },
      ],
    },
    {
      title: 'Comprehensive Governance',
      percentage: 64.44,
      children: [
        { title: 'Governance Platforms', statuses: ['Completed', 'Completed'] },
        { title: 'Service Quality', statuses: ['Completed', 'Completed', 'Completed'] },
        { title: 'Digital Channels', statuses: ['Completed', 'Completed', 'Completed', 'Completed'] },
      ],
    },
    {
      title: 'Channels And Services',
      percentage: 100,
      children: [
        { title: 'Service Quality', statuses: ['Completed', 'Completed', 'Completed'] },
        { title: 'Digital Channels', statuses: ['Completed', 'Completed', 'Completed', 'Completed'] },
      ],
    },
    {
      title: 'Beneficiary Centralization',
      percentage: 60.0,
      children: [
        { title: 'User Engagement', statuses: ['Completed', 'In Progress', 'In Progress', 'In Progress'] },
        { title: 'User Relationship', statuses: ['Completed', 'In Progress', 'In Progress'] },
        { title: 'User Experience', statuses: ['Completed', 'In Progress', 'Completed', 'Completed', 'Completed'] },
      ],
    },
    {
      title: 'Government Data Lead',
      percentage: 87.5,
      children: [
        { title: 'Data Governance', statuses: ['Completed', 'In Progress', 'In Progress'] },
        { title: 'Data Usage & Availability', statuses: ['Completed', 'In Progress', 'In Progress'] },
        { title: 'Open Data', statuses: ['Completed', 'Completed', 'Completed'] },
      ],
    },
    {
      title: 'Research And Innovation',
      percentage: 17.65,
      children: [
        { title: 'Innovation', statuses: ['Delayed', 'Delayed'] },
        { title: 'Creative Solutions', statuses: ['In Progress', 'Delayed'] },
      ],
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return '#10b981';
      case 'In Progress':
        return '#f59e0b';
      case 'Delayed':
        return '#ef4444';
      default:
        return '#d1d5db';
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 2xl:grid-cols-10 gap-4 items-stretch">
      {data.map((domain, index) => (
        <div
          key={index}
          style={{ cursor: domain?.link ? 'pointer' : 'default' }}
          className="bg-white rounded-xl flex flex-col h-full relative"
          onClick={domain?.link ? () => navigate(domain?.link) : () => {}}
          title={domain?.link ? 'See Details' : ''}
        >
          <div className="bg-[#1f3b64] text-white rounded-lg p-4 mb-3">
            <h3 className="font-bold text-center text-sm mb-2">{domain.title}</h3>
            <div className="flex justify-center ">
              <span className="text-lg bg-[#344968] p-1 px-4 rounded-full font-bold">{domain.percentage}%</span>
            </div>
          </div>
          <div className="space-y-3 flex-1 flex flex-col">
            <div className="flex flex-col gap-4 h-full">
              {domain.children && domain.children.length > 0 && domain.children.map((child, i) => {
                if (!child.statuses || child.statuses.length === 0) return null;
                const isSingleChild = domain.children.length === 1;
                return (
                  <div
                    key={i}
                    className={`border border-gray-200 rounded-lg p-3 bg-gray-50 flex flex-col justify-center ${isSingleChild ? 'flex-1 h-full' : 'flex-1'}`}
                  >
                    <p className="text-xs text-center text-[#1D3557] mb-2">{child.title}</p>
                    <div className={`grid gap-2 mt-5 items-center justify-center ${child.statuses.length > 3 ? 'grid-cols-2' : 'grid-flow-col'}`}>
                      {child.statuses.map((status, idx) => (
                        <div
                          key={idx}
                          className="w-10 h-10 rounded-full flex items-center justify-center text-white text-md font-semibold"
                          style={{ backgroundColor: getStatusColor(status), margin: '0 auto' }}
                        >
                          {idx + 1}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex-1" />
          </div>
        </div>
      ))}
    </div>
  );
}
