import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, Loader2, Bot, User, Sparkles, Target, Lock, 
  CheckCircle, AlertTriangle, Plus, ArrowRight
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { UserProfile, ShortlistedUniversity, Task, ChatMessage } from '@/types';

interface AICounsellorProps {
  profile: UserProfile;
  shortlistedUniversities: ShortlistedUniversity[];
  tasks: Task[];
  onShortlist: (university: any) => void;
  onLock: (universityName: string) => void;
  onCreateTask: (task: any) => void;
  onUpdateStage: (stage: number) => void;
}

const AICounsellor: React.FC<AICounsellorProps> = ({
  profile,
  shortlistedUniversities,
  tasks,
  onShortlist,
  onLock,
  onCreateTask,
  onUpdateStage
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: `Hello ${profile.full_name || 'there'}! I'm your AI Study Abroad Counsellor. I've reviewed your profile and I'm here to help you navigate your journey to studying ${profile.intended_degree} in ${profile.field_of_study}.\n\nHow can I assist you today? You can ask me to:\n• Analyze your profile strengths and gaps\n• Recommend universities based on your profile\n• Explain why certain universities fit or don't fit\n• Shortlist universities for you\n• Create application tasks\n\nWhat would you like to explore?`,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleAction = (action: any) => {
    switch (action.action) {
      case 'shortlist':
        if (action.university) {
          onShortlist({
            university_name: action.university.name,
            country: action.university.country,
            program: action.university.program || profile.field_of_study,
            tuition_per_year: action.university.tuition,
            category: action.university.category,
            acceptance_likelihood: action.university.acceptance,
            risk_level: action.university.risk,
            fit_reasons: action.university.fitReasons,
            risk_reasons: action.university.riskReasons
          });
        }
        break;
      case 'lock':
        if (action.universityName) {
          onLock(action.universityName);
        }
        break;
      case 'createTask':
        if (action.task) {
          onCreateTask({
            title: action.task.title,
            description: action.task.description,
            category: action.task.category,
            deadline: action.task.deadline,
            priority: action.task.priority,
            ai_tips: action.task.aiTips
          });
        }
        break;
      case 'updateStage':
        if (action.stage) {
          onUpdateStage(action.stage);
        }
        break;
    }
  };

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('ai-counsellor', {
        body: {
          message: input.trim(),
          profile,
          shortlistedUniversities,
          tasks
        }
      });

      if (error) throw error;

      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.response,
        actions: data.actions,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);

      // Process any actions from the AI
      if (data.actions && data.actions.length > 0) {
        data.actions.forEach((action: any) => handleAction(action));
      }
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I apologize, but I'm having trouble connecting right now. Please try again in a moment.",
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickPrompts = [
    { text: "Analyze my profile", icon: <Sparkles className="w-4 h-4" /> },
    { text: "Recommend universities", icon: <Target className="w-4 h-4" /> },
    { text: "What are my chances?", icon: <AlertTriangle className="w-4 h-4" /> },
    { text: "Create application tasks", icon: <Plus className="w-4 h-4" /> }
  ];

  const handleQuickPrompt = (prompt: string) => {
    setInput(prompt);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-200px)] bg-slate-900/50 rounded-2xl border border-white/10 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-slate-700 bg-gradient-to-r from-blue-600/20 to-indigo-600/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
            <Bot className="w-6 h-6 text-blue-400" />
          </div>
          <div>
            <h2 className="font-semibold text-white">AI Counsellor</h2>
            <p className="text-sm text-gray-400">Your personal study-abroad guide</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
              message.role === 'user' 
                ? 'bg-blue-500/20' 
                : 'bg-gradient-to-br from-blue-500 to-indigo-600'
            }`}>
              {message.role === 'user' 
                ? <User className="w-4 h-4 text-blue-400" />
                : <Bot className="w-4 h-4 text-white" />
              }
            </div>
            <div className={`max-w-[80%] ${message.role === 'user' ? 'text-right' : ''}`}>
              <div className={`rounded-2xl px-4 py-3 ${
                message.role === 'user'
                  ? 'bg-blue-500 text-white rounded-br-md'
                  : 'bg-slate-800 text-gray-200 rounded-bl-md'
              }`}>
                <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
              </div>
              
              {/* Action Indicators */}
              {message.actions && message.actions.length > 0 && (
                <div className="mt-2 space-y-2">
                  {message.actions.map((action: any, idx: number) => (
                    <div key={idx} className="flex items-center gap-2 text-xs">
                      {action.action === 'shortlist' && (
                        <span className="flex items-center gap-1 text-green-400 bg-green-500/10 px-2 py-1 rounded-full">
                          <CheckCircle className="w-3 h-3" />
                          Added {action.university?.name} to shortlist
                        </span>
                      )}
                      {action.action === 'lock' && (
                        <span className="flex items-center gap-1 text-blue-400 bg-blue-500/10 px-2 py-1 rounded-full">
                          <Lock className="w-3 h-3" />
                          Locked {action.universityName}
                        </span>
                      )}
                      {action.action === 'createTask' && (
                        <span className="flex items-center gap-1 text-purple-400 bg-purple-500/10 px-2 py-1 rounded-full">
                          <Plus className="w-3 h-3" />
                          Created task: {action.task?.title}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
              
              <p className="text-xs text-gray-500 mt-1">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="bg-slate-800 rounded-2xl rounded-bl-md px-4 py-3">
              <div className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />
                <span className="text-sm text-gray-400">Thinking...</span>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts */}
      {messages.length <= 2 && (
        <div className="px-4 pb-2">
          <div className="flex flex-wrap gap-2">
            {quickPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleQuickPrompt(prompt.text)}
                className="flex items-center gap-2 px-3 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm text-gray-300 transition-colors border border-slate-700"
              >
                {prompt.icon}
                {prompt.text}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-4 border-t border-slate-700">
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Ask me anything about your study-abroad journey..."
            className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            disabled={isLoading}
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim() || isLoading}
            className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-3 rounded-xl hover:from-blue-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AICounsellor;
