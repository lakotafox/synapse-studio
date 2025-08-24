'use client'

import React from 'react'
import { X } from 'lucide-react'

export interface FileTab {
  id: string
  name: string
  content: string
  language: string
}

interface FileTabsProps {
  tabs: FileTab[]
  activeTabId: string
  onTabClick: (tabId: string) => void
  onTabClose: (tabId: string) => void
  onTabAdd?: () => void
}

export default function FileTabs({
  tabs,
  activeTabId,
  onTabClick,
  onTabClose,
  onTabAdd
}: FileTabsProps) {
  return (
    <div className="flex items-center bg-gray-900 border-b border-gray-700">
      <div className="flex-1 flex items-center overflow-x-auto">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={`
              flex items-center gap-2 px-4 py-2 cursor-pointer
              border-r border-gray-700 min-w-max
              ${activeTabId === tab.id 
                ? 'bg-gray-800 text-white' 
                : 'bg-gray-900 text-gray-400 hover:bg-gray-800'
              }
            `}
            onClick={() => onTabClick(tab.id)}
          >
            <span className="text-sm">{tab.name}</span>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onTabClose(tab.id)
              }}
              className="hover:bg-gray-700 rounded p-0.5"
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
      {onTabAdd && (
        <button
          onClick={onTabAdd}
          className="px-3 py-2 text-gray-400 hover:bg-gray-800"
        >
          +
        </button>
      )}
    </div>
  )
}