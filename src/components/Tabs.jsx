import { useState } from "react";

export default function Tabs({ tabs }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="tabs-header">
        {tabs.map((tab, i) => (
          <div
            key={i}
            className={`tab ${active === i ? "active" : ""}`}
            onClick={() => setActive(i)}
          >
            {tab.label}
          </div>
        ))}
      </div>

      <div className="tab-content">
        {tabs[active]?.content}
      </div>
    </div>
  );
}