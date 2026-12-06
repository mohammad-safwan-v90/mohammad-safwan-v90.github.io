import React from 'react';

interface ProjectDiagramProps {
  type: 'rdrs-pipeline' | 'nexora-topology';
}

export const ProjectDiagram: React.FC<ProjectDiagramProps> = ({ type }) => {
  if (type === 'rdrs-pipeline') {
    return (
      <div className="rounded-xl border border-[#24334D] bg-[#080D18] p-4">
        <div className="mb-2 flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
          <span>Architecture Schematic</span>
          <span className="text-[#22D3EE]">Detection Pipeline</span>
        </div>
        <svg
          viewBox="0 0 560 150"
          className="w-full h-auto"
          role="img"
          aria-label="RDRS detection architecture from Watchdog file monitor through SHA-256 and entropy analysis to SQLite alerts and report exports"
        >
          {/* Connectors */}
          <line x1="122" y1="72" x2="148" y2="72" stroke="#3B82F6" strokeWidth="1.5" />
          <line x1="274" y1="72" x2="300" y2="72" stroke="#22D3EE" strokeWidth="1.5" />
          <line x1="426" y1="72" x2="452" y2="72" stroke="#22C55E" strokeWidth="1.5" />

          {/* Node 1 */}
          <rect x="8" y="34" width="114" height="76" rx="8" fill="#111D32" stroke="#24334D" />
          <text x="65" y="60" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            File Monitor
          </text>
          <text x="65" y="77" textAnchor="middle" fill="#22D3EE" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Python Watchdog
          </text>
          <text x="65" y="92" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="Plus Jakarta Sans, sans-serif">
            FS Events
          </text>

          {/* Node 2 */}
          <rect x="148" y="34" width="126" height="76" rx="8" fill="#111D32" stroke="#3B82F6" strokeOpacity="0.7" />
          <text x="211" y="60" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Analysis Engine
          </text>
          <text x="211" y="77" textAnchor="middle" fill="#22D3EE" fontSize="9" fontFamily="JetBrains Mono, monospace">
            SHA-256 · Entropy
          </text>
          <text x="211" y="92" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="Plus Jakarta Sans, sans-serif">
            Threat Scoring
          </text>

          {/* Node 3 */}
          <rect x="300" y="34" width="126" height="76" rx="8" fill="#111D32" stroke="#22D3EE" strokeOpacity="0.7" />
          <text x="363" y="60" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            State &amp; Alerts
          </text>
          <text x="363" y="77" textAnchor="middle" fill="#22D3EE" fontSize="9" fontFamily="JetBrains Mono, monospace">
            SQLite · REST API
          </text>
          <text x="363" y="92" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="Plus Jakarta Sans, sans-serif">
            Sim Deduplication
          </text>

          {/* Node 4 */}
          <rect x="452" y="34" width="100" height="76" rx="8" fill="#111D32" stroke="#22C55E" strokeOpacity="0.6" />
          <text x="502" y="60" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            SOC Output
          </text>
          <text x="502" y="77" textAnchor="middle" fill="#22C55E" fontSize="9" fontFamily="JetBrains Mono, monospace">
            CSV · JSON · HTML
          </text>
          <text x="502" y="92" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="Plus Jakarta Sans, sans-serif">
            Sim Evidence
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#24334D] bg-[#080D18] p-4">
      <div className="mb-2 flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
        <span>Planned Lab Topology</span>
        <span className="text-[#F59E0B]">nexora.local (In Progress)</span>
      </div>
      <svg
        viewBox="0 0 560 150"
        className="w-full h-auto"
        role="img"
        aria-label="Planned Nexora Systems topology showing isolated Domain Controller nexora.local, attacker VM, workstation, and separate React documentation companion"
      >
        {/* Lab boundary box */}
        <rect
          x="8"
          y="10"
          width="366"
          height="130"
          rx="10"
          fill="#0D1628"
          stroke="#24334D"
          strokeDasharray="4 4"
        />
        <text x="22" y="28" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">
          Isolated Virtual Lab (Planned)
        </text>

        {/* Connections */}
        <line x1="126" y1="86" x2="152" y2="86" stroke="#F59E0B" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="3 3" />
        <line x1="252" y1="86" x2="274" y2="86" stroke="#3B82F6" strokeOpacity="0.7" strokeWidth="1.5" />

        {/* Attacker VM */}
        <rect x="20" y="48" width="106" height="72" rx="7" fill="#111D32" stroke="#F59E0B" strokeOpacity="0.55" />
        <text x="73" y="75" textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          Assessment VM
        </text>
        <text x="73" y="92" textAnchor="middle" fill="#F59E0B" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          Planned Scenarios
        </text>

        {/* Domain Controller */}
        <rect x="152" y="48" width="100" height="72" rx="7" fill="#111D32" stroke="#3B82F6" strokeOpacity="0.7" />
        <text x="202" y="75" textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          AD Domain
        </text>
        <text x="202" y="92" textAnchor="middle" fill="#22D3EE" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          nexora.local
        </text>

        {/* Workstation */}
        <rect x="274" y="48" width="88" height="72" rx="7" fill="#111D32" stroke="#24334D" />
        <text x="318" y="75" textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          Workstation
        </text>
        <text x="318" y="92" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          AD Joined
        </text>

        {/* Separate Companion App */}
        <rect x="394" y="24" width="158" height="104" rx="10" fill="#111D32" stroke="#22D3EE" strokeOpacity="0.55" />
        <text x="473" y="54" textAnchor="middle" fill="#22D3EE" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          Companion App
        </text>
        <text x="473" y="74" textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          React + TypeScript
        </text>
        <text x="473" y="93" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="Plus Jakarta Sans, sans-serif">
          Docs, Evidence &amp;
        </text>
        <text x="473" y="106" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="Plus Jakarta Sans, sans-serif">
          MITRE Planning UI
        </text>
      </svg>
    </div>
  );
};
