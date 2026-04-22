import StatisticsDashboard from "@/components/StatisticsDashboard";
import { BarChart3 } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 bg-accent-500 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <h1 className="font-serif text-3xl font-bold text-ink-800">统计仪表盘</h1>
          </div>
          <p className="text-gray-600 ml-13">
            家族人口概览、性别年龄分布等数据分析
          </p>
        </div>

        <StatisticsDashboard />
      </div>
    </div>
  );
}
