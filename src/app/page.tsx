import Link from "next/link";
import { Users, TreePine, BarChart3, ChevronRight } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "成员档案管理",
    description: "完整的家庭成员信息管理，支持新增、编辑、删除操作",
    href: "/members",
    color: "bg-jade-500",
  },
  {
    icon: TreePine,
    title: "2D 族谱图",
    description: "水墨风世代标尺，基于 Dagre 算法的层级树状图",
    href: "/tree",
    color: "bg-ink-700",
  },
  {
    icon: BarChart3,
    title: "统计仪表盘",
    description: "家族人口概览、性别年龄分布等数据分析",
    href: "/dashboard",
    color: "bg-accent-500",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-ink-800 via-ink-700 to-ink-600 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-accent-400 rounded-full filter blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-jade-400 rounded-full filter blur-3xl translate-x-1/2 translate-y-1/2"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">
            族谱管理系统
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8">
            基于 Next.js + Tailwind CSS 打造的现代化在线族谱管理平台，
            让家族传承更加简单有序
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/members"
              className="inline-flex items-center px-8 py-3 bg-accent-500 hover:bg-accent-600 text-ink-900 font-medium rounded-lg transition-colors"
            >
              开始使用
              <ChevronRight className="w-5 h-5 ml-2" />
            </Link>
            <Link
              href="/tree"
              className="inline-flex items-center px-8 py-3 bg-transparent border-2 border-white hover:bg-white hover:text-ink-900 font-medium rounded-lg transition-colors"
            >
              查看族谱图
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink-800 mb-4">
              核心功能
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              一站式家族族谱管理解决方案，满足您的各类需求
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={index}
                  href={feature.href}
                  className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-transparent"
                >
                  <div className={`w-14 h-14 ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-ink-800 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {feature.description}
                  </p>
                  <div className="flex items-center text-accent-600 font-medium group-hover:text-accent-700">
                    了解更多
                    <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ink Style Section */}
      <section className="py-20 bg-ink-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink-800 mb-6">
                水墨风格设计
              </h2>
              <p className="text-gray-600 text-lg mb-6">
                我们采用传统中国水墨风格设计，让族谱不仅是一份记录，
                更是一件艺术品。世代标尺采用水墨渐变效果，节点颜色根据代数深浅自动调整。
              </p>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-700">
                  <div className="w-2 h-2 bg-accent-500 rounded-full mr-3"></div>
                  自动生成水墨风"世代标尺"
                </li>
                <li className="flex items-center text-gray-700">
                  <div className="w-2 h-2 bg-accent-500 rounded-full mr-3"></div>
                  节点根据代数深浅渐变
                </li>
                <li className="flex items-center text-gray-700">
                  <div className="w-2 h-2 bg-accent-500 rounded-full mr-3"></div>
                  基于 Dagre 算法的层级树状图
                </li>
              </ul>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-ink-800 to-ink-600 rounded-3xl shadow-2xl flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-30">
                  <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-ink-500 rounded-full filter blur-2xl"></div>
                  <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-ink-400 rounded-full filter blur-2xl"></div>
                </div>
                <div className="relative z-10 text-center text-white">
                  <TreePine className="w-24 h-24 mx-auto mb-4 opacity-80" />
                  <p className="font-serif text-2xl">家族树</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-accent-500 rounded-full flex items-center justify-center">
                <TreePine className="w-5 h-5 text-ink-800" />
              </div>
              <span className="font-serif text-lg font-bold">族谱管理系统</span>
            </div>
            <p className="text-gray-400 text-sm">
              © 2024 族谱管理系统 | 基于 Next.js + Tailwind CSS 构建
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
