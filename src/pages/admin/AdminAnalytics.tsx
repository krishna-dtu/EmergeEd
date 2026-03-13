import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const coursePopularity = [
  { name: "Physics 12", students: 1240 },
  { name: "Math 12", students: 1560 },
  { name: "Chemistry 11", students: 980 },
  { name: "Biology 10", students: 720 },
  { name: "English 9", students: 540 },
  { name: "Physics 9", students: 890 },
];

const completionData = [
  { name: "Completed", value: 35 },
  { name: "In Progress", value: 45 },
  { name: "Not Started", value: 20 },
];

const COLORS = ["hsl(152, 60%, 42%)", "hsl(230, 80%, 56%)", "hsl(220, 9%, 46%)"];

const AdminAnalytics = () => (
  <div className="space-y-6">
    <h2 className="font-display text-2xl font-bold">Analytics</h2>
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-xl border border-border bg-card p-6 shadow-card">
        <h3 className="font-display text-lg font-semibold mb-4">Most Popular Courses</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={coursePopularity}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Bar dataKey="students" fill="hsl(230, 80%, 56%)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="rounded-xl border border-border bg-card p-6 shadow-card">
        <h3 className="font-display text-lg font-semibold mb-4">Course Completion Rate</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={completionData} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({ name, value }) => `${name}: ${value}%`}>
              {completionData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
);

export default AdminAnalytics;
