'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import SectionWrapper, { itemVariants } from '@/components/ui/SectionWrapper';
import { skills } from '@/lib/constants';

interface Node {
  x: number;
  y: number;
  skill: (typeof skills)[0];
  vx: number;
  vy: number;
}

const categoryColors: Record<string, string> = {
  language: '#3b82f6',
  tool: '#06b6d4',
  cloud: '#8b5cf6',
  concept: '#14b8a6',
};

const categoryLabels: Record<string, string> = {
  language: 'Languages',
  tool: 'Tools',
  cloud: 'Cloud',
  concept: 'Concepts',
};

export default function Skills() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [nodes, setNodes] = useState<Node[]>([]);
  const nodesRef = useRef<Node[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animRef = useRef<number>(0);

  const initNodes = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = canvas.width;
    const h = canvas.height;

    const newNodes: Node[] = skills.map((skill, i) => {
      const angle = (i / skills.length) * Math.PI * 2;
      const radius = Math.min(w, h) * 0.3;
      return {
        x: w / 2 + Math.cos(angle) * radius + (Math.random() - 0.5) * 60,
        y: h / 2 + Math.sin(angle) * radius + (Math.random() - 0.5) * 60,
        skill,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
      };
    });

    nodesRef.current = newNodes;
    setNodes(newNodes);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
      initNodes();
    };

    resize();
    window.addEventListener('resize', resize);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    canvas.addEventListener('mousemove', handleMouseMove);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const animate = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const nodeList = nodesRef.current;

      // Update positions
      nodeList.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;

        // Boundary bounce
        if (node.x < 50 || node.x > w - 50) node.vx *= -1;
        if (node.y < 50 || node.y > h - 50) node.vy *= -1;

        // Mouse attraction
        const dx = mouseRef.current.x - node.x;
        const dy = mouseRef.current.y - node.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200 && dist > 0) {
          node.vx += (dx / dist) * 0.02;
          node.vy += (dy / dist) * 0.02;
        }

        // Damping
        node.vx *= 0.99;
        node.vy *= 0.99;
      });

      // Draw connections
      for (let i = 0; i < nodeList.length; i++) {
        for (let j = i + 1; j < nodeList.length; j++) {
          const dx = nodeList[i].x - nodeList[j].x;
          const dy = nodeList[i].y - nodeList[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 200) {
            const opacity = (1 - dist / 200) * 0.3;
            const isHovered =
              hoveredSkill === nodeList[i].skill.name ||
              hoveredSkill === nodeList[j].skill.name;

            ctx.beginPath();
            ctx.moveTo(nodeList[i].x, nodeList[i].y);
            ctx.lineTo(nodeList[j].x, nodeList[j].y);
            ctx.strokeStyle = isHovered
              ? `rgba(139, 92, 246, ${opacity * 2})`
              : `rgba(100, 116, 139, ${opacity})`;
            ctx.lineWidth = isHovered ? 1.5 : 0.5;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      nodeList.forEach((node) => {
        const isHovered = hoveredSkill === node.skill.name;
        const color = categoryColors[node.skill.category];
        const radius = isHovered ? 28 : 22;

        // Glow
        if (isHovered) {
          const gradient = ctx.createRadialGradient(
            node.x, node.y, 0,
            node.x, node.y, radius * 2
          );
          gradient.addColorStop(0, color + '40');
          gradient.addColorStop(1, 'transparent');
          ctx.beginPath();
          ctx.arc(node.x, node.y, radius * 2, 0, Math.PI * 2);
          ctx.fillStyle = gradient;
          ctx.fill();
        }

        // Node circle
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = isHovered ? color + '30' : 'rgba(255,255,255,0.03)';
        ctx.fill();
        ctx.strokeStyle = isHovered ? color : 'rgba(255,255,255,0.08)';
        ctx.lineWidth = isHovered ? 2 : 1;
        ctx.stroke();

        // Label
        ctx.fillStyle = isHovered ? '#f0f0f5' : '#8a8f9e';
        ctx.font = `${isHovered ? '13' : '11'}px Inter, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(node.skill.name, node.x, node.y);
      });

      animRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animRef.current);
    };
  }, [hoveredSkill, initNodes]);

  return (
    <SectionWrapper id="skills">
      <motion.span
        variants={itemVariants}
        className="text-sm font-medium text-accent-purple uppercase tracking-widest mb-4 block"
      >
        Technical Skills
      </motion.span>
      <motion.h2 variants={itemVariants} className="section-title mb-4">
        My <span className="gradient-text">neural</span> skill graph
      </motion.h2>
      <motion.p variants={itemVariants} className="section-subtitle mb-12">
        An interactive visualization of my technical expertise. Hover over nodes to explore connections.
      </motion.p>

      {/* Neural graph canvas */}
      <motion.div
        variants={itemVariants}
        className="relative w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden glass"
      >
        <canvas ref={canvasRef} className="w-full h-full cursor-crosshair" />
      </motion.div>

      {/* Category legend */}
      <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-6 mt-8">
        {Object.entries(categoryLabels).map(([key, label]) => (
          <div key={key} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ background: categoryColors[key] }}
            />
            <span className="text-sm text-text-secondary">{label}</span>
          </div>
        ))}
      </motion.div>

      {/* Skill list fallback / detail */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-10">
        {skills.map((skill) => (
          <button
            key={skill.name}
            className="glass rounded-xl p-4 text-center hover:bg-bg-glass-hover transition-all duration-200 cursor-pointer group"
            onMouseEnter={() => setHoveredSkill(skill.name)}
            onMouseLeave={() => setHoveredSkill(null)}
          >
            <div className="text-lg font-semibold text-text-primary group-hover:text-accent-blue transition-colors">
              {skill.name}
            </div>
            <div className="mt-2 w-full bg-bg-tertiary rounded-full h-1.5">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${skill.level}%`,
                  background: categoryColors[skill.category],
                }}
              />
            </div>
          </button>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
