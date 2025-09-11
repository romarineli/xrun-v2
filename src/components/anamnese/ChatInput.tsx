import React, { useState } from 'react';
import { Send } from 'lucide-react';

interface ChatInputProps {
  onSend: (message: string) => void;
  placeholder?: string;
  disabled?: boolean;
  type?: 'text' | 'email' | 'tel' | 'number' | 'date';
  maxLength?: number
}

const ChatInput: React.FC<ChatInputProps> = ({ 
  onSend, 
  placeholder = "Digite sua resposta...", 
  disabled = false,
  type = 'text',
  maxLength
}) => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSend(message.trim());
      setMessage('');
    }
  };

  const handleChange = (value: string) => {
    if (type === 'tel') {
      setMessage(applyPhoneMask(value));
    } else {
      setMessage(value);
    }
  };

  const applyPhoneMask = (val: string) => {
    const cleaned = val.replace(/\D/g, ''); // remove tudo que não for número
    if (cleaned.length <= 10) {
      return cleaned.replace(/(\d{0,2})(\d{0,4})(\d{0,4})/, (_match, p1, p2, p3) =>
        [p1 ? `(${p1}` : '', p2 ? `) ${p2}` : '', p3 ? `-${p3}` : ''].join('')
      );
    } else {
      return cleaned.replace(/(\d{0,2})(\d{0,5})(\d{0,4})/, (_match, p1, p2, p3) =>
        [p1 ? `(${p1}` : '', p2 ? `) ${p2}` : '', p3 ? `-${p3}` : ''].join('')
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center space-x-2">
      <input
        type={type}
        value={message}
        onChange={(e) => handleChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        maxLength={maxLength}
        className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
      <button
        type="submit"
        disabled={!message.trim() || disabled}
        className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        <Send className="w-4 h-4" />
      </button>
    </form>
  );
};

export default ChatInput;