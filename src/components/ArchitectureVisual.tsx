import { Bot, Check, Database, MessageCircle, Workflow } from "lucide-react";

export default function ArchitectureVisual() {
  return (
    <div className="architecture" aria-label="Illustrative AI agent architecture">
      <div className="architecture-topline">
        <span>REFERENCE ARCHITECTURE</span>
        <span className="live-dot">SYSTEM DESIGN</span>
      </div>
      <div className="arch-node request-node">
        <span className="arch-icon"><MessageCircle size={17} /></span>
        <div><b>Business request</b><small>Input · Context · Intent</small></div>
        <span className="node-index">01</span>
      </div>
      <div className="arch-connector"><span /></div>
      <div className="arch-node agent-node">
        <span className="arch-icon accent-icon"><Bot size={19} /></span>
        <div><b>AI agent</b><small>Reasoning · Tool selection · State</small></div>
        <span className="node-index">02</span>
      </div>
      <div className="arch-connector"><span /></div>
      <div className="arch-branches">
        <div className="arch-node branch-node">
          <Database size={17} /><div><b>Data</b><small>Approved retrieval</small></div>
        </div>
        <div className="arch-node branch-node">
          <Workflow size={17} /><div><b>Tools & APIs</b><small>Controlled actions</small></div>
        </div>
      </div>
      <div className="arch-connector"><span /></div>
      <div className="arch-node outcome-node">
        <span className="outcome-check"><Check size={15} /></span>
        <div><b>Validated outcome</b><small>Backend rules still apply</small></div>
      </div>
      <p className="architecture-note">Conceptual illustration — implementation varies by project.</p>
    </div>
  );
}
