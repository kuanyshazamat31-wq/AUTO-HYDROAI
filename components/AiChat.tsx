
import React, { useState, useRef, useEffect } from 'react';
import { getAiResponse } from '../services/geminiService';
import { ChatMessage } from '../types';
import { SparklesIcon } from './icons/SparklesIcon';
import { SendIcon } from './icons/SendIcon';
import { XIcon } from './icons/XIcon';
import { BotIcon } from './icons/BotIcon';
import { BrainCircuitIcon } from './icons/BrainCircuitIcon';
import { ChevronDownIcon } from './icons/ChevronDownIcon';

export const AiChat: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isThinkingMode, setIsThinkingMode] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [messages]);
    
    useEffect(() => {
        if(isOpen && messages.length === 0) {
            setMessages([{id: 'initial', sender: 'ai', text: "Hello Куаныш! I'm AUTO HYDRO AI. How can I help you with your system today?"}]);
        }
    }, [isOpen, messages.length]);

    const handleSend = async () => {
        if (input.trim() === '' || isLoading) return;

        const userMessage: ChatMessage = { id: Date.now().toString(), sender: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const history = messages.map(m => `${m.sender}: ${m.text}`).join('\n');
            const aiResponseText = await getAiResponse(input, history, isThinkingMode);
            const aiMessage: ChatMessage = { id: (Date.now() + 1).toString(), sender: 'ai', text: aiResponseText };
            setMessages(prev => [...prev, aiMessage]);
        } catch (error) {
            console.error(error);
            const errorMessage: ChatMessage = { id: (Date.now() + 1).toString(), sender: 'ai', text: 'Sorry, I couldn\'t connect to the AI service.' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };
    
    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 bg-gradient-to-br from-cyan-500 to-green-500 text-white rounded-full p-4 shadow-2xl shadow-cyan-500/30 hover:scale-110 transition-transform duration-300 z-50 animate-pulse"
                aria-label="Open AI Assistant"
            >
                <SparklesIcon className="w-8 h-8" />
            </button>
        );
    }

    return (
        <div className="fixed inset-0 sm:inset-auto sm:bottom-6 sm:right-6 w-full h-full sm:w-[400px] sm:h-[600px] sm:max-h-[calc(100vh-3rem)] bg-slate-900/70 backdrop-blur-2xl border border-slate-700 rounded-none sm:rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden">
            <header className="flex items-center justify-between p-4 border-b border-slate-700 flex-shrink-0">
                <div className="flex items-center gap-3">
                    <BotIcon className="w-6 h-6 text-cyan-400" />
                    <h3 className="font-bold text-lg">AI Assistant</h3>
                </div>
                <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                    <ChevronDownIcon className="w-6 h-6 sm:hidden" />
                    <XIcon className="w-6 h-6 hidden sm:block" />
                </button>
            </header>
            
            <div className="flex-grow p-4 overflow-y-auto space-y-4">
                {messages.map((msg) => (
                     <div key={msg.id} className={`flex gap-3 items-start ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {msg.sender === 'ai' && <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0"><BotIcon className="w-5 h-5 text-cyan-300"/></div>}
                        <div className={`max-w-[80%] p-3 rounded-2xl ${msg.sender === 'user' ? 'bg-green-600 text-white rounded-br-none' : 'bg-slate-800 text-slate-200 rounded-bl-none'}`}>
                            <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                        </div>
                    </div>
                ))}
                 {isLoading && (
                    <div className="flex gap-3 items-start justify-start">
                        <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0"><BotIcon className="w-5 h-5 text-cyan-300"/></div>
                        <div className="max-w-[80%] p-3 rounded-2xl bg-slate-800 text-slate-200 rounded-bl-none">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-75"></div>
                                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-150"></div>
                                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-200"></div>
                            </div>
                        </div>
                    </div>
                 )}
                <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t border-slate-700 flex-shrink-0 space-y-2">
                 <div className="flex items-center gap-2 cursor-pointer" onClick={() => setIsThinkingMode(!isThinkingMode)}>
                    <div className={`w-9 h-5 flex items-center rounded-full p-1 transition-colors ${isThinkingMode ? 'bg-cyan-500' : 'bg-slate-600'}`}>
                        <div className={`bg-white w-3.5 h-3.5 rounded-full shadow-md transform transition-transform ${isThinkingMode ? 'translate-x-4' : ''}`} />
                    </div>
                    <BrainCircuitIcon className={`w-5 h-5 transition-colors ${isThinkingMode ? 'text-cyan-400' : 'text-slate-400'}`} />
                    <span className={`text-xs font-medium ${isThinkingMode ? 'text-cyan-400' : 'text-slate-400'}`}>
                        Thinking Mode {isThinkingMode ? '(Gemini 2.5 Pro)' : '(Gemini 2.5 Flash)'}
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Ask anything..."
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:ring-cyan-500 focus:border-cyan-500 transition-colors"
                        disabled={isLoading}
                    />
                    <button onClick={handleSend} disabled={isLoading} className="bg-cyan-600 hover:bg-cyan-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white p-2.5 rounded-lg transition-colors">
                        <SendIcon className="w-5 h-5"/>
                    </button>
                </div>
            </div>
        </div>
    );
};
