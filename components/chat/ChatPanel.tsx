'use client'

import React, { useState, useRef, useEffect } from 'react'
import ChatMessage, { Message } from './ChatMessage'
import ChatInput from './ChatInput'
import { ComponentItem } from '../library/ComponentLibrary'

interface ChatPanelProps {
  selectedComponent?: ComponentItem | null
  onCodeGenerated?: (code: string) => void
}

export default function ChatPanel({ selectedComponent, onCodeGenerated }: ChatPanelProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hi! I\'m your AI assistant. I can help you create and modify UI components. Try dragging a component from the library or describe what you want to build!',
      timestamp: new Date()
    }
  ])
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (selectedComponent) {
      const message: Message = {
        id: Date.now().toString(),
        role: 'user',
        content: `I've selected the ${selectedComponent.name} component. Can you help me customize it?`,
        timestamp: new Date()
      }
      handleSendMessage(message.content)
    }
  }, [selectedComponent])

  const handleSendMessage = async (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setIsLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: generateAIResponse(content, selectedComponent),
        timestamp: new Date(),
        codeSnippet: generateCodeSnippet(content, selectedComponent)
      }

      setMessages(prev => [...prev, aiResponse])
      setIsLoading(false)

      if (aiResponse.codeSnippet && onCodeGenerated) {
        onCodeGenerated(aiResponse.codeSnippet)
      }
    }, 1000)
  }

  const generateAIResponse = (userMessage: string, component?: ComponentItem | null): string => {
    const lowerMessage = userMessage.toLowerCase()

    if (component && lowerMessage.includes('customize')) {
      return `I'll help you customize the ${component.name} component. Here's an enhanced version with more styling options and interactivity:`
    }

    if (lowerMessage.includes('button') && lowerMessage.includes('red')) {
      return "I've created a red button with hover effects for you. The button uses Tailwind classes for styling and includes a smooth transition effect."
    }

    if (lowerMessage.includes('form')) {
      return "Here's a form component with input fields and validation. You can customize the fields and styling as needed."
    }

    if (lowerMessage.includes('modal')) {
      return "I've created a modal component with open/close functionality. It includes a backdrop and smooth animations."
    }

    return "I understand you want to create a component. Could you provide more details about what you'd like to build? For example, the type of component, its functionality, or styling preferences."
  }

  const generateCodeSnippet = (userMessage: string, component?: ComponentItem | null): string | undefined => {
    const lowerMessage = userMessage.toLowerCase()

    if (component && lowerMessage.includes('customize')) {
      return component.defaultCode.replace(
        'bg-blue-500',
        'bg-gradient-to-r from-blue-500 to-purple-600'
      ).replace(
        'hover:bg-blue-600',
        'hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200'
      )
    }

    if (lowerMessage.includes('button') && lowerMessage.includes('red')) {
      return `<button className="px-6 py-3 bg-red-500 text-white font-semibold rounded-lg shadow-md hover:bg-red-600 transform hover:scale-105 transition-all duration-200">
  Click Me
</button>`
    }

    if (lowerMessage.includes('form')) {
      return `<form className="space-y-4 p-6 bg-white rounded-lg shadow-md">
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">
      Name
    </label>
    <input
      type="text"
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      placeholder="Enter your name"
    />
  </div>
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">
      Email
    </label>
    <input
      type="email"
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      placeholder="Enter your email"
    />
  </div>
  <button
    type="submit"
    className="w-full px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
  >
    Submit
  </button>
</form>`
    }

    return undefined
  }

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900">
      <div className="flex-1 overflow-y-auto">
        {messages.map(message => (
          <ChatMessage key={message.id} message={message} />
        ))}
        {isLoading && (
          <div className="flex gap-3 p-4 bg-gray-50 dark:bg-gray-800/50">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            </div>
            <div className="flex-1">
              <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded animate-pulse w-24" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <ChatInput
        onSendMessage={handleSendMessage}
        disabled={isLoading}
      />
    </div>
  )
}