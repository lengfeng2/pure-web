import { FamilyMember, Statistics } from "@/types";

export function calculateStatistics(members: FamilyMember[]): Statistics {
  const totalMembers = members.length;
  const maleCount = members.filter((m) => m.gender === "male").length;
  const femaleCount = members.filter((m) => m.gender === "female").length;
  const aliveCount = members.filter((m) => m.isAlive).length;
  const deceasedCount = members.filter((m) => !m.isAlive).length;

  const generations = new Set(members.map((m) => m.generation));
  const totalGenerations = generations.size;

  const getAge = (member: FamilyMember): number => {
    const birth = new Date(member.birthDate);
    const end = member.deathDate && !member.isAlive ? new Date(member.deathDate) : new Date();
    let age = end.getFullYear() - birth.getFullYear();
    const monthDiff = end.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && end.getDate() < birth.getDate())) {
      age--;
    }
    return Math.max(0, age);
  };

  const ages = members.map(getAge);
  const averageAge = ages.length > 0 ? ages.reduce((a, b) => a + b, 0) / ages.length : 0;

  const ageRanges = [
    { range: "0-18", min: 0, max: 18 },
    { range: "19-35", min: 19, max: 35 },
    { range: "36-50", min: 36, max: 50 },
    { range: "51-65", min: 51, max: 65 },
    { range: "66-80", min: 66, max: 80 },
    { range: "80+", min: 81, max: 200 },
  ];

  const ageDistribution = ageRanges.map(({ range, min, max }) => ({
    range,
    count: ages.filter((age) => age >= min && age <= max).length,
  }));

  const genderDistribution = [
    {
      gender: "男",
      count: maleCount,
      percentage: totalMembers > 0 ? (maleCount / totalMembers) * 100 : 0,
    },
    {
      gender: "女",
      count: femaleCount,
      percentage: totalMembers > 0 ? (femaleCount / totalMembers) * 100 : 0,
    },
  ];

  const generationCount = Array.from(generations)
    .sort((a, b) => a - b)
    .map((gen) => ({
      generation: gen,
      count: members.filter((m) => m.generation === gen).length,
    }));

  return {
    totalMembers,
    maleCount,
    femaleCount,
    aliveCount,
    deceasedCount,
    totalGenerations,
    averageAge,
    ageDistribution,
    genderDistribution,
    generationCount,
  };
}

export const getGenerationName = (gen: number) => {
  const names = ["", "一世", "二世", "三世", "四世", "五世", "六世", "七世", "八世", "九世", "十世"];
  return names[gen] || `${gen}世`;
};
