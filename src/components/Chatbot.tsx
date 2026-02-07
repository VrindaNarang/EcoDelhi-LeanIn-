import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

export function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<{ text: string, sender: 'bot' | 'user' }[]>([
        { text: "Hello! I'm the EcoDelhi Waste Assistant. Ask me anything about waste management.", sender: 'bot' }
    ]);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!input.trim()) return;

        const userMsg = input.trim();
        setMessages(prev => [...prev, { text: userMsg, sender: 'user' }]);
        setInput('');

        // Rule-based logic
        setTimeout(() => {
            let botResponse = "I can help you with waste segregation, recycling rules, and reporting issues.";
            const lowerInput = userMsg.toLowerCase();

            if (lowerInput.includes('plastic')) {
                botResponse = "Plastic waste goes in the blue recycling bin.";
            } else if (lowerInput.includes('organic') || lowerInput.includes('food')) {
                botResponse = "Organic waste goes in the green bin.";
            } else if (lowerInput.includes('metal')) {
                botResponse = "Metal items should be placed in the blue recycling bin.";
            } else if (lowerInput.includes('paper')) {
                botResponse = "Paper waste belongs in the blue recycling bin.";
            } else if (lowerInput.includes('e-waste') || lowerInput.includes('electric')) {
                botResponse = "E-waste should be taken to authorized collection centers.";
            } else if (lowerInput.includes('segregation') || lowerInput.includes('separate')) {
                botResponse = "Waste should be separated into organic, recyclable, and hazardous categories.";
            } else if (lowerInput.includes('report') || lowerInput.includes('issue')) {
                botResponse = "You can report waste issues using the Report Issue section in Community Hub.";
            } else if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
                botResponse = "Hello! I'm the EcoDelhi Waste Assistant. Ask me anything about waste management.";
            }

            setMessages(prev => [...prev, { text: botResponse, sender: 'bot' }]);
        }, 500);
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {/* Chat Window */}
            {isOpen && (
                <div className="bg-white rounded-2xl shadow-xl w-80 md:w-96 mb-4 overflow-hidden border border-gray-100 flex flex-col animate-in slide-in-from-bottom-10 fade-in duration-300">
                    {/* Header */}
                    <div className="bg-green-600 p-4 flex justify-between items-center text-white">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></div>
                            <h3 className="font-bold text-sm">EcoDelhi Assistant</h3>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="hover:bg-green-700 p-1 rounded transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="h-80 overflow-y-auto p-4 bg-gray-50 flex flex-col gap-3">
                        {messages.map((msg, i) => (
                            <div
                                key={i}
                                className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.sender === 'user'
                                        ? 'bg-green-600 text-white self-end rounded-br-none'
                                        : 'bg-white text-gray-800 self-start border border-gray-200 rounded-bl-none shadow-sm'
                                    }`}
                            >
                                {msg.text}
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <form onSubmit={handleSend} className="p-3 bg-white border-t border-gray-100 flex gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask about waste..."
                            className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:border-green-500 transition-colors"
                        />
                        <button
                            type="submit"
                            disabled={!input.trim()}
                            className="bg-green-600 text-white p-2 rounded-full hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            <Send className="w-4 h-4" />
                        </button>
                    </form>
                </div>
            )}

            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all transform hover:scale-110 ${isOpen ? 'bg-gray-200 text-gray-600 rotate-90' : 'bg-green-600 text-white'
                    }`}
            >
                {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-7 h-7" />}
            </button>
        </div>
    );
}
