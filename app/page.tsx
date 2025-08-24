'use client'

import { useState } from 'react'
import EditorPanel from '@/components/editor/EditorPanel'
import ComponentLibrary, { ComponentItem } from '@/components/library/ComponentLibrary'
import ChatPanel from '@/components/chat/ChatPanel'

export default function Home() {
  const [selectedComponent, setSelectedComponent] = useState<ComponentItem | null>(null)

  const handleComponentSelect = (component: ComponentItem) => {
    setSelectedComponent(component)
  }

  const handleCodeGenerated = (code: string) => {
    // This will be connected to the editor in the full integration
    console.log('Generated code:', code)
  }

  return (
    <div className="h-screen flex bg-gray-900 overflow-hidden">
      {/* Component Library - Left Panel */}
      <div className="w-64 border-r border-gray-700">
        <ComponentLibrary onComponentSelect={handleComponentSelect} />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Editor - Top */}
        <div className="flex-1 min-h-0">
          <EditorPanel />
        </div>
      </div>

      {/* Chat Panel - Right */}
      <div className="w-96 border-l border-gray-700">
        <ChatPanel 
          selectedComponent={selectedComponent}
          onCodeGenerated={handleCodeGenerated}
        />
      </div>
    </div>
  )
}
