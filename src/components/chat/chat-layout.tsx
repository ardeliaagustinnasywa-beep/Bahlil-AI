'use client';

import type { Message, ChatHistory } from '@/lib/types';
import { contextualChatResponses } from '@/ai/flows/contextual-chat-responses';
import { summarizeIndonesianNews } from '@/ai/flows/summarize-indonesian-news';
import React, { useState, useEffect } from 'react';
import ChatHeader from './chat-header';
import ChatMessages from './chat-messages';
import ChatInput from './chat-input';
import { Card } from '../ui/card';
import { useToast } from '@/hooks/use-toast';

// A simple client-side check for news-related queries
const isNewsQuery = (message: string): boolean => {
  const keywords = ['berita', 'news', 'terkini', 'update', 'informasi terbaru'];
  const lowerCaseMessage = message.toLowerCase();
  return keywords.some(keyword => lowerCaseMessage.includes(keyword));
};

export function ChatLayout() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  
  const handleSendMessage = async (messageContent: string) => {
    if (!messageContent.trim()) return;

    setIsLoading(true);
    const userMessage: Message = { id: crypto.randomUUID(), role: 'user', content: messageContent };
    setMessages(prev => [...prev, userMessage]);

    try {
      const chatHistory: ChatHistory = messages.map(({ role, content }) => ({ role, content }));

      let responseContent: string;

      if (isNewsQuery(messageContent)) {
        const response = await summarizeIndonesianNews({ query: messageContent });
        responseContent = response.summary;
      } else {
        const response = await contextualChatResponses({
          message: messageContent,
          chatHistory: chatHistory,
        });
        responseContent = response.response;
      }

      const assistantMessage: Message = { id: crypto.randomUUID(), role: 'assistant', content: responseContent };
      setMessages(prev => [...prev, assistantMessage]);

    } catch (error) {
      console.error('Error sending message:', error);
      toast({
        title: "Error",
        description: "Gagal mendapatkan respon dari AI. Silakan coba lagi.",
        variant: "destructive",
      });
      // remove the user message if AI fails
      setMessages(prev => prev.filter(msg => msg.id !== userMessage.id));
    } finally {
      setIsLoading(false);
    }
  };
  
  useEffect(() => {
    // Add a welcome message if no messages exist
    if (messages.length === 0) {
        setMessages([
          {
            id: crypto.randomUUID(),
            role: 'assistant',
            content: 'Halo! Saya Bahlil AI. Apa yang ingin Anda ketahui tentang Indonesia hari ini?'
          }
        ]);
    }
  }, [messages.length]);

  return (
    <Card className="w-full max-w-4xl h-full max-h-[90vh] flex flex-col shadow-2xl rounded-2xl overflow-hidden">
      <ChatHeader />
      <ChatMessages messages={messages} isLoading={isLoading} />
      <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
    </Card>
  );
}
