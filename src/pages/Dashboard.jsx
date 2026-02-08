import Timeline from '../components/Timeline'
import MetricsCards from '../components/MetricsCards'

import FilterBar from '../components/FilterBar'
import { Images } from '../assets/images'

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Colors } from '../assets/Colors'
import ProgressStatus from '../components/ProcessStatus';

export default function Dashboard() {
  const performanceData = [
    { month: 'Jan', value: 90 },
    { month: 'Feb', value: 78 },
    { month: 'Mar', value: 82 },
    { month: 'Apr', value: 45 },
    { month: 'May', value: 88 },
    { month: 'Jun', value: 80 },
    { month: 'Jul', value: 55 },
    { month: 'Aug', value: 89 },
    { month: 'Sept', value: 80 },
    { month: 'Oct', value: 56 },
    { month: 'Nov', value: 90 },
    { month: 'Dec', value: 80 },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Project Timeline</h2>
          <div className="flex items-center gap-2 relative w-20">
            <select
              className="w-full px-3 py-2 bg-white text-gray-800 text-sm border border-gray-300 rounded-lg cursor-pointer appearance-none 
               focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
            >
              <option>2026</option>
              <option>2025</option>
              <option>2024</option>
            </select>
            <div className="pointer-events-none absolute right-3 top-1/2 transform -translate-y-1/2">
              <svg
                className="w-4 h-4 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </div>
          </div>
        </div>

        <Timeline />
      </div>

      <div className="bg-white rounded-lg p-6">
        <MetricsCards />
      </div>

      <div className="bg-white rounded-lg p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4 md:gap-0">
          <h2 className="text-xl font-bold text-gray-800">Progress Status</h2>
          <div className="flex items-center gap-4">
            <FilterBar />
          </div>
        </div>

        <ProgressStatus />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2  lg:grid-cols-2 xl:grid-cols-3 sm:grid-cols-1 gap-4 items-stretch">
        {/* CARD 1 */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col h-full">
          <h3 className="text-sm font-bold" style={{ color: Colors.primary }}>
            Overall Compliance Score
          </h3>

          <div className="flex-1 flex items-center justify-center">
            <div className="relative w-[220px] h-[140px]">
              <svg viewBox="0 0 100 50" className="absolute inset-[-5] w-full h-full">
                <path
                  d="M10 50 A40 40 0 0 1 90 50"
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth="5"
                />
                <path
                  d="M10 50 A40 40 0 0 1 70 15"
                  fill="none"
                  stroke="#dc2626"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center translate-y-3 mt-5">
                <span className="text-3xl font-bold" style={{ color: Colors.primary }}>65%</span>
                <span className="text-sm text-[12px]" style={{ color: Colors.secondary }}>
                  Basic Standards 2025
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* CARD 2 */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col h-full">
          <h3 className="text-sm font-bold mb-4" style={{ color: Colors.primary }}>
            Top Performing Perspective Leaders
          </h3>

          <div className="flex-1 space-y-4">
            {[
              { name: 'Ahmed Al-Ali', role: 'Strategy Perspective', score: '96%', image: Images.char1 },
              { name: 'Sarah Al-Khaled', role: 'Beneficiary Perspective', score: '94%', image: Images.char2 },
              { name: 'Mohammad Al-Mansour', role: 'IT Perspective', score: '92%', image: Images.char3 },
            ].map((item, i, arr) => (
              <div key={i}>
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3">
                    <img src={item.image} alt={item.name} className="w-8 h-8 rounded-full object-cover" />
                    <div>
                      <p className="text-sm font-medium" style={{ color: Colors.primary }}>{item.name}</p>
                      <p className="text-xs" style={{ color: Colors.secondary }}>{item.role}</p>
                    </div>
                  </div>

                  <span className="text-sm font-bold" style={{ color: Colors.primary }}>
                    {item.score}
                  </span>
                </div>

                {i !== arr.length - 1 && <div className="h-px w-full" style={{ backgroundColor: '#E6ECF2' }} />}
              </div>
            ))}
          </div>
        </div>

        {/* CARD 3 */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col h-full">
          <h3 className="text-sm font-bold mb-4" style={{ color: Colors.primary }}>
            Recent Activities
          </h3>

          <div className="flex-1 space-y-4">
            {[
              { text: 'Document "Strategy_Review.pdf" Was Uploaded By Ahmed Khaled', time: '5 Mins Ago' },
              { text: 'Task "Review Compliance Files" Was Assigned To Mona Hamed', time: '20 Mins Ago' },
              { text: 'New Criterion "5.3 Digital Identity" Was Created By Admin', time: '1 Hour Ago' },
            ].map((item, i, arr) => (
              <div key={i}>
                <div className="flex justify-between gap-3 py-2">
                  <div className="flex gap-2">
                    <span className="text-red-500 text-[25px] leading-none">•</span>
                    <p className="text-sm leading-snug" style={{ color: Colors.primary }}>
                      {item.text}
                    </p>
                  </div>
                  <span className="text-xs whitespace-nowrap" style={{ color: Colors.secondary }}>
                    {item.time}
                  </span>
                </div>
                {i !== arr.length - 1 && <div className="h-px w-full" style={{ backgroundColor: '#E6ECF2' }} />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
        {/* 12-Month Performance */}
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col">
          <h3 className="text-sm font-bold mb-4" style={{ color: Colors.primary }}>12-Month Performance</h3>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={performanceData} margin={{ top: 10, bottom: 20 }}>
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1D4ED8" stopOpacity={1} />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity={1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: Colors.secondary }} />
                <YAxis tick={{ fontSize: 10, fill: Colors.secondary }} />
                <Tooltip
                  contentStyle={{
                    fontSize: '12px',
                    backgroundColor: '#fff',
                    borderRadius: '8px',
                    border: '1px solid #E5E7EB',
                  }}
                />
                <Bar
                  dataKey="value"
                  fill="url(#barGradient)"
                  radius={[6, 6, 0, 0]}
                  barSize={30}
                  background={{ fill: '#E5E7EB', radius: 6 }}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Audit Readiness */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col">
          <h3 className="text-sm font-bold mb-4" style={{ color: Colors.primary }}>Audit Readiness</h3>

          <div className="flex-1 flex items-center justify-center">
            <div className="relative w-[250px] h-[140px]">
              <svg viewBox="0 0 100 50" className="absolute inset-[-5] w-full h-full">
                <path d="M10 50 A40 40 0 0 1 90 50" fill="none" stroke="#e5e7eb" strokeWidth="5" />
                <path
                  d="M10 50 A40 40 0 0 1 70 15"
                  fill="none"
                  stroke="#1EA54E"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center translate-y-3 mt-5">
                <span className="text-3xl font-bold" style={{ color: Colors.primary }}>65%</span>
                <span className="text-sm text-[12px]" style={{ color: Colors.secondary }}>
                  Readiness Level
                </span>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4 flex justify-around">
            <div className="text-center">
              <p className="text-lg font-bold" style={{ color: Colors.primary }}>12</p>
              <p className="text-xs" style={{ color: Colors.secondary }}>Overdue Stds</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold" style={{ color: Colors.primary }}>5</p>
              <p className="text-xs" style={{ color: Colors.secondary }}>Missing Evidence</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
