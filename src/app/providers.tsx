"use client";

import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { FamilyMember, FilterParams } from "@/types";
import { initialMembers } from "@/data/mockData";
import { v4 as uuidv4 } from "uuid";

const DATA_VERSION = "1.0.0";

interface FamilyContextType {
  members: FamilyMember[];
  addMember: (member: Omit<FamilyMember, "id" | "createdAt" | "updatedAt">) => void;
  updateMember: (id: string, member: Partial<FamilyMember>) => void;
  deleteMember: (id: string) => void;
  getMember: (id: string) => FamilyMember | undefined;
  getMembersByGeneration: (generation: number) => FamilyMember[];
  getGenerations: () => number[];
  filterMembers: (params: FilterParams) => FamilyMember[];
}

const FamilyContext = createContext<FamilyContextType | undefined>(undefined);

const isValidData = (members: FamilyMember[]): boolean => {
  const initialIds = initialMembers.map((m) => m.id);
  const savedIds = members.map((m) => m.id);
  
  const hasInitialIds = initialIds.every((id) => savedIds.includes(id));
  return hasInitialIds;
};

export function Providers({ children }: { children: ReactNode }) {
  const [members, setMembers] = useState<FamilyMember[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const savedVersion = localStorage.getItem("familyMembersVersion");
    const saved = localStorage.getItem("familyMembers");
    
    if (saved && savedVersion === DATA_VERSION) {
      try {
        const parsedMembers = JSON.parse(saved);
        if (isValidData(parsedMembers)) {
          setMembers(parsedMembers);
        } else {
          setMembers(initialMembers);
          localStorage.setItem("familyMembersVersion", DATA_VERSION);
        }
      } catch {
        setMembers(initialMembers);
        localStorage.setItem("familyMembersVersion", DATA_VERSION);
      }
    } else {
      setMembers(initialMembers);
      localStorage.setItem("familyMembersVersion", DATA_VERSION);
    }
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem("familyMembers", JSON.stringify(members));
    }
  }, [members, isInitialized]);

  const addMember = (memberData: Omit<FamilyMember, "id" | "createdAt" | "updatedAt">) => {
    const newMember: FamilyMember = {
      ...memberData,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setMembers((prev) => [...prev, newMember]);
  };

  const updateMember = (id: string, updates: Partial<FamilyMember>) => {
    setMembers((prev) =>
      prev.map((member) =>
        member.id === id
          ? { ...member, ...updates, updatedAt: new Date().toISOString() }
          : member
      )
    );
  };

  const deleteMember = (id: string) => {
    setMembers((prev) => prev.filter((member) => member.id !== id));
  };

  const getMember = (id: string) => {
    return members.find((m) => m.id === id);
  };

  const getMembersByGeneration = (generation: number) => {
    return members.filter((m) => m.generation === generation);
  };

  const getGenerations = () => {
    const generations = new Set(members.map((m) => m.generation));
    return Array.from(generations).sort((a, b) => a - b);
  };

  const filterMembers = (params: FilterParams) => {
    return members.filter((member) => {
      if (params.name && !member.name.includes(params.name)) return false;
      if (params.gender && member.gender !== params.gender) return false;
      if (params.generation !== undefined && member.generation !== params.generation) return false;
      if (params.isAlive !== undefined && member.isAlive !== params.isAlive) return false;
      return true;
    });
  };

  return (
    <FamilyContext.Provider
      value={{
        members,
        addMember,
        updateMember,
        deleteMember,
        getMember,
        getMembersByGeneration,
        getGenerations,
        filterMembers,
      }}
    >
      {children}
    </FamilyContext.Provider>
  );
}

export function useFamilyContext() {
  const context = useContext(FamilyContext);
  if (context === undefined) {
    throw new Error("useFamilyContext must be used within a Providers");
  }
  return context;
}
