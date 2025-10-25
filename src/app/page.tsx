import { ChatLayout } from '@/components/chat/chat-layout';

export default function Home() {
  return (
    <main className="flex h-[100dvh] flex-col items-center justify-center bg-background p-4 md:p-6">
      <ChatLayout />
    </main>
  );
}
