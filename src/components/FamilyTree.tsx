"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import * as dagre from "dagre";
import { FamilyMember } from "@/types";
import { useFamilyContext } from "@/app/providers";
import { ZoomIn, ZoomOut, RotateCcw, User, Info, ChevronRight, TreePine } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

interface NodePosition {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface TreeLayout {
  nodes: Map<string, NodePosition>;
  edges: { v: string; w: string }[];
  width: number;
  height: number;
}

const NODE_WIDTH = 140;
const NODE_HEIGHT = 80;
const NODE_PADDING_X = 60;
const NODE_PADDING_Y = 80;

const getGenerationColor = (generation: number, totalGenerations: number, isSelected: boolean = false) => {
  const inkGradients = [
    { bgDark: "#0a0a0a", bgMedium: "#1a1a1a", bgLight: "#2d2d2d", border: "#000000" },
    { bgDark: "#1a1a2e", bgMedium: "#252545", bgLight: "#333366", border: "#1a1a2e" },
    { bgDark: "#16213e", bgMedium: "#1f355c", bgLight: "#29477a", border: "#16213e" },
    { bgDark: "#0f3460", bgMedium: "#17478a", bgLight: "#1f5ab3", border: "#0f3460" },
    { bgDark: "#1a3a5c", bgMedium: "#254d7a", bgLight: "#306098", border: "#1a3a5c" },
  ];
  
  const index = Math.min(generation - 1, inkGradients.length - 1);
  const colorSet = inkGradients[index] || inkGradients[0];
  
  if (isSelected) {
    return {
      bg: colorSet.bgDark,
      bgHover: colorSet.bgDark,
      border: "#f59e0b",
      opacity: 1,
    };
  }
  
  const opacity = 0.4 + (generation / Math.max(totalGenerations, 1)) * 0.4;
  
  return {
    bg: colorSet.bgMedium,
    bgHover: colorSet.bgDark,
    border: colorSet.border,
    opacity,
  };
};

const getGenerationName = (gen: number) => {
  const names = ["", "一世祖", "二世", "三世", "四世", "五世", "六世", "七世", "八世", "九世", "十世"];
  return names[gen] || `${gen}世`;
};

const GenerationRuler: React.FC<{
  generations: number[];
  totalGenerations: number;
  selectedGeneration: number | null;
  onSelect: (gen: number) => void;
  height: number;
}> = ({ generations, totalGenerations, selectedGeneration, onSelect, height }) => {
  return (
    <div className="relative w-24 flex-shrink-0" style={{ height }}>
      <div className="absolute inset-0 rounded-r-xl overflow-hidden">
        <div 
          className="absolute inset-0"
          style={{
            background: `linear-gradient(180deg, 
              #0a0a0a 0%, 
              #1a1a2e 20%, 
              #16213e 40%, 
              #1a1a2e 60%, 
              #0a0a0a 100%)`,
          }}
        />
        
        <div className="absolute inset-0 opacity-40">
          <div 
            className="absolute top-8 left-2 w-20 h-20 bg-black rounded-full filter blur-2xl"
            style={{ opacity: 0.6 }}
          ></div>
          <div 
            className="absolute top-1/3 right-0 w-16 h-16 bg-gray-800 rounded-full filter blur-xl"
            style={{ opacity: 0.4 }}
          ></div>
          <div 
            className="absolute bottom-16 left-4 w-14 h-14 bg-black rounded-full filter blur-xl"
            style={{ opacity: 0.5 }}
          ></div>
          <div 
            className="absolute bottom-1/4 right-2 w-10 h-10 bg-gray-700 rounded-full filter blur-lg"
            style={{ opacity: 0.3 }}
          ></div>
        </div>
        
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 10px,
              rgba(255,255,255,0.02) 10px,
              rgba(255,255,255,0.02) 20px
            )`,
          }}
        ></div>
        
        <div className="relative h-full flex flex-col items-center py-4">
          <div className="text-white font-serif text-sm mb-4 opacity-70 tracking-widest">世 代</div>
          
          <div className="flex-1 w-full flex flex-col justify-around px-2">
            {generations.map((gen) => {
              const colors = getGenerationColor(gen, totalGenerations);
              const selectedColors = getGenerationColor(gen, totalGenerations, true);
              const isSelected = selectedGeneration === gen;
              
              return (
                <button
                  key={gen}
                  onClick={() => onSelect(gen)}
                  className={cn(
                    "group relative flex items-center justify-center py-3 px-2 rounded-xl transition-all duration-300",
                    isSelected ? "scale-105 shadow-lg" : "hover:shadow-md"
                  )}
                  style={{
                    backgroundColor: isSelected ? selectedColors.bg : "transparent",
                    border: isSelected ? `2px solid ${selectedColors.border}` : "1px solid transparent",
                  }}
                >
                  <div
                    className={cn(
                      "absolute left-1 rounded-full transition-all duration-300",
                      isSelected ? "w-1 h-8" : "w-0.5 h-4"
                    )}
                    style={{
                      backgroundColor: isSelected ? "#f59e0b" : colors.opacity > 0.6 ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.2)",
                      boxShadow: isSelected ? "0 0 10px rgba(245, 158, 11, 0.6)" : "none",
                    }}
                  />
                  
                  <div
                    className="absolute left-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
                    style={{
                      backgroundColor: isSelected ? "#f59e0b" : colors.bg,
                      opacity: isSelected ? 1 : colors.opacity,
                      boxShadow: isSelected ? "0 0 15px rgba(245, 158, 11, 0.5)" : `0 0 5px ${colors.bg}`,
                    }}
                  >
                    <span 
                      className="text-xs font-bold"
                      style={{ color: isSelected ? "#1a1a1a" : "white" }}
                    >
                      {gen}
                    </span>
                  </div>
                  
                  <div
                    className={cn(
                      "ml-2 text-center font-serif transition-all duration-300",
                      isSelected ? "text-accent-400 font-bold" : "text-white opacity-70 group-hover:opacity-100"
                    )}
                    style={{
                      textShadow: isSelected ? "0 0 10px rgba(245, 158, 11, 0.5)" : "none",
                    }}
                  >
                    <div className="text-sm">{getGenerationName(gen)}</div>
                  </div>
                  
                  {isSelected && (
                    <div 
                      className="absolute right-1 w-2 h-2 bg-accent-400 rounded-full animate-pulse"
                    ></div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
        
        <div className="absolute bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent-400 to-transparent opacity-50"></div>
        <div className="absolute top-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent-400 to-transparent opacity-50"></div>
      </div>
    </div>
  );
};

const TreeNode: React.FC<{
  member: FamilyMember;
  position: NodePosition;
  totalGenerations: number;
  isSelected: boolean;
  isInSelectedGeneration: boolean;
  onMouseDown: (memberId: string, e: React.MouseEvent) => void;
  scale: number;
}> = ({ member, position, totalGenerations, isSelected, isInSelectedGeneration, onMouseDown, scale }) => {
  const colors = getGenerationColor(member.generation, totalGenerations);
  const selectedColors = getGenerationColor(member.generation, totalGenerations, true);
  
  const handleNodeMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    onMouseDown(member.id, e);
  };
  
  return (
    <g
      transform={`translate(${position.x - NODE_WIDTH / 2}, ${position.y - NODE_HEIGHT / 2})`}
      onMouseDown={handleNodeMouseDown}
      className="cursor-pointer"
      style={{
        opacity: isInSelectedGeneration ? 1 : 0.6,
        transition: "opacity 0.3s ease",
      }}
    >
      <defs>
        <filter id={`shadow-${member.id}`}>
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor={colors.bg} floodOpacity="0.4" />
        </filter>
        
        <linearGradient id={`gradient-${member.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={colors.bg} />
          <stop offset="50%" stopColor={colors.bgHover} />
          <stop offset="100%" stopColor={colors.bg} />
        </linearGradient>
        
        <linearGradient id={`selected-gradient-${member.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.1" />
          <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      
      {isSelected && (
        <rect
          x="-4"
          y="-4"
          width={NODE_WIDTH + 8}
          height={NODE_HEIGHT + 8}
          rx="16"
          fill={`url(#selected-gradient-${member.id})`}
          stroke="#f59e0b"
          strokeWidth="3"
        />
      )}
      
      <rect
        x="0"
        y="0"
        width={NODE_WIDTH}
        height={NODE_HEIGHT}
        rx="12"
        fill={`url(#gradient-${member.id})`}
        stroke={isSelected ? "#f59e0b" : colors.border}
        strokeWidth={isSelected ? 3 : 2}
        filter={`url(#shadow-${member.id})`}
        opacity={colors.opacity}
      />
      
      <g transform={`translate(12, ${NODE_HEIGHT / 2})`}>
        <defs>
          <radialGradient id={`avatar-gradient-${member.id}`}>
            <stop offset="0%" stopColor={member.gender === "male" ? "#60a5fa" : "#f472b6"} />
            <stop offset="100%" stopColor={member.gender === "male" ? "#2563eb" : "#db2777"} />
          </radialGradient>
        </defs>
        
        <circle
          cx="0"
          cy="0"
          r="22"
          fill={`url(#avatar-gradient-${member.id})`}
          opacity="0.15"
        />
        <circle
          cx="0"
          cy="0"
          r="18"
          fill={`url(#avatar-gradient-${member.id})`}
        />
        
        <circle
          cx="0"
          cy="0"
          r="18"
          fill="none"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="1"
        />
        
        <text
          x="0"
          y="5"
          textAnchor="middle"
          fill="white"
          fontSize="14"
          fontWeight="bold"
          fontFamily="serif"
        >
          {member.name.charAt(0)}
        </text>
      </g>
      
      <g transform={`translate(50, 20)`}>
        <text
          x="0"
          y="0"
          fill={isInSelectedGeneration ? "#0f172a" : "#334155"}
          fontSize="14"
          fontWeight="bold"
          fontFamily="serif"
        >
          {member.name}
        </text>
        
        <text
          x="0"
          y="20"
          fill="#64748b"
          fontSize="11"
        >
          {getGenerationName(member.generation)} · {member.gender === "male" ? "男" : "女"}
        </text>
        
        {!member.isAlive && (
          <g>
            <circle
              cx="70"
              cy="-5"
              r="5"
              fill="#1e293b"
              opacity="0.8"
            />
            <text
              x="70"
              y="-1"
              textAnchor="middle"
              fill="white"
              fontSize="8"
              fontWeight="bold"
            >
              †
            </text>
          </g>
        )}
      </g>
      
      {isSelected && (
        <rect
          x="-2"
          y="-2"
          width={NODE_WIDTH + 4}
          height={NODE_HEIGHT + 4}
          rx="14"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="2"
          strokeDasharray="8 4"
          opacity="0.6"
        >
          <animate attributeName="stroke-dashoffset" values="0;24" dur="1s" repeatCount="indefinite" />
        </rect>
      )}
    </g>
  );
};

const MemberDetail: React.FC<{
  member: FamilyMember | null;
  onClose: () => void;
  getMember: (id: string) => FamilyMember | undefined;
}> = ({ member, onClose, getMember }) => {
  if (!member) return null;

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

  const father = member.fatherId ? getMember(member.fatherId) : undefined;
  const mother = member.motherId ? getMember(member.motherId) : undefined;
  const spouse = member.spouseId ? getMember(member.spouseId) : undefined;

  return (
    <div className="absolute right-4 top-4 w-80 bg-white rounded-2xl shadow-xl border border-gray-200 p-6 z-10">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-1 hover:bg-gray-100 rounded-lg transition-colors"
      >
        <ChevronRight className="w-5 h-5 text-gray-400 rotate-45" />
      </button>
      
      <div className="flex items-center space-x-4 mb-6">
        <div
          className={cn(
            "w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-xl",
            member.gender === "male" ? "bg-blue-500" : "bg-pink-500"
          )}
        >
          {member.name.charAt(0)}
        </div>
        <div>
          <h3 className="font-serif text-xl font-bold text-ink-800">{member.name}</h3>
          <p className="text-sm text-gray-500">
            {getGenerationName(member.generation)} · {member.gender === "male" ? "男" : "女"}
          </p>
        </div>
      </div>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between py-2 border-b border-gray-100">
          <span className="text-gray-500 text-sm">状态</span>
          <span className={cn(
            "px-2 py-1 rounded-full text-xs font-medium",
            member.isAlive ? "bg-jade-100 text-jade-800" : "bg-gray-100 text-gray-600"
          )}>
            {member.isAlive ? "在世" : "已故"}
          </span>
        </div>
        
        <div className="flex items-center justify-between py-2 border-b border-gray-100">
          <span className="text-gray-500 text-sm">年龄</span>
          <span className="font-medium text-ink-800">
            {getAge(member.birthDate, member.deathDate, member.isAlive)} 岁
          </span>
        </div>
        
        <div className="flex items-center justify-between py-2 border-b border-gray-100">
          <span className="text-gray-500 text-sm">出生日期</span>
          <span className="font-medium text-ink-800">{member.birthDate}</span>
        </div>
        
        {member.deathDate && (
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <span className="text-gray-500 text-sm">逝世日期</span>
            <span className="font-medium text-ink-800">{member.deathDate}</span>
          </div>
        )}
        
        {member.birthPlace && (
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <span className="text-gray-500 text-sm">出生地</span>
            <span className="font-medium text-ink-800">{member.birthPlace}</span>
          </div>
        )}
        
        {member.occupation && (
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <span className="text-gray-500 text-sm">职业</span>
            <span className="font-medium text-ink-800">{member.occupation}</span>
          </div>
        )}
        
        {father && (
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <span className="text-gray-500 text-sm">父亲</span>
            <span className="font-medium text-ink-800">{father.name}</span>
          </div>
        )}
        
        {mother && (
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <span className="text-gray-500 text-sm">母亲</span>
            <span className="font-medium text-ink-800">{mother.name}</span>
          </div>
        )}
        
        {spouse && (
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <span className="text-gray-500 text-sm">配偶</span>
            <span className="font-medium text-ink-800">{spouse.name}</span>
          </div>
        )}
        
        {member.description && (
          <div className="pt-2">
            <span className="text-gray-500 text-sm block mb-2">简介</span>
            <p className="text-gray-700 text-sm leading-relaxed">{member.description}</p>
          </div>
        )}
      </div>
    </div>
  );
};

const FamilyTree: React.FC = () => {
  const { members, getMember, getGenerations, getMembersByGeneration } = useFamilyContext();
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [layout, setLayout] = useState<TreeLayout | null>(null);
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(null);
  const [selectedGeneration, setSelectedGeneration] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [mouseDownPos, setMouseDownPos] = useState({ x: 0, y: 0 });
  const [clickedNodeId, setClickedNodeId] = useState<string | null>(null);
  
  const generations = getGenerations();
  const totalGenerations = generations.length;

  const calculateLayout = useCallback(() => {
    if (members.length === 0) {
      setLayout(null);
      return;
    }

    const g = new dagre.graphlib.Graph();
    g.setGraph({
      rankdir: "TB",
      ranksep: NODE_PADDING_Y,
      nodesep: NODE_PADDING_X,
      marginx: 50,
      marginy: 50,
    });
    g.setDefaultEdgeLabel(() => ({}));

    members.forEach((member) => {
      g.setNode(member.id, { width: NODE_WIDTH, height: NODE_HEIGHT });
    });

    members.forEach((member) => {
      if (member.fatherId && g.hasNode(member.fatherId)) {
        g.setEdge(member.fatherId, member.id);
      } else if (member.motherId && g.hasNode(member.motherId)) {
        g.setEdge(member.motherId, member.id);
      }
    });

    dagre.layout(g);

    const nodes = new Map<string, NodePosition>();
    g.nodes().forEach((id) => {
      const node = g.node(id);
      nodes.set(id, {
        x: node.x,
        y: node.y,
        width: node.width,
        height: node.height,
      });
    });

    const edges = g.edges().map((e) => ({ v: e.v, w: e.w }));
    const graph = g.graph();

    setLayout({
      nodes,
      edges,
      width: graph.width || 800,
      height: graph.height || 600,
    });
  }, [members]);

  useEffect(() => {
    calculateLayout();
  }, [calculateLayout]);

  const handleWheel = (e: React.WheelEvent) => {
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setScale((prev) => Math.max(0.3, Math.min(2, prev * delta)));
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setMouseDownPos({ x: e.clientX, y: e.clientY });
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    const moveDistance = Math.sqrt(
      Math.pow(e.clientX - mouseDownPos.x, 2) + 
      Math.pow(e.clientY - mouseDownPos.y, 2)
    );

    if (moveDistance < 5 && clickedNodeId) {
      const member = members.find((m) => m.id === clickedNodeId);
      if (member) {
        if (selectedMember?.id === member.id) {
          setSelectedMember(null);
        } else {
          setSelectedMember(member);
        }
      }
    }

    setIsDragging(false);
    setClickedNodeId(null);
  };

  const handleNodeMouseDown = (memberId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setClickedNodeId(memberId);
    setMouseDownPos({ x: e.clientX, y: e.clientY });
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleGenerationSelect = (gen: number) => {
    if (selectedGeneration === gen) {
      setSelectedGeneration(null);
      setSelectedMember(null);
    } else {
      setSelectedGeneration(gen);
      const genMembers = getMembersByGeneration(gen);
      if (genMembers.length > 0) {
        setSelectedMember(genMembers[0]);
      }
    }
  };

  const resetView = () => {
    setScale(1);
    setPan({ x: 0, y: 0 });
    setSelectedMember(null);
    setSelectedGeneration(null);
  };

  const getEdgePath = (from: NodePosition, to: NodePosition) => {
    const startX = from.x;
    const startY = from.y + NODE_HEIGHT / 2;
    const endX = to.x;
    const endY = to.y - NODE_HEIGHT / 2;
    
    const midY = (startY + endY) / 2;
    
    return `M ${startX} ${startY} C ${startX} ${midY}, ${endX} ${midY}, ${endX} ${endY}`;
  };

  if (!layout || members.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50 rounded-2xl">
        <div className="text-center">
          <TreePine className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h3 className="text-lg font-medium text-gray-600 mb-2">暂无族谱数据</h3>
          <p className="text-gray-400">请先添加家庭成员以查看族谱图</p>
        </div>
      </div>
    );
  }

  const containerHeight = Math.max(600, layout.height + 100);

  return (
    <div className="flex h-full min-h-[600px] bg-gray-50 rounded-2xl overflow-hidden">
      <GenerationRuler
        generations={generations}
        totalGenerations={totalGenerations}
        selectedGeneration={selectedGeneration}
        onSelect={handleGenerationSelect}
        height={containerHeight}
      />

      <div className="flex-1 relative" ref={containerRef}>
        <div className="absolute top-4 left-4 z-10 flex gap-2">
          <button
            onClick={() => setScale((s) => Math.min(2, s * 1.2))}
            className="p-2 bg-white rounded-lg shadow-md hover:bg-gray-50 transition-colors"
            title="放大"
          >
            <ZoomIn className="w-5 h-5 text-gray-600" />
          </button>
          <button
            onClick={() => setScale((s) => Math.max(0.3, s * 0.8))}
            className="p-2 bg-white rounded-lg shadow-md hover:bg-gray-50 transition-colors"
            title="缩小"
          >
            <ZoomOut className="w-5 h-5 text-gray-600" />
          </button>
          <button
            onClick={resetView}
            className="p-2 bg-white rounded-lg shadow-md hover:bg-gray-50 transition-colors"
            title="重置视图"
          >
            <RotateCcw className="w-5 h-5 text-gray-600" />
          </button>
          
          <div className="px-3 py-2 bg-white rounded-lg shadow-md text-sm text-gray-600">
            {Math.round(scale * 100)}%
          </div>
        </div>

        <div
          className="w-full h-full overflow-hidden cursor-grab active:cursor-grabbing"
          onWheel={handleWheel}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          <svg
            ref={svgRef}
            width={layout.width + 200}
            height={layout.height + 200}
            className="overflow-visible"
          >
            <defs>
              <linearGradient id="inkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0f172a" stopOpacity="0.05" />
                <stop offset="50%" stopColor="#334155" stopOpacity="0.03" />
                <stop offset="100%" stopColor="#0f172a" stopOpacity="0.05" />
              </linearGradient>
              
              <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                <feDropShadow dx="0" dy="4" stdDeviation="8" floodOpacity="0.15" />
              </filter>
            </defs>

            <g transform={`translate(${100 + pan.x}, ${100 + pan.y}) scale(${scale})`}>
              <rect
                x={-50}
                y={-50}
                width={layout.width + 100}
                height={layout.height + 100}
                fill="url(#inkGradient)"
                rx="16"
              />

              <g filter="url(#shadow)">
                {layout.edges.map((edge, index) => {
                  const fromNode = layout.nodes.get(edge.v);
                  const toNode = layout.nodes.get(edge.w);
                  
                  if (!fromNode || !toNode) return null;
                  
                  const fromMember = members.find((m) => m.id === edge.v);
                  const toMember = members.find((m) => m.id === edge.w);
                  
                  const isHighlighted =
                    (selectedMember?.id === edge.v || selectedMember?.id === edge.w) ||
                    (selectedGeneration !== null &&
                      fromMember?.generation === selectedGeneration &&
                      toMember?.generation === selectedGeneration + 1);

                  return (
                    <g key={index}>
                      <path
                        d={getEdgePath(fromNode, toNode)}
                        fill="none"
                        stroke={isHighlighted ? "#f59e0b" : "#cbd5e1"}
                        strokeWidth={isHighlighted ? 3 : 2}
                        strokeLinecap="round"
                        opacity={isHighlighted ? 1 : 0.6}
                      />
                      
                      <path
                        d={getEdgePath(fromNode, toNode)}
                        fill="none"
                        stroke={isHighlighted ? "#f59e0b" : "#64748b"}
                        strokeWidth={isHighlighted ? 6 : 4}
                        strokeLinecap="round"
                        strokeDasharray="0 1000"
                        className="transition-all duration-500"
                      />
                    </g>
                  );
                })}
              </g>

              {members.map((member) => {
                const position = layout.nodes.get(member.id);
                if (!position) return null;

                const isInSelectedGeneration =
                  selectedGeneration === null || member.generation === selectedGeneration;
                const isSelected = selectedMember?.id === member.id;

                return (
                  <g
                    key={member.id}
                    opacity={isInSelectedGeneration ? 1 : 0.3}
                    className="transition-opacity duration-300"
                  >
                    <TreeNode
                      member={member}
                      position={position}
                      totalGenerations={totalGenerations}
                      isSelected={isSelected}
                      isInSelectedGeneration={isInSelectedGeneration}
                      onMouseDown={handleNodeMouseDown}
                      scale={scale}
                    />
                  </g>
                );
              })}
            </g>
          </svg>
        </div>

        <MemberDetail
          member={selectedMember}
          onClose={() => setSelectedMember(null)}
          getMember={getMember}
        />
      </div>
    </div>
  );
};

export default FamilyTree;
