import React, { useState, useRef, useEffect } from 'react';
import { Search, Send, Home, MessageSquare, ChevronDown, X, Paperclip, Smile, ArrowLeft, MoreVertical, CheckCheck } from 'lucide-react';
import { GoogleGenAI, Chat } from "@google/genai";



const WhatsAppButton = () => {
  // --- WhatsApp State ---
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);
  const [waInput, setWaInput] = useState("");

  // --- AI Chat State ---
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatView, setChatView] = useState('home');
  const [messages, setMessages] = useState([
    { id: '1', text: 'Hello! 👋 How can we help you with your classes today?', sender: 'bot', timestamp: new Date() }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  
  // --- Refs ---
  const aiRef = useRef(null);
  const chatSessionRef = useRef(null);
  const messagesEndRef = useRef(null);

  // Initialize AI
  useEffect(() => {
    if ("AIzaSyBABR6OqAdsby4ogzmHj-xxqq557V-fXfs") {
      aiRef.current = new GoogleGenAI({ apiKey:"AIzaSyBABR6OqAdsby4ogzmHj-xxqq557V-fXfs" });
      // Initialize chat session
      chatSessionRef.current = aiRef.current.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: "You are a friendly and professional academic support assistant for 'Complete My Online Class'. You help students who need assistance with homework, assignments, online courses, and exams. Be concise, empathetic, and encouraging. Provide brief, helpful answers about services (Math, Science, Business, etc.). If asked to do homework directly, explain that our expert tutors can handle it for them and ask for more details.",
        },
      });
    }
  }, []);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (chatView === 'conversation') {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, chatView, isTyping]);

  // --- WhatsApp Handlers ---
  const handleWaSubmit = (e) => {
    e.preventDefault();
    if(!waInput.trim()) return;
    const text = encodeURIComponent(waInput);
    // Open WhatsApp Web/App
    window.open(`https://wa.me/8080987767?text=${text}`, '_blank');
    setWaInput("");
    setIsWhatsAppOpen(false);
  };

  // --- AI Chat Handlers ---
  const handleChatSubmit = async (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userText = chatInput;
    const userMsg = {
      id: Date.now().toString(),
      text: userText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setChatInput("");
    setIsTyping(true);

    try {
      if (chatSessionRef.current) {
        const response = await chatSessionRef.current.sendMessage({ message: userText });
        const botText = response.text;
        
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          text: botText || "I'm sorry, I couldn't generate a response.",
          sender: 'bot',
          timestamp: new Date()
        }]);
      } else {
        // Fallback simulation if no API key
        setTimeout(() => {
          setMessages(prev => [...prev, {
            id: (Date.now() + 1).toString(),
            text: "Our AI is currently offline (API Key missing). Please contact support via email.",
            sender: 'bot',
            timestamp: new Date()
          }]);
        }, 1000);
      }
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        text: "I'm having trouble connecting. Please try again later.",
        sender: 'bot',
        timestamp: new Date()
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <>
      {/* =======================
          LEFT: WhatsApp Widget 
         ======================= */}
      <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start gap-4 font-sans">
        
        {/* WhatsApp Chat Box Window */}
        <div 
           className={`
             w-[320px] bg-[#E5DDD5] rounded-lg shadow-2xl overflow-hidden transition-all duration-300 origin-bottom-left
             ${isWhatsAppOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-75 opacity-0 translate-y-10 pointer-events-none absolute bottom-16'}
           `}
        >
          {/* Header */}
          <div className="bg-[#075E54] p-4 flex items-center justify-between text-white shadow-md">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center overflow-hidden">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#075E54]" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                </div>
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 border border-[#075E54] rounded-full"></div>
              </div>
              <div className="leading-tight">
                <div className="font-bold">Whatsapp</div>
                <div className="text-[10px] opacity-80">Replies within 1 day</div>
              </div>
            </div>
            <button onClick={() => setIsWhatsAppOpen(false)} className="hover:bg-white/10 rounded-full p-1">
              <X size={20} />
            </button>
          </div>

          {/* Body */}
          <div className="h-50 p-4 overflow-y-auto bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')] bg-repeat">
             <div className="flex justify-center mb-4">
                <span className="bg-[#E1F3FB] text-slate-500 text-[10px] font-bold px-2 py-1 rounded shadow-sm uppercase">Today</span>
             </div>
             {/* Admin Message */}
             <div className="bg-white p-2 rounded-lg rounded-tl-none shadow-sm max-w-[85%] self-start text-sm relative text-slate-800">
               <div>Hey! 👋 How can we help you?</div>
               <div className="text-[10px] text-gray-400 text-right mt-1">17:20</div>
             </div>
          </div>

          {/* Footer Input */}
          <div className="bg-[#F0F0F0] p-3 flex items-center gap-2">
            <form onSubmit={handleWaSubmit} className="flex-1 flex gap-2">
              <input 
                type="text" 
                value={waInput}
                onChange={(e) => setWaInput(e.target.value)}
                placeholder="Enter your message" 
                className="flex-1 rounded-full px-4 py-2 text-sm border-none focus:outline-none focus:ring-1 focus:ring-[#075E54]"
              />
              {waInput && (
                <button type="submit" className="text-[#075E54] p-2 hover:bg-gray-200 rounded-full transition-colors">
                  <Send size={20} className="fill-current" />
                </button>
              )}
            </form>
          </div>
          <div className="bg-[#F0F0F0] text-center pb-1">
             <span className="text-[9px] text-gray-400">Powered by Buttonizer</span>
          </div>
        </div>

        {/* WhatsApp Toggle Button */}
        <button 
           onClick={() => setIsWhatsAppOpen(!isWhatsAppOpen)}
           className="bg-[#25D366] hover:bg-[#1caa53] text-white flex items-center gap-2 px-4 py-3 rounded-full shadow-lg transition-transform hover:scale-105"
        >
          <div className="w-6 h-6">
             <svg viewBox="0 0 24 24" className="w-full h-full fill-white" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
          </div>
          <span className="font-bold">Whatsapp!</span>
        </button>
      </div>


      {/* =======================
          RIGHT: AI Chat Widget 
         ======================= */}
      <div className="fixed bottom-6 right-6 z-60 flex flex-col items-end font-sans">
        
        {/* Chat Window */}
        <div 
          className={`
            mb-4 w-87.5 bg-[#f2f2f2] rounded-xl shadow-2xl overflow-hidden transition-all duration-300 origin-bottom-right flex flex-col
            ${isChatOpen ? 'scale-100 opacity-100 translate-y-0 h-100' : 'scale-75 opacity-0 translate-y-10 pointer-events-none h-0 absolute bottom-16'}
          `}
        >
          {/* --- HOME VIEW --- */}
          {chatView === 'home' && (
            <>
              {/* Header */}
              <div className="bg-[#00a884] p-8 pb-6 text-white relative">
                 <h2 className="text-xl font-bold mb-3 flex items-center gap-2">Hi there <span className="animate-pulse">👋</span></h2>
                 <p className="text-green-50 text-sm font-medium leading-relaxed opacity-90">Need help? Search our help center for answers or start a conversation:</p>
              </div>

              {/* Body */}
              <div className="px-4 pb-4 space-y-3 -mt-6 relative z-10 flex-1 overflow-y-auto">
                 {/* Help Center */}
                 <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer">
                    <h3 className="font-bold text-slate-800 mb-3 text-sm">Help Center</h3>
                    <div className="relative">
                       <Search className="absolute left-3 top-3 text-gray-400" size={16} />
                       <input type="text" placeholder="Search for answers" className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded text-sm focus:outline-none focus:border-green-500 transition-colors" />
                    </div>
                 </div>

                 {/* New Conversation */}
                 <div 
                    onClick={() => setChatView('conversation')}
                    className="bg-white rounded-lg p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer flex justify-between items-center group"
                  >
                    <div>
                       <h3 className="font-bold text-slate-800 text-sm">New Conversation</h3>
                       <p className="text-gray-400 text-xs mt-1">We typically reply in a few minutes</p>
                    </div>
                    <Send className="text-[#00a884] group-hover:translate-x-1 transition-transform" size={20} />
                 </div>
              </div>
            </>
          )}

          {/* --- CONVERSATION VIEW --- */}
          {chatView === 'conversation' && (
             <div className="flex flex-col h-full bg-white">
                {/* Chat Header */}
                <div className="bg-[#00a884] p-4 flex items-center gap-3 shadow text-white">
                   <button onClick={() => setChatView('home')} className="hover:bg-white/10 rounded-full p-1">
                      <ArrowLeft size={20} />
                   </button>
                   <div className="flex-1">
                      <h3 className="font-bold text-sm">Support Team</h3>
                      <p className="text-[10px] text-green-100">Usually replies instantly</p>
                   </div>
                   <MoreVertical size={20} />
                </div>

                {/* Messages Area */}
                <div className="flex-1 bg-gray-50 p-4 overflow-y-auto space-y-4">
                   {messages.map((msg) => (
                      <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                         <div 
                           className={`
                             max-w-[80%] p-3 rounded-lg text-sm shadow-sm
                             ${msg.sender === 'user' ? 'bg-[#00a884] text-white rounded-br-none' : 'bg-white text-slate-800 border border-gray-200 rounded-bl-none'}
                           `}
                         >
                            {msg.text}
                            <div className={`text-[10px] mt-1 text-right ${msg.sender === 'user' ? 'text-green-100' : 'text-gray-400'}`}>
                              {formatTime(msg.timestamp)}
                            </div>
                         </div>
                      </div>
                   ))}
                   {isTyping && (
                      <div className="flex justify-start">
                         <div className="bg-white border border-gray-200 p-3 rounded-lg rounded-bl-none shadow-sm flex gap-1 items-center">
                            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75"></span>
                            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></span>
                         </div>
                      </div>
                   )}
                   <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-3 border-t border-gray-100 bg-white">
                   <form onSubmit={handleChatSubmit} className="flex gap-2 items-end">
                      <input 
                        type="text" 
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        placeholder="Type a message..."
                        className="flex-1 bg-gray-100 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#00a884]"
                      />
                      <button 
                        type="submit" 
                        disabled={!chatInput.trim() || isTyping}
                        className={`p-2.5 rounded-lg text-white transition-colors ${chatInput.trim() && !isTyping ? 'bg-[#00a884] hover:bg-[#008f6f]' : 'bg-gray-300'}`}
                      >
                         <Send size={18} />
                      </button>
                   </form>
                </div>
             </div>
          )}

          {/* Footer Nav (Only on Home) */}
          {chatView === 'home' && (
            <div className="bg-white p-3 flex justify-around items-center border-t border-gray-100 mt-auto">
               <button className="flex flex-col items-center gap-1 text-[#00a884]">
                  <Home size={22} strokeWidth={2.5} />
               </button>
               <button 
                 onClick={() => setChatView('conversation')} 
                 className="flex flex-col items-center gap-1 text-gray-400 hover:text-[#00a884] transition-colors"
               >
                  <MessageSquare size={22} strokeWidth={2.5} />
               </button>
            </div>
          )}
        </div>

        {/* Toggle Button Container (Right) */}
        <div className="relative flex flex-col items-end">
           {/* "We Are Here" Tooltip - Visible when closed */}
           <div className={`transition-all duration-300 ${isChatOpen ? 'opacity-0 translate-y-2 pointer-events-none' : 'opacity-100 translate-y-0'}`}>
              <div className="mb-3 mr-2 relative animate-bounce">
                <div className="bg-white text-slate-800 text-xs font-extrabold px-3 py-1.5 rounded-full shadow-[0_4px_15px_rgba(0,0,0,0.1)] border border-gray-100 flex items-center gap-1 whitespace-nowrap">
                  We Are Here
                  <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-white border-r border-b border-gray-100 transform rotate-45"></div>
                </div>
              </div>
           </div>
           
           {/* Main Toggle Button */}
           <button 
             onClick={() => setIsChatOpen(!isChatOpen)}
             className={`
               w-16 h-16 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 z-50
               ${isChatOpen ? 'bg-[#00a884] rotate-0' : 'bg-[#00a884] hover:scale-105'}
             `}
           >
             {isChatOpen ? (
               <ChevronDown size={32} className="text-white" strokeWidth={3} />
             ) : (
               <div className="relative">
                 <MessageSquare size={30} className="text-white fill-white" />
                 {/* Fake notification dot */}
                 <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-500 rounded-full border-2 border-[#00a884]"></span>
               </div>
             )}
           </button>

       
        </div>
      </div>
    </>
  );
};

export default WhatsAppButton;