import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Flame, Zap, Calendar } from 'lucide-react';

// Mock data for 7-day activity
const weeklyActivityData = [
  { day: 'Mon', minutes: 45, sessions: 2 },
  { day: 'Tue', minutes: 60, sessions: 3 },
  { day: 'Wed', minutes: 30, sessions: 1 },
  { day: 'Thu', minutes: 75, sessions: 3 },
  { day: 'Fri', minutes: 50, sessions: 2 },
  { day: 'Sat', minutes: 90, sessions: 4 },
  { day: 'Sun', minutes: 55, sessions: 2 },
];

// Mock data for time distribution by activity type
const activityDistribution = [
  { name: 'Meditation', value: 35, color: '#10b981' },
  { name: 'Sound Healing', value: 25, color: '#14b8a6' },
  { name: 'Community', value: 20, color: '#06b6d4' },
  { name: 'Companion', value: 20, color: '#a3e635' },
];

// Summary statistics
const summaryStats = [
  { 
    label: 'Total Sessions', 
    value: '17',
    icon: <Calendar className="w-5 h-5 text-emerald-500" />
  },
  { 
    label: 'Current Streak', 
    value: '6 days',
    icon: <Flame className="w-5 h-5 text-orange-500" />
  },
  { 
    label: 'Avg Daily Time', 
    value: '58 min',
    icon: <Zap className="w-5 h-5 text-lime-500" />
  },
];

export function ActivityAnalyticsPanel() {
  return (
    <section className="relative pt-32 pb-24 px-6 overflow-hidden" style={{
      background: 'linear-gradient(180deg, #1a5d54 0%, #2e7f74 20%, #4fa89d 40%, #6dc5b8 60%, #8dd9ce 80%, #a9e7da 100%)'
    }}>
      {/* Ambient Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute top-0 right-0 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Your Wellness Analytics
          </h2>
          <p className="text-lg text-white max-w-2xl">
            Track your mindfulness journey with detailed insights into your daily wellness activities and progress.
          </p>
        </div>

        {/* Summary Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {summaryStats.map((stat, index) => (
            <div
              key={index}
              className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-emerald-200/50 shadow-md"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-teal-600 font-medium">{stat.label}</p>
                  <p className="text-3xl font-bold text-teal-800 mt-2">{stat.value}</p>
                </div>
                <div className="p-3 bg-emerald-50 rounded-xl">
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Container */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Pie Chart - Time Distribution */}
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-8 border border-emerald-200/50 shadow-md">
            <h3 className="text-xl font-semibold text-teal-800 mb-6">
              Time Spent by Activity
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={activityDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${value}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {activityDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-6 flex flex-wrap gap-4 justify-center">
              {activityDistribution.map((activity, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: activity.color }}
                  />
                  <span className="text-sm text-teal-700">{activity.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bar Chart - Weekly Activity */}
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-8 border border-emerald-200/50 shadow-md">
            <h3 className="text-xl font-semibold text-teal-800 mb-6">
              Weekly Activity
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyActivityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0f2fe" />
                <XAxis 
                  dataKey="day" 
                  stroke="#0d9488"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  stroke="#0d9488"
                  style={{ fontSize: '12px' }}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#f0fdf4',
                    border: '1px solid #10b981',
                    borderRadius: '8px'
                  }}
                  formatter={(value) => `${value}`}
                  labelFormatter={(label) => `${label}`}
                />
                <Legend 
                  wrapperStyle={{ paddingTop: '20px' }}
                  iconType="circle"
                />
                <Bar 
                  dataKey="minutes" 
                  fill="#10b981" 
                  name="Minutes" 
                  radius={[8, 8, 0, 0]}
                  barSize={24}
                />
                <Bar 
                  dataKey="sessions" 
                  fill="#14b8a6" 
                  name="Sessions" 
                  radius={[8, 8, 0, 0]}
                  barSize={24}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Insights Section */}
        <div className="mt-12 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 border border-emerald-200/50">
          <h3 className="text-lg font-semibold text-emerald-800 mb-4">
            Your Insights
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
              <p className="text-teal-700">
                You're most active on weekends. Consider adding weekday sessions for balanced wellness.
              </p>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
              <p className="text-teal-700">
                Meditation is your strongest practice. Keep building on this foundation.
              </p>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
              <p className="text-teal-700">
                Your 6-day streak shows commitment. One more day to reach a full week!
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
