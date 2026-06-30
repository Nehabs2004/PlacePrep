import React, { useState, useEffect, useRef, useContext } from 'react';
import { MessageSquare, X, Send, Bot, Sparkles, AlertCircle } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import { callClaude } from '../services/aiService';

export default function Chatbot() {
  const { chatHistory, setChatHistory, apiKey } = useContext(AppContext);
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const chatEndRef = useRef(null);

  const starterPrompts = [
    "What skills do I need for TCS?",
    "How do I prepare for Amazon SDE?",
    "I have a backlog. What should I do?",
    "Best certifications for placements?",
    "Give me a 30-day prep plan"
  ];

  // Auto-scroll to bottom
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatHistory, isOpen, isLoading]);

  const handleSend = async (textToSend) => {
    const msgText = textToSend || input;
    if (!msgText.trim()) return;

    setErrorMsg('');
    if (!textToSend) setInput('');

    const newMessages = [...chatHistory, { role: 'user', content: msgText }];
    setChatHistory(newMessages);
    setIsLoading(true);

    try {
      const systemPrompt = `You are PlacePrep AI, a placement assistant for engineering college students in India. 
You help students with:
- Which skills to learn for specific companies (TCS, Infosys, Amazon, Google, Wipro, Zoho, etc.)
- How to improve their CGPA or handle backlogs
- Interview preparation tips
- Resume advice
- Which certifications are valuable
- Learning resources (always mention W3Schools, GeeksforGeeks, LeetCode)
- NIP (Not In Placement) students — give them a motivational, step-by-step action plan
Be concise, warm, and practical. Use bullet points. Always end with an encouraging line.`;

      const reply = await callClaude(newMessages, systemPrompt, apiKey);
      setChatHistory([...newMessages, { role: 'assistant', content: reply }]);
    } catch (err) {
      setErrorMsg("AI temporarily unavailable. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className="w-[350px] sm:w-[380px] h-[500px] bg-darkSurface border border-darkBorder rounded-2xl flex flex-col shadow-2xl overflow-hidden mb-4 glow-primary transition-all duration-300">
          {/* Header */}
          <div className="p-4 border-b border-darkBorder bg-gradient-to-r from-primaryAccent/20 to-secondaryAccent/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primaryAccent to-secondaryAccent flex items-center justify-center text-darkBg">
                <Bot className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h4 className="text-sm font-bold text-textPrimary flex items-center gap-1.5 leading-none">
                  PlacePrep AI Assistant
                  <Sparkles className="w-3 h-3 text-secondaryAccent animate-pulse" />
                </h4>
                <span className="text-[10px] text-textMuted mt-0.5 block">
                  {apiKey ? 'Claude Sonnet Online 🟢' : 'AI Simulation Fallback 🔘'}
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg hover:bg-darkBg text-textMuted hover:text-textPrimary transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {chatHistory.length === 0 && (
              <div className="space-y-4 py-4 text-center">
                <p className="text-sm text-textMuted px-4">
                  Welcome to PlacePrep AI Coach! Ask me any questions about coding rounds, eligibility criteria, or prep schedules.
                </p>
                <div className="flex flex-col gap-2 px-4 text-left">
                  <span className="text-xs font-bold text-textMuted uppercase tracking-wider pl-1">Suggested Topics</span>
                  {starterPrompts.map((prompt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSend(prompt)}
                      className="text-xs text-left bg-darkBg border border-darkBorder hover:border-primaryAccent/40 hover:bg-primaryAccent/5 text-textPrimary px-3.5 py-2.5 rounded-xl transition-all"
                    >
                      💡 {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {chatHistory.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed text-left whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-primaryAccent text-textPrimary rounded-tr-none'
                      : 'bg-darkBg border border-darkBorder text-textPrimary rounded-tl-none'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-darkBg border border-darkBorder rounded-2xl rounded-tl-none px-4 py-3 flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-secondaryAccent animate-bounce" />
                  <div className="w-1.5 h-1.5 rounded-full bg-secondaryAccent animate-bounce [animation-delay:0.2s]" />
                  <div className="w-1.5 h-1.5 rounded-full bg-secondaryAccent animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="flex items-center gap-2 p-3 bg-customDanger/10 border border-customDanger/20 rounded-xl text-xs text-customDanger">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Panel */}
          <form
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="p-3 border-t border-darkBorder bg-darkBg/50 flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
              disabled={isLoading}
              className="flex-1 bg-darkBg border border-darkBorder focus:border-primaryAccent rounded-xl px-3.5 py-2.5 text-sm text-textPrimary focus:outline-none disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="p-2.5 bg-gradient-to-r from-primaryAccent to-secondaryAccent hover:opacity-90 active:scale-95 text-darkBg font-bold rounded-xl transition-all disabled:opacity-50 flex items-center justify-center"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-gradient-to-r from-primaryAccent to-secondaryAccent text-darkBg flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 glow-primary"
        title="Open PlacePrep AI"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6 font-bold" />}
      </button>
    </div>
  );
}
