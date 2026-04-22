"use client";

import { FamilyMember, Statistics } from "@/types";
import { useFamilyContext } from "@/app/providers";
import { calculateStatistics, getGenerationName } from "@/utils/statistics";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  AreaChart,
  Area,
} from "recharts";
import {
  Users,
  User,
  UserPlus,
  Heart,
  Clock,
  TreePine,
  TrendingUp,
} from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

const COLORS = ["#3b82f6", "#ec4899", "#22c55e", "#f59e0b", "#ef4444", "#8b5cf6"];

interface StatCardProps {
  title: string;
  value: number | string;
  subtitle?: string;
  icon: React.ElementType;
  color: string;
  trend?: number;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, subtitle, icon: Icon, color, trend }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium">{title}</p>
          <h3 className="text-3xl font-bold text-ink-800 mt-2 font-serif">{value}</h3>
          {subtitle && <p className="text-sm text-gray-400 mt-1">{subtitle}</p>}
        </div>
        <div className={cn("p-3 rounded-xl", color)}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
      {trend !== undefined && (
        <div className="mt-4 flex items-center text-sm">
          <TrendingUp className={cn("w-4 h-4 mr-1", trend >= 0 ? "text-jade-500" : "text-red-500")} />
          <span className={cn("font-medium", trend >= 0 ? "text-jade-600" : "text-red-600")}>
            {trend >= 0 ? "+" : ""}{trend}%
          </span>
          <span className="text-gray-400 ml-2">相比上月</span>
        </div>
      )}
    </div>
  );
};

const StatisticsDashboard: React.FC = () => {
  const { members } = useFamilyContext();
  const stats = calculateStatistics(members);

  const genderChartData = stats.genderDistribution.map((item) => ({
    name: item.gender,
    value: item.count,
    percentage: item.percentage.toFixed(1),
  }));

  const ageChartData = stats.ageDistribution;

  const generationChartData = stats.generationCount.map((item) => ({
    name: getGenerationName(item.generation),
    人数: item.count,
  }));

  const aliveStatusData = [
    { name: "在世", value: stats.aliveCount, color: "#22c55e" },
    { name: "已故", value: stats.deceasedCount, color: "#64748b" },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="家族总人口"
          value={stats.totalMembers}
          subtitle="位家庭成员"
          icon={Users}
          color="bg-accent-500"
        />
        <StatCard
          title="在世人数"
          value={stats.aliveCount}
          subtitle={`占比 ${((stats.aliveCount / stats.totalMembers) * 100).toFixed(1)}%`}
          icon={Heart}
          color="bg-jade-500"
        />
        <StatCard
          title="平均年龄"
          value={`${stats.averageAge.toFixed(1)}岁`}
          subtitle="基于所有成员"
          icon={Clock}
          color="bg-ink-700"
        />
        <StatCard
          title="世代总数"
          value={stats.totalGenerations}
          subtitle="代传承"
          icon={TreePine}
          color="bg-blue-500"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-ink-800 font-serif mb-6">性别分布</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={genderChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percentage }) => `${name} ${percentage}%`}
                  labelLine={{ stroke: "#94a3b8", strokeWidth: 1 }}
                >
                  {genderChartData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e2e8f0",
                    borderRadius: "12px",
                    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-xl">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-blue-500 rounded-full mr-3"></div>
                <span className="text-sm font-medium text-blue-700">男性</span>
              </div>
              <span className="text-lg font-bold text-blue-800">{stats.maleCount}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-pink-50 rounded-xl">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-pink-500 rounded-full mr-3"></div>
                <span className="text-sm font-medium text-pink-700">女性</span>
              </div>
              <span className="text-lg font-bold text-pink-800">{stats.femaleCount}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-ink-800 font-serif mb-6">生存状态</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={aliveStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, value }) => `${name} ${value}人`}
                  labelLine={{ stroke: "#94a3b8", strokeWidth: 1 }}
                >
                  {aliveStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e2e8f0",
                    borderRadius: "12px",
                    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="flex items-center justify-between p-3 bg-jade-50 rounded-xl">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-jade-500 rounded-full mr-3"></div>
                <span className="text-sm font-medium text-jade-700">在世</span>
              </div>
              <span className="text-lg font-bold text-jade-800">{stats.aliveCount}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-100 rounded-xl">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-gray-500 rounded-full mr-3"></div>
                <span className="text-sm font-medium text-gray-700">已故</span>
              </div>
              <span className="text-lg font-bold text-gray-800">{stats.deceasedCount}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-ink-800 font-serif mb-6">年龄分布</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ageChartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="range" tick={{ fill: "#64748b", fontSize: 12 }} />
                <YAxis tick={{ fill: "#64748b", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e2e8f0",
                    borderRadius: "12px",
                    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                  }}
                  labelStyle={{ color: "#374151", fontWeight: 600 }}
                />
                <Bar dataKey="count" name="人数" radius={[8, 8, 0, 0]}>
                  {ageChartData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} opacity="0.8" />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-ink-800 font-serif mb-6">世代人口分布</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={generationChartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <defs>
                  <linearGradient id="colorGeneration" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1e293b" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#1e293b" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 12 }} />
                <YAxis tick={{ fill: "#64748b", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e2e8f0",
                    borderRadius: "12px",
                    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                  }}
                  labelStyle={{ color: "#374151", fontWeight: 600 }}
                />
                <Area
                  type="monotone"
                  dataKey="人数"
                  stroke="#1e293b"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorGeneration)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-ink-800 font-serif mb-6">世代详情</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.generationCount.map((item, index) => {
            const colors = [
              "bg-ink-100 border-ink-200",
              "bg-ink-50 border-ink-100",
              "bg-gray-100 border-gray-200",
              "bg-gray-50 border-gray-100",
            ];
            const colorClass = colors[index % colors.length];

            return (
              <div
                key={item.generation}
                className={cn(
                  "p-4 rounded-xl border-2 transition-all hover:shadow-md",
                  colorClass
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl font-bold text-ink-800 font-serif">
                    {getGenerationName(item.generation)}
                  </span>
                  <div className="w-8 h-8 bg-ink-700 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">{item.count}</span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-ink-700 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(item.count / stats.totalMembers) * 100}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  占比 {((item.count / stats.totalMembers) * 100).toFixed(1)}%
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StatisticsDashboard;
