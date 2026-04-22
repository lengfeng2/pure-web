"use client";

import { useState } from "react";
import { FamilyMember, FilterParams } from "@/types";
import Button from "./ui/Button";
import Modal from "./ui/Modal";
import MemberForm from "./MemberForm";
import { Edit, Trash2, Plus, Search, User, Filter } from "lucide-react";
import { useFamilyContext } from "@/app/providers";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

const MemberList: React.FC = () => {
  const { members, addMember, updateMember, deleteMember, getGenerations, filterMembers } =
    useFamilyContext();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<FamilyMember | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [filters, setFilters] = useState<FilterParams>({});
  const [showFilters, setShowFilters] = useState(false);

  const generations = getGenerations();
  const filteredMembers = filterMembers(filters);

  const handleAdd = (data: Omit<FamilyMember, "id" | "createdAt" | "updatedAt">) => {
    addMember(data);
    setIsAddModalOpen(false);
  };

  const handleEdit = (data: Omit<FamilyMember, "id" | "createdAt" | "updatedAt">) => {
    if (editingMember) {
      updateMember(editingMember.id, data);
      setEditingMember(null);
    }
  };

  const handleDelete = (id: string) => {
    deleteMember(id);
    setDeleteConfirmId(null);
  };

  const getAge = (birthDate: string, deathDate?: string, isAlive?: boolean) => {
    const birth = new Date(birthDate);
    const end = deathDate && !isAlive ? new Date(deathDate) : new Date();
    const age = end.getFullYear() - birth.getFullYear();
    const monthDiff = end.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && end.getDate() < birth.getDate())) {
      return age - 1;
    }
    return age;
  };

  const getGenerationName = (gen: number) => {
    const names = ["", "一世", "二世", "三世", "四世", "五世", "六世", "七世", "八世", "九世", "十世"];
    return names[gen] || `${gen}世`;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="搜索姓名..."
            value={filters.name || ""}
            onChange={(e) => setFilters({ ...filters, name: e.target.value || undefined })}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent"
          />
        </div>

        <div className="flex gap-2">
          <Button
            variant="ghost"
            onClick={() => setShowFilters(!showFilters)}
            className={cn(showFilters && "bg-ink-100")}
          >
            <Filter className="w-4 h-4 mr-2" />
            筛选
          </Button>
          <Button variant="primary" onClick={() => setIsAddModalOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            新增成员
          </Button>
        </div>
      </div>

      {showFilters && (
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">性别</label>
              <select
                value={filters.gender || ""}
                onChange={(e) => setFilters({ ...filters, gender: e.target.value || undefined })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500"
              >
                <option value="">全部</option>
                <option value="male">男</option>
                <option value="female">女</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">世代</label>
              <select
                value={filters.generation ?? ""}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    generation: e.target.value ? parseInt(e.target.value) : undefined,
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500"
              >
                <option value="">全部</option>
                {generations.map((gen) => (
                  <option key={gen} value={gen}>
                    {getGenerationName(gen)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">状态</label>
              <select
                value={filters.isAlive === undefined ? "" : filters.isAlive.toString()}
                onChange={(e) => {
                  const value = e.target.value;
                  setFilters({
                    ...filters,
                    isAlive: value === "" ? undefined : value === "true",
                  });
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500"
              >
                <option value="">全部</option>
                <option value="true">在世</option>
                <option value="false">已故</option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex justify-end">
            <Button variant="ghost" onClick={() => setFilters({})}>
              清除筛选
            </Button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  成员
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  性别
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  世代
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  年龄
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  状态
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  职业
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  操作
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredMembers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                    <User className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p>暂无成员数据</p>
                    <p className="text-sm mt-1">点击"新增成员"添加第一位家庭成员</p>
                  </td>
                </tr>
              ) : (
                filteredMembers.map((member) => (
                  <tr key={member.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div
                          className={cn(
                            "w-10 h-10 rounded-full flex items-center justify-center text-white font-medium",
                            member.gender === "male" ? "bg-blue-500" : "bg-pink-500"
                          )}
                        >
                          {member.name.charAt(0)}
                        </div>
                        <div className="ml-3">
                          <div className="font-medium text-ink-800">{member.name}</div>
                          <div className="text-sm text-gray-500">
                            出生于 {member.birthDate}
                            {member.birthPlace && ` · ${member.birthPlace}`}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={cn(
                          "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
                          member.gender === "male"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-pink-100 text-pink-800"
                        )}
                      >
                        {member.gender === "male" ? "男" : "女"}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-ink-100 text-ink-800">
                        {getGenerationName(member.generation)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                      {getAge(member.birthDate, member.deathDate, member.isAlive)} 岁
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={cn(
                          "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
                          member.isAlive
                            ? "bg-jade-100 text-jade-800"
                            : "bg-gray-100 text-gray-600"
                        )}
                      >
                        {member.isAlive ? "在世" : "已故"}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                      {member.occupation || "-"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setEditingMember(member)}
                          className="p-2 text-gray-400 hover:text-accent-600 hover:bg-accent-50 rounded-lg transition-colors"
                          title="编辑"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(member.id)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="删除"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="bg-gray-50 px-6 py-3 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            共 <span className="font-medium text-ink-800">{filteredMembers.length}</span> 位成员
          </p>
        </div>
      </div>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="新增家庭成员"
        size="lg"
      >
        <MemberForm onSubmit={handleAdd} onCancel={() => setIsAddModalOpen(false)} />
      </Modal>

      <Modal
        isOpen={!!editingMember}
        onClose={() => setEditingMember(null)}
        title="编辑成员信息"
        size="lg"
      >
        {editingMember && (
          <MemberForm
            member={editingMember}
            onSubmit={handleEdit}
            onCancel={() => setEditingMember(null)}
          />
        )}
      </Modal>

      <Modal
        isOpen={!!deleteConfirmId}
        onClose={() => setDeleteConfirmId(null)}
        title="确认删除"
        size="sm"
      >
        <div className="text-center">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trash2 className="w-6 h-6 text-red-600" />
          </div>
          <p className="text-gray-700 mb-6">
            确定要删除这位家庭成员吗？
            <br />
            <span className="text-sm text-gray-500">此操作无法撤销</span>
          </p>
          <div className="flex justify-center gap-3">
            <Button variant="outline" onClick={() => setDeleteConfirmId(null)}>
              取消
            </Button>
            <Button
              variant="danger"
              onClick={() => deleteConfirmId && handleDelete(deleteConfirmId)}
            >
              确认删除
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default MemberList;
