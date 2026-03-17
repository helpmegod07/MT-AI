import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Loader2, Mic, MicOff, Send, Volume2 } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { useAuth } from '@/_core/hooks/useAuth';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  emotion?: string;
}

export default function AIChatInterface() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [emotion, setEmotion] = useState<string>('idle');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  // Initialize tRPC mutation
  const chatMutation = trpc.ai.chat.useMutation();

  // Initialize Web Speech API
  useEffect(() => {
    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onstart = () => {
        setIsListening(true);
        setEmotion('listening');
      };

      recognitionRef.current.onresult = (event: any) => {
        let interimTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            setInputText((prev) => prev + transcript);
          } else {
            interimTranscript += transcript;
          }
        }
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
        setEmotion('idle');
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        setEmotion('idle');
      };
    }
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const toggleVoiceInput = () => {
    if (recognitionRef.current) {
      if (isListening) {
        recognitionRef.current.stop();
      } else {
        recognitionRef.current.start();
      }
    }
  };

  const handleSendMessage = async () => {
    if (!inputText.trim() || !user) return;

    const messageText = inputText;
    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);
    setEmotion('thinking');

    try {
      // Call AI to generate response using tRPC mutation
      const response = await chatMutation.mutateAsync({
        message: messageText,
        conversationHistory: messages.map((m) => ({
          role: m.sender === 'user' ? 'user' : 'assistant',
          content: m.text,
        })),
      });

      setEmotion('talking');

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response.reply,
        sender: 'ai',
        timestamp: new Date(),
        emotion: response.emotion || 'idle',
      };

      setMessages((prev) => [...prev, aiMessage]);

      // Speak the response
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(response.reply);
        utterance.rate = 1;
        utterance.pitch = 1;
        utterance.onend = () => {
          setEmotion('idle');
        };
        window.speechSynthesis.speak(utterance);
      } else {
        setEmotion('idle');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setEmotion('idle');

      const errorMessage: Message = {
        id: (Date.now() + 2).toString(),
        text: 'Sorry, I encountered an error. Please try again.',
        sender: 'ai',
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Ghost AI Visualization */}
      <div className="flex justify-center items-center py-6 bg-white border-b border-slate-200">
        <div className="relative w-32 h-32">
          {/* Animated circle background */}
          <div className={`absolute inset-0 rounded-full border-2 transition-all duration-300 ${
            emotion === 'listening' ? 'border-blue-400' :
            emotion === 'thinking' ? 'border-yellow-400' :
            emotion === 'talking' ? 'border-pink-400' :
            'border-green-400'
          }`} />
          
          {/* Ghost face */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-5xl mb-2">👻</div>
            <div className="text-xs font-semibold text-slate-600 text-center">
              {emotion === 'listening' && '👂 LISTENING'}
              {emotion === 'thinking' && '⟳ THINKING'}
              {emotion === 'talking' && '🗣 TALKING'}
              {emotion === 'idle' && '◦ IDLE'}
            </div>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-500">
            <Volume2 className="w-12 h-12 mb-4 opacity-50" />
            <p className="text-center">
              Start a conversation with the AI assistant.<br />
              Use voice or text input to interact.
            </p>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <Card
                className={`max-w-xs px-4 py-2 ${
                  msg.sender === 'user'
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-200 text-slate-900'
                }`}
              >
                <p className="text-sm">{msg.text}</p>
                <p className="text-xs mt-1 opacity-70">
                  {msg.timestamp.toLocaleTimeString()}
                </p>
              </Card>
            </div>
          ))
        )}
        {isLoading && (
          <div className="flex justify-start">
            <Card className="bg-slate-200 px-4 py-2">
              <Loader2 className="w-5 h-5 animate-spin text-slate-600" />
            </Card>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-slate-200 bg-white p-4 space-y-3">
        <div className="flex gap-2">
          <Input
            type="text"
            placeholder="Type your message or use voice input..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter' && !isLoading) {
                handleSendMessage();
              }
            }}
            disabled={isLoading}
            className="flex-1"
          />
          <Button
            onClick={toggleVoiceInput}
            variant={isListening ? 'destructive' : 'outline'}
            size="icon"
            disabled={isLoading}
            title={isListening ? 'Stop listening' : 'Start voice input'}
          >
            {isListening ? (
              <MicOff className="w-4 h-4" />
            ) : (
              <Mic className="w-4 h-4" />
            )}
          </Button>
          <Button
            onClick={handleSendMessage}
            disabled={isLoading || !inputText.trim()}
            size="icon"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </Button>
        </div>
        <p className="text-xs text-slate-500 text-center">
          {isListening ? '🎤 Listening...' : 'Click the microphone to use voice input'}
        </p>
      </div>
    </div>
  );
}
