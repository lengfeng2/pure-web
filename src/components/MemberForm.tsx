"use client";

import { useState, useEffect } from "react";
import { FamilyMember } from "@/types";
import Button from "./ui/Button";
import { useFamilyContext } from "@/app/providers";

interface MemberFormProps {
  member?: FamilyMember;
  onSubmit: (data: Omit<FamilyMember, "id" | "createdAt" | "updatedAt">) => void;
  onCancel: () => void;
}

const defaultFormData = {
  name: "",
  gender: "male" as "male" | "female",
  birthDate: "",
  deathDate: "",
  generation: 1,
  fatherId: "",
  motherId: "",
  spouseId: "",
  birthPlace: "",
  occupation: "",
  description: "",
  isAlive: true,
};

const MemberForm: React.FC<MemberFormProps> = ({ member, onSubmit, onCancel }) => {
  const { members } = useFamilyContext();
  const [formData, setFormData] = useState(defaultFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (member) {
      setFormData({
        name: member.name,
        gender: member.gender,
        birthDate: member.birthDate,
        deathDate: member.deathDate || "",
        generation: member.generation,
        fatherId: member.fatherId || "",
        motherId: member.motherId || "",
        spouseId: member.spouseId || "",
        birthPlace: member.birthPlace || "",
        occupation: member.occupation || "",
        description: member.description || "",
        isAlive: member.isAlive,
      });
    }
  }, [member]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "请输入姓名";
    }
    
    if (!formData.birthDate) {
      newErrors.birthDate = "请输入出生日期";
    }
    
    if (!formData.isAlive && !formData.deathDate) {
      newErrors.deathDate = "请输入死亡日期";
    }
    
    if (formData.generation < 1) {
      newErrors.generation = "世代必须大于0";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;

    const submitData = {
      ...formData,
      fatherId: formData.fatherId || undefined,
      motherId: formData.motherId || undefined,
      spouseId: formData.spouseId || undefined,
      deathDate: formData.deathDate || undefined,
      birthPlace: formData.birthPlace || undefined,
      occupation: formData.occupation || undefined,
      description: formData.description || undefined,
    };

    onSubmit(submitData);
  };

  const availableParents = members.filter((m) => m.id !== member?.id);
  const availableSpouses = members.filter(
    (m) => m.id !== member?.id && m.generation === formData.generation
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            姓名 <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors ${
              errors.name ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="请输入姓名"
          />
          {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            性别 <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.gender}
            onChange={(e) =>
              setFormData({ ...formData, gender: e.target.value as "male" | "female" })
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors"
          >
            <option value="male">男</option>
            <option value="female">女</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            世代 <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            min="1"
            value={formData.generation}
            onChange={(e) => setFormData({ ...formData, generation: parseInt(e.target.value) || 1 })}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors ${
              errors.generation ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.generation && <p className="mt-1 text-sm text-red-500">{errors.generation}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            出生日期 <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={formData.birthDate}
            onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors ${
              errors.birthDate ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.birthDate && <p className="mt-1 text-sm text-red-500">{errors.birthDate}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            是否在世
          </label>
          <div className="flex items-center space-x-4 mt-2">
            <label className="flex items-center">
              <input
                type="radio"
                name="isAlive"
                checked={formData.isAlive}
                onChange={() => setFormData({ ...formData, isAlive: true })}
                className="w-4 h-4 text-accent-500 focus:ring-accent-500"
              />
              <span className="ml-2 text-gray-700">在世</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="isAlive"
                checked={!formData.isAlive}
                onChange={() => setFormData({ ...formData, isAlive: false })}
                className="w-4 h-4 text-accent-500 focus:ring-accent-500"
              />
              <span className="ml-2 text-gray-700">已故</span>
            </label>
          </div>
        </div>

        {!formData.isAlive && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              死亡日期 <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={formData.deathDate}
              onChange={(e) => setFormData({ ...formData, deathDate: e.target.value })}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors ${
                errors.deathDate ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.deathDate && <p className="mt-1 text-sm text-red-500">{errors.deathDate}</p>}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            父亲
          </label>
          <select
            value={formData.fatherId}
            onChange={(e) => setFormData({ ...formData, fatherId: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors"
          >
            <option value="">请选择</option>
            {availableParents
              .filter((m) => m.gender === "male" && m.generation === formData.generation - 1)
              .map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            母亲
          </label>
          <select
            value={formData.motherId}
            onChange={(e) => setFormData({ ...formData, motherId: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors"
          >
            <option value="">请选择</option>
            {availableParents
              .filter((m) => m.gender === "female" && m.generation === formData.generation - 1)
              .map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            配偶
          </label>
          <select
            value={formData.spouseId}
            onChange={(e) => setFormData({ ...formData, spouseId: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors"
          >
            <option value="">请选择</option>
            {availableSpouses
              .filter((m) => m.gender !== formData.gender)
              .map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            出生地
          </label>
          <input
            type="text"
            value={formData.birthPlace}
            onChange={(e) => setFormData({ ...formData, birthPlace: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors"
            placeholder="请输入出生地"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            职业
          </label>
          <input
            type="text"
            value={formData.occupation}
            onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors"
            placeholder="请输入职业"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          简介
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={3}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors resize-none"
          placeholder="请输入简介"
        />
      </div>

      <div className="flex justify-end space-x-4 pt-4 border-t border-gray-200">
        <Button type="button" variant="outline" onClick={onCancel}>
          取消
        </Button>
        <Button type="submit" variant="primary">
          {member ? "保存修改" : "新增成员"}
        </Button>
      </div>
    </form>
  );
};

export default MemberForm;
