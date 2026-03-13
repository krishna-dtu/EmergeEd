import StatCard from "@/components/StatCard";
import { Users, UserCheck, BookOpen, CreditCard, TrendingUp, Loader2 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabaseClient";

// Fetch dashboard statistics
async function getDashboardStats() {
  const [studentsRes, teachersRes, coursesRes, enrollmentsRes, paymentsRes] = await Promise.all([
    supabase.from('students').select('id', { count: 'exact', head: true }),
    supabase.from('teachers').select('id', { count: 'exact', head: true }),
    supabase.from('courses').select('id', { count: 'exact', head: true }),
    supabase.from('enrollments').select('id', { count: 'exact', head: true }),
    supabase.from('payments').select('amount').eq('status', 'completed'),
  ]);

  const totalRevenue = paymentsRes.data?.reduce((sum, p) => sum + (p.amount || 0), 0) || 0;

  return {
    totalStudents: studentsRes.count || 0,
    totalTeachers: teachersRes.count || 0,
    totalCourses: coursesRes.count || 0,
    totalEnrollments: enrollmentsRes.count || 0,
    totalRevenue,
  };
}

// Fetch monthly enrollment data for charts
async function getMonthlyData() {
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  const { data: enrollments } = await supabase
    .from('enrollments')
    .select('enrollment_date')
    .gte('enrollment_date', sixMonthsAgo.toISOString());

  const { data: payments } = await supabase
    .from('payments')
    .select('amount, payment_date')
    .eq('status', 'completed')
    .gte('payment_date', sixMonthsAgo.toISOString());

  // Group by month
  const monthlyMap = new Map();
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  enrollments?.forEach(e => {
    const date = new Date(e.enrollment_date);
    const key = `${months[date.getMonth()]}`;
    if (!monthlyMap.has(key)) {
      monthlyMap.set(key, { month: key, students: 0, revenue: 0 });
    }
    monthlyMap.get(key).students++;
  });

  payments?.forEach(p => {
    if (p.payment_date) {
      const date = new Date(p.payment_date);
      const key = `${months[date.getMonth()]}`;
      if (!monthlyMap.has(key)) {
        monthlyMap.set(key, { month: key, students: 0, revenue: 0 });
      }
      monthlyMap.get(key).revenue += p.amount || 0;
    }
  });

  return Array.from(monthlyMap.values()).slice(-6);
}

// Fetch recent announcements as activity
async function getRecentActivity() {
  const { data } = await supabase
    .from('announcements')
    .select('title, message, created_at')
    .order('created_at', { ascending: false })
    .limit(5);

  return data?.map(a => ({
    action: a.title,
    detail: a.message.substring(0, 50) + (a.message.length > 50 ? '...' : ''),
    time: formatTimeAgo(new Date(a.created_at)),
  })) || [];
}

function formatTimeAgo(date: Date) {
  const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

const AdminDashboard = () => {
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: getDashboardStats,
  });

  const { data: monthlyData = [], isLoading: chartLoading } = useQuery({
    queryKey: ['monthly-data'],
    queryFn: getMonthlyData,
  });

  const { data: recentActivity = [], isLoading: activityLoading } = useQuery({
    queryKey: ['recent-activity'],
    queryFn: getRecentActivity,
  });

  if (statsLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold">Admin Dashboard</h2>
        <p className="text-muted-foreground">Overview of your institute's performance.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard 
          title="Total Students" 
          value={stats?.totalStudents.toLocaleString() || '0'} 
          icon={Users} 
          color="primary" 
        />
        <StatCard 
          title="Total Teachers" 
          value={stats?.totalTeachers || 0} 
          icon={UserCheck} 
          color="accent" 
        />
        <StatCard 
          title="Total Courses" 
          value={stats?.totalCourses || 0} 
          icon={BookOpen} 
          color="info" 
        />
        <StatCard 
          title="Enrollments" 
          value={stats?.totalEnrollments.toLocaleString() || '0'} 
          icon={TrendingUp} 
          color="success" 
        />
        <StatCard 
          title="Total Revenue" 
          value={`₹${((stats?.totalRevenue || 0) / 100000).toFixed(1)}L`} 
          icon={CreditCard} 
          color="warning" 
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6 shadow-card">
          <h3 className="font-display text-lg font-semibold mb-4">Student Growth</h3>
          {chartLoading ? (
            <div className="flex items-center justify-center h-[250px]">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : monthlyData.length === 0 ? (
            <div className="flex items-center justify-center h-[250px] text-sm text-muted-foreground">
              No enrollment data available
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line type="monotone" dataKey="students" stroke="hsl(230, 80%, 56%)" strokeWidth={2} dot={{ fill: "hsl(230, 80%, 56%)" }} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
        <div className="rounded-xl border border-border bg-card p-6 shadow-card">
          <h3 className="font-display text-lg font-semibold mb-4">Revenue Trend</h3>
          {chartLoading ? (
            <div className="flex items-center justify-center h-[250px]">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : monthlyData.length === 0 ? (
            <div className="flex items-center justify-center h-[250px] text-sm text-muted-foreground">
              No payment data available
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="revenue" fill="hsl(262, 60%, 55%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-6 shadow-card">
        <h3 className="font-display text-lg font-semibold mb-4">Recent Activity</h3>
        {activityLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        ) : recentActivity.length === 0 ? (
          <p className="text-sm text-muted-foreground py-4">No recent activity</p>
        ) : (
          <div className="space-y-3">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-center justify-between border-b border-border py-3 last:border-0">
                <div><p className="text-sm font-medium">{a.action}</p><p className="text-xs text-muted-foreground">{a.detail}</p></div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">{a.time}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
