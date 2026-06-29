import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: 'student' | 'mentor';
  content: string;
  timestamp: Date;
}

export function ChatWidget({ currentUserRole, currentUserName }: { currentUserRole: 'student' | 'mentor', currentUserName: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      senderId: 'm1',
      senderName: currentUserRole === 'student' ? 'Mentor David' : 'Student Sarah',
      senderRole: currentUserRole === 'student' ? 'mentor' : 'student',
      content: currentUserRole === 'student' 
        ? 'Hello! Let me know if you have any questions about the Express Server setup assignment.'
        : 'Hi Mentor, I submitted my Express Server assignment. Could you take a look?',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2)
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const newMessage: Message = {
      id: Math.random().toString(),
      senderId: 'me',
      senderName: currentUserName,
      senderRole: currentUserRole,
      content: message,
      timestamp: new Date()
    };

    setMessages([...messages, newMessage]);
    setMessage('');

    // Simulate auto reply
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Math.random().toString(),
        senderId: 'm1',
        senderName: currentUserRole === 'student' ? 'Mentor David' : 'Student Sarah',
        senderRole: currentUserRole === 'student' ? 'mentor' : 'student',
        content: currentUserRole === 'student' 
          ? 'Thanks for reaching out! I will review your question and get back to you shortly.'
          : 'Thank you for the feedback!',
        timestamp: new Date()
      }]);
    }, 1500);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 bg-primary-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-primary-700 hover:scale-105 transition-all z-40"
      >
        <MessageSquare className="h-6 w-6" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 w-80 sm:w-96 bg-white dark:bg-dark-900 border border-gray-200 dark:border-dark-700 rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden"
            style={{ height: '500px', maxHeight: 'calc(100vh - 120px)' }}
          >
            {/* Header */}
            <div className="p-4 bg-primary-600 text-white flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-lg">Assignment Feedback</h3>
                <p className="text-primary-100 text-xs">Real-time chat</p>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-primary-100 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-dark-800">
              {messages.map((msg) => {
                const isMe = msg.senderId === 'me';
                return (
                  <div key={msg.id} className={cn("flex flex-col", isMe ? "items-end" : "items-start")}>
                    <div className="flex items-center gap-2 mb-1">
                      {!isMe && <div className="h-6 w-6 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 text-xs font-bold uppercase">{msg.senderName[0]}</div>}
                      <span className="text-xs text-gray-500 dark:text-gray-400">{msg.senderName}</span>
                    </div>
                    <div className={cn(
                      "px-4 py-2 rounded-2xl max-w-[85%] text-sm",
                      isMe 
                        ? "bg-primary-600 text-white rounded-br-sm" 
                        : "bg-white dark:bg-dark-900 border border-gray-100 dark:border-dark-700 text-dark-900 dark:text-white rounded-bl-sm"
                    )}>
                      {msg.content}
                    </div>
                    <span className="text-[10px] text-gray-400 mt-1">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-white dark:bg-dark-900 border-t border-gray-100 dark:border-dark-700">
              <form onSubmit={handleSend} className="flex gap-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-2 bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-700 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white text-sm"
                />
                <button
                  type="submit"
                  disabled={!message.trim()}
                  className="h-10 w-10 bg-primary-600 text-white rounded-full flex items-center justify-center hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shrink-0"
                >
                  <Send className="h-4 w-4 ml-0.5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
