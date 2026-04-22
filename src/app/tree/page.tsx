import FamilyTree from "@/components/FamilyTree";
import { TreePine } from "lucide-react";

export default function TreePage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 bg-ink-700 rounded-xl flex items-center justify-center">
              <TreePine className="w-6 h-6 text-white" />
            </div>
            <h1 className="font-serif text-3xl font-bold text-ink-800">族谱图</h1>
          </div>
          <p className="text-gray-600 ml-13">
            水墨风格世代标尺，基于 Dagre 算法的层级树状图展示
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden" style={{ minHeight: "600px" }}>
          <FamilyTree />
        </div>
        
        <div className="mt-4 text-sm text-gray-500 flex flex-wrap gap-6">
          <div className="flex items-center">
            <div className="w-4 h-4 bg-blue-500 rounded-full mr-2"></div>
            <span>男性成员</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-pink-500 rounded-full mr-2"></div>
            <span>女性成员</span>
          </div>
          <div className="flex items-center">
            <span>🖱️ 鼠标滚轮缩放 | 拖拽平移 | 点击节点查看详情</span>
          </div>
        </div>
      </div>
    </div>
  );
}
