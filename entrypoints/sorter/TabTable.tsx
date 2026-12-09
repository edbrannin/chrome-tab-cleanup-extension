import { useState } from "react";
import type { FC } from "react";

import './TabTable.css'
import type { TabCallback, TabResult } from "./types";

type TabTableProps = {
    tabs: TabResult[];
    onCloseTab: TabCallback;
    onOpenTab: TabCallback;
}

const filterTab = (tab: TabResult, text: string) => {
    const q = text?.toLowerCase();
    if (tab.title?.toLowerCase().includes(q)) {
        return true;
    }
    if (tab.url?.toLowerCase().includes(q)) {
        return true;
    }
    return false;
}

const TabTable: FC<TabTableProps> = ({ tabs, onCloseTab, onOpenTab }) => {
  const [filterText, setFilterText] = useState("");

  const visibleTabs = tabs.filter((tab) => filterTab(tab, filterText));
  return (
    <div>
      <div>
        {visibleTabs.length !== tabs.length && `${visibleTabs.length} /`}
        {tabs.length} tabs in {tabs[tabs.length - 1]?.window} windows
      </div>
      <div>
        Filter:
        <input
          type="text"
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
        ></input>
      </div>
      <table>
        <thead>
          <tr>
            <th>Window</th>
            <th>Open</th>
            <th className="title">Title</th>
            <th className="url">URL</th>
            <th>Discarded?</th>
            <th>Last Accessed</th>
            {/* <th>Dirty?</th> */}
          </tr>
        </thead>
        <tbody>
          {visibleTabs
            .map((tab, i) => (
              <tr key={tab.id} className={tab.window !== visibleTabs[i-1]?.window && 'new-window' || ''}>
                <td>{tab.window}</td>
                <td>
                  <button onClick={() => onOpenTab(tab)}>Open</button>
                </td>
                <td className="title">{tab.title}</td>
                <td className="url">
                  {tab.isCleanLink ? (
                    tab.url
                  ) : (
                    <details name="Full URL">
                      <summary>{tab.cleanedLink}</summary>
                      {tab.url}
                    </details>
                  )}
                </td>
                <td>{tab.isDiscarded && "discarded"}</td>
                <td>{tab.lastAccessed}</td>
                {/* <td>{tab.dirty}</td> */}
                <td>
                  <button onClick={() => onCloseTab(tab)}>Close</button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default TabTable;
