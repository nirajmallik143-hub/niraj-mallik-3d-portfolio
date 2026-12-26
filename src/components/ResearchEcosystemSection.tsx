import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  ECOSYSTEM_NODES,
  RESEARCH_INTERESTS,
  VERIFIED_LINKS,
} from '../data/portfolioData';

export const ResearchEcosystemSection: React.FC = () => {
  const [activeNodeId, setActiveNodeId] = useState<string>(ECOSYSTEM_NODES[0].id);
  const activeNode =
    ECOSYSTEM_NODES.find((node) => node.id === activeNodeId) ?? ECOSYSTEM_NODES[0];

  return (
    <section
      id="ecosystem"
      className="border-b border-white/10 bg-[#0F0F15] px-5 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-[1380px]">
        {/* Research & Innovation */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.06em] text-[#8B5CF6]">
              Research &amp; Innovation
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#F4F4F6]">
              Technical inquiry, clearly labeled.
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm leading-relaxed text-[#A4A4B2]">
            Active studies, experimental concepts, and planned research areas are distinguished transparently — no fabricated publications or benchmarks.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-0 border-t border-white/12 md:grid-cols-2">
          {RESEARCH_INTERESTS.map((item) => (
            <article
              key={item.id}
              className="border-b border-white/12 py-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#9A9AA8]">
                <span className="font-medium text-[#D4D4DF]">{item.area}</span>
                <span className="font-mono-data text-[#A78BFA]">{item.classification}</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-medium text-[#F4F4F6]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A4A4B2]">
                {item.summary}
              </p>
            </article>
          ))}
        </div>

        {/* Mallik Group Ecosystem Interactive Network */}
        <div className="mt-24 border-t border-white/12 pt-16">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.06em] text-[#60A5FA]">
                Mallik Group Ecosystem
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#F4F4F6]">
                Seven domains orbiting one humanity-first mission.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={VERIFIED_LINKS.mallikGroupSite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#3B82F6] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB]"
              >
                Mallik Group Website
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={VERIFIED_LINKS.mallikGroupGithub}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-white/18 px-5 text-xs font-medium text-[#F4F4F6] transition-colors hover:bg-white/5"
              >
                GitHub Organization
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Interactive SVG Network Visualization */}
            <div className="overflow-hidden rounded-3xl border border-white/12 bg-[#090A10] p-4 lg:col-span-8">
              <svg
                viewBox="0 0 1000 620"
                role="img"
                aria-label="Interactive Mallik Group ecosystem diagram connecting AI research, education, software development, agriculture, sustainability, community, and global innovation"
                className="h-auto w-full"
              >
                <defs>
                  <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="rgba(59,130,246,0.3)" />
                    <stop offset="100%" stopColor="rgba(59,130,246,0)" />
                  </radialGradient>
                </defs>

                {/* Orbital guide rings */}
                <circle cx="500" cy="310" r="145" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                <circle cx="500" cy="310" r="260" fill="none" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 6" strokeWidth="1" />
                <circle cx="500" cy="310" r="160" fill="url(#coreGlow)" />

                {/* Connection spokes */}
                {ECOSYSTEM_NODES.map((node) => {
                  const isActive = node.id === activeNodeId;
                  return (
                    <line
                      key={`line-${node.id}`}
                      x1="500"
                      y1="310"
                      x2={node.x}
                      y2={node.y}
                      stroke={isActive ? '#60A5FA' : 'rgba(255,255,255,0.16)'}
                      strokeWidth={isActive ? 2.4 : 1.2}
                    />
                  );
                })}

                {/* Central Node: Mallik Group */}
                <g>
                  <circle cx="500" cy="310" r="68" fill="#111524" stroke="#3B82F6" strokeWidth="2" />
                  <text
                    x="500"
                    y="305"
                    textAnchor="middle"
                    fill="#F4F4F6"
                    fontFamily="Archivo, sans-serif"
                    fontWeight="600"
                    fontSize="16"
                  >
                    Mallik Group
                  </text>
                  <text
                    x="500"
                    y="328"
                    textAnchor="middle"
                    fill="#93C5FD"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="11"
                  >
                    CENTRAL NODE
                  </text>
                </g>

                {/* Satellite Interactive Nodes */}
                {ECOSYSTEM_NODES.map((node) => {
                  const isActive = node.id === activeNodeId;
                  return (
                    <g
                      key={node.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${node.label}`}
                      onClick={() => setActiveNodeId(node.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveNodeId(node.id);
                        }
                      }}
                      className="cursor-pointer outline-none"
                    >
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isActive ? 46 : 38}
                        fill={isActive ? '#17223B' : '#12131B'}
                        stroke={isActive ? '#60A5FA' : 'rgba(255,255,255,0.22)'}
                        strokeWidth={isActive ? 2 : 1.2}
                      />
                      <text
                        x={node.x}
                        y={node.y + 4}
                        textAnchor="middle"
                        fill={isActive ? '#FFFFFF' : '#D4D4DF'}
                        fontFamily="Plus Jakarta Sans, sans-serif"
                        fontWeight="600"
                        fontSize="12"
                      >
                        {node.label.length > 14 ? node.label.split(' ')[0] : node.label}
                      </text>
                      {node.label.length > 14 && (
                        <text
                          x={node.x}
                          y={node.y + 19}
                          textAnchor="middle"
                          fill={isActive ? '#FFFFFF' : '#D4D4DF'}
                          fontFamily="Plus Jakarta Sans, sans-serif"
                          fontWeight="600"
                          fontSize="12"
                        >
                          {node.label.split(' ').slice(1).join(' ')}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Node Details Panel */}
            <div className="flex flex-col justify-between rounded-3xl border border-white/12 bg-[#0B0C12] p-6 lg:col-span-4">
              <div>
                <p className="text-xs text-[#60A5FA]">{activeNode.role}</p>
                <h3 className="mt-2 font-display text-3xl font-semibold text-white">
                  {activeNode.label}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#B4B4C2]">
                  {activeNode.description}
                </p>

                {activeNode.link && (
                  <a
                    href={activeNode.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#3B82F6]/50 px-5 text-xs font-medium text-[#93C5FD] transition-colors hover:bg-[#3B82F6]/15 hover:text-white"
                  >
                    {activeNode.linkLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>

              <div className="mt-8 border-t border-white/10 pt-5">
                <p className="text-xs text-[#8E8E9E]">Select a connected domain</p>
                <div className="mt-3 grid grid-cols-2 gap-1.5">
                  {ECOSYSTEM_NODES.map((node) => {
                    const active = node.id === activeNodeId;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setActiveNodeId(node.id)}
                        className={`min-h-[38px] rounded-lg px-2.5 text-left text-xs font-medium transition-colors ${
                          active
                            ? 'bg-[#3B82F6]/20 text-white'
                            : 'text-[#9A9AA8] hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        {node.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
