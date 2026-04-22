import MemberList from "@/components/MemberList";
import { Users } from "lucide-react";

export default function MembersPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 bg-jade-500 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h1 className="font-serif text-3xl font-bold text-ink-800">成员管理</h1>
          </div>
          <p className="text-gray-600 ml-13">
            管理家族成员档案，支持新增、编辑、删除操作
          </p>
        </div>

        <MemberList />
      </div>
    </div>
  );
}
