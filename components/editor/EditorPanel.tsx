'use client'

import React, { useState } from 'react'
import MonacoEditor from './MonacoEditor'
import FileTabs, { FileTab } from './FileTabs'

export default function EditorPanel() {
  const [tabs, setTabs] = useState<FileTab[]>([
    {
      id: '1',
      name: 'App.tsx',
      content: `import React from 'react'

function App() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Hello Synapse Studio!</h1>
    </div>
  )
}

export default App`,
      language: 'typescript'
    }
  ])
  const [activeTabId, setActiveTabId] = useState('1')

  const activeTab = tabs.find(tab => tab.id === activeTabId)

  const handleTabChange = (tabId: string) => {
    setActiveTabId(tabId)
  }

  const handleTabClose = (tabId: string) => {
    if (tabs.length === 1) return
    
    const tabIndex = tabs.findIndex(tab => tab.id === tabId)
    const newTabs = tabs.filter(tab => tab.id !== tabId)
    setTabs(newTabs)
    
    if (activeTabId === tabId) {
      const newActiveTab = newTabs[Math.max(0, tabIndex - 1)]
      setActiveTabId(newActiveTab.id)
    }
  }

  const handleContentChange = (value: string | undefined) => {
    if (!value || !activeTab) return
    
    setTabs(tabs.map(tab => 
      tab.id === activeTabId 
        ? { ...tab, content: value }
        : tab
    ))
  }

  const handleAddTab = () => {
    const newTab: FileTab = {
      id: Date.now().toString(),
      name: `NewFile${tabs.length + 1}.tsx`,
      content: '// New file\n',
      language: 'typescript'
    }
    setTabs([...tabs, newTab])
    setActiveTabId(newTab.id)
  }

  return (
    <div className="h-full flex flex-col bg-gray-900">
      <FileTabs
        tabs={tabs}
        activeTabId={activeTabId}
        onTabClick={handleTabChange}
        onTabClose={handleTabClose}
        onTabAdd={handleAddTab}
      />
      <div className="flex-1 min-h-0">
        {activeTab && (
          <MonacoEditor
            value={activeTab.content}
            onChange={handleContentChange}
            language={activeTab.language}
            theme="vs-dark"
          />
        )}
      </div>
    </div>
  )
}