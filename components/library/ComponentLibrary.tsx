'use client'

import React, { useState } from 'react'
import { Search, Square, Circle, Type, Image, Layers, ToggleLeft, Calendar, ChevronRight } from 'lucide-react'

export interface ComponentItem {
  id: string
  name: string
  category: string
  icon: React.ReactNode
  defaultCode: string
  preview?: React.ReactNode
}

const componentLibrary: ComponentItem[] = [
  {
    id: 'button',
    name: 'Button',
    category: 'Basic',
    icon: <Square className="w-4 h-4" />,
    defaultCode: `<button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
  Click me
</button>`,
    preview: <button className="px-2 py-1 bg-blue-500 text-white rounded text-xs">Button</button>
  },
  {
    id: 'input',
    name: 'Input',
    category: 'Basic',
    icon: <Type className="w-4 h-4" />,
    defaultCode: `<input 
  type="text" 
  placeholder="Enter text..." 
  className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
/>`,
    preview: <input className="px-2 py-1 border rounded text-xs w-20" placeholder="Input" />
  },
  {
    id: 'card',
    name: 'Card',
    category: 'Layout',
    icon: <Layers className="w-4 h-4" />,
    defaultCode: `<div className="p-6 bg-white rounded-lg shadow-md">
  <h3 className="text-lg font-semibold mb-2">Card Title</h3>
  <p className="text-gray-600">Card content goes here</p>
</div>`,
    preview: <div className="p-2 bg-white rounded shadow text-xs">Card</div>
  },
  {
    id: 'toggle',
    name: 'Toggle',
    category: 'Basic',
    icon: <ToggleLeft className="w-4 h-4" />,
    defaultCode: `<label className="relative inline-flex items-center cursor-pointer">
  <input type="checkbox" className="sr-only peer" />
  <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
</label>`,
    preview: <div className="w-8 h-4 bg-gray-300 rounded-full" />
  },
  {
    id: 'image',
    name: 'Image',
    category: 'Media',
    icon: <Image className="w-4 h-4" />,
    defaultCode: `<img 
  src="https://via.placeholder.com/300x200" 
  alt="Placeholder" 
  className="rounded-lg shadow-md w-full h-auto"
/>`,
    preview: <div className="w-12 h-8 bg-gray-200 rounded" />
  },
  {
    id: 'datepicker',
    name: 'Date Picker',
    category: 'Form',
    icon: <Calendar className="w-4 h-4" />,
    defaultCode: `<input 
  type="date" 
  className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
/>`,
    preview: <div className="px-2 py-1 border rounded text-xs flex items-center gap-1">
      <Calendar size={10} /> Date
    </div>
  }
]

interface ComponentLibraryProps {
  onComponentSelect: (component: ComponentItem) => void
}

export default function ComponentLibrary({ onComponentSelect }: ComponentLibraryProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', ...Array.from(new Set(componentLibrary.map(c => c.category)))]
  
  const filteredComponents = componentLibrary.filter(component => {
    const matchesSearch = component.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || component.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="h-full flex flex-col bg-gray-50 dark:bg-gray-900">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Components</h2>
        
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search components..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-1 text-xs rounded-full transition-colors ${
                selectedCategory === category
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-2 gap-3">
          {filteredComponents.map(component => (
            <div
              key={component.id}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData('component', JSON.stringify(component))
              }}
              onClick={() => onComponentSelect(component)}
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-3 cursor-move hover:shadow-md transition-shadow group"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="text-gray-600 dark:text-gray-400">
                  {component.icon}
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {component.name}
                </span>
                <ChevronRight className="w-3 h-3 ml-auto text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              {component.preview && (
                <div className="flex justify-center items-center h-12 bg-gray-50 dark:bg-gray-900 rounded">
                  {component.preview}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}