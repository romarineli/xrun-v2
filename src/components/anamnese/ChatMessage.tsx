import React from 'react';
import { Bot, User } from 'lucide-react';

interface ChatMessageProps {
  type: 'bot' | 'user';
  message: string;
  timestamp?: string;
  links?: any;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ type, message, timestamp, links }) => {
  return (
    <div className={`flex ${type === 'user' ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`flex max-w-xs lg:max-w-md ${type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
        <div className={`flex-shrink-0 ${type === 'user' ? 'ml-2' : 'mr-2'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
            type === 'bot' ? 'bg-blue-600' : 'bg-gray-600'
          }`}>
            {type === 'bot' ? <Bot className="w-4 h-4 text-white" /> : <User className="w-4 h-4 text-white" />}
          </div>
        </div>
        <div className={`px-4 py-2 rounded-2xl ${
          type === 'bot' 
            ? 'bg-white border border-gray-200' 
            : 'bg-blue-600 text-white'
        }`}>
          <p className={`text-sm ${type === 'bot' ? 'text-gray-800' : 'text-white'} whitespace-pre-line`}>
            {message}
          </p>
          {links && (
            <div className="mt-2">
              {links.map((link: any, i: number) => (
                <a
                  key={i}
                  href={link.url}
                  className="text-blue-600 underline block text-sm"
                  target={link.target}
                  rel="noopener noreferrer"
                >
                  {link.text}
                </a>
              ))}
            </div>
          )}
          {timestamp && (
            <p className={`text-xs mt-1 ${type === 'bot' ? 'text-gray-500' : 'text-blue-100'}`}>
              {timestamp}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;