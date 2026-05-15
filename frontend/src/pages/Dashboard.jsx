import { useState, useEffect } from 'react';
import api from '../api';
import { 
  Layers, 
  BookText, 
  Library, 
  HelpCircle, 
  Bookmark, 
  Eye, 
  CheckCircle2 
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend
} from 'recharts';

const StatCard = ({ title, value, icon: Icon, color }) => (
  <div className="card flex items-center gap-5 hover:scale-[1.02] transition-transform duration-300">
    <div className={`p-4 rounded-2xl ${color} bg-opacity-10 text-${color.split('-')[1]}`}>
      <Icon className="w-8 h-8" />
    </div>
    <div>
      <p className="text-secondary text-sm font-medium">{title}</p>
      <h3 className="text-2xl font-bold text-heading mt-1">{value}</h3>
    </div>
  </div>
);

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const COLORS = ['#4F46E5', '#22C55E', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/dashboard/stats');
        setData(data);
      } catch (error) {
        console.error('Error fetching dashboard stats', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="flex justify-center py-20">Loading dashboard...</div>;

  const { stats, charts } = data;

  return (
    <div className="space-y-8 pb-10">
      {/* Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Semesters" 
          value={stats.totalSemesters} 
          icon={Layers} 
          color="bg-primary" 
        />
        <StatCard 
          title="Total Subjects" 
          value={stats.totalSubjects} 
          icon={BookText} 
          color="bg-success" 
        />
        <StatCard 
          title="Question Banks" 
          value={stats.totalQuestionBanks} 
          icon={Library} 
          color="bg-blue-500" 
        />
        <StatCard 
          title="Total Questions" 
          value={stats.totalQuestions} 
          icon={HelpCircle} 
          color="bg-purple-500" 
        />
        <StatCard 
          title="Bookmarked" 
          value={stats.totalBookmarked} 
          icon={Bookmark} 
          color="bg-yellow-500" 
        />
        <StatCard 
          title="Questions Read" 
          value={stats.totalQuestionsRead} 
          icon={Eye} 
          color="bg-teal-500" 
        />
        <StatCard 
          title="Came This Year" 
          value={stats.totalCameThisYear} 
          icon={CheckCircle2} 
          color="bg-emerald-500" 
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Semester wise questions */}
        <div className="card">
          <h3 className="text-lg font-bold mb-6">Semester wise Question Count</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={charts.semesterWiseData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="_id" />
                <YAxis />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="count" fill="#4F46E5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Subject wise questions */}
        <div className="card">
          <h3 className="text-lg font-bold mb-6">Subject wise Distribution</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={charts.subjectWiseData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="count"
                  nameKey="_id"
                >
                  {charts.subjectWiseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Marks Distribution */}
        <div className="card">
          <h3 className="text-lg font-bold mb-6">Question Marks Distribution</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={charts.marksDistribution} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" />
                <YAxis dataKey="_id" type="category" width={80} />
                <Tooltip 
                   contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="count" fill="#22C55E" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Yearly Trend */}
        <div className="card">
          <h3 className="text-lg font-bold mb-6">Yearly Question Trends (Came This Year)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={charts.cameThisYearStats}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="_id" />
                <YAxis />
                <Tooltip 
                   contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="count" 
                  stroke="#4F46E5" 
                  strokeWidth={3}
                  dot={{ r: 6, fill: '#4F46E5', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
