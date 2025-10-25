import type { Message } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Card } from '../ui/card';

interface ChatMessageProps {
  message: Message;
  isLoading?: boolean;
}

const LoadingIndicator = () => (
    <div className="flex items-center space-x-1.5 p-2">
      <div className="h-2 w-2 rounded-full bg-muted-foreground animate-dot-pulse"></div>
      <div className="h-2 w-2 rounded-full bg-muted-foreground animate-dot-pulse [animation-delay:0.2s]"></div>
      <div className="h-2 w-2 rounded-full bg-muted-foreground animate-dot-pulse [animation-delay:0.4s]"></div>
    </div>
  );

export default function ChatMessage({ message, isLoading = false }: ChatMessageProps) {
  const isAssistant = message.role === 'assistant';

  return (
    <div className={cn('flex items-end gap-3', isAssistant ? 'justify-start' : 'justify-end')}>
      {isAssistant && (
        <Avatar className="h-8 w-8">
          <AvatarFallback className="bg-primary text-primary-foreground text-sm font-bold">AI</AvatarFallback>
        </Avatar>
      )}
      <Card
        className={cn(
          'p-3 rounded-2xl max-w-sm md:max-w-md lg:max-w-lg shadow-md',
          isAssistant
            ? 'bg-card rounded-bl-none'
            : 'bg-primary text-primary-foreground rounded-br-none'
        )}
      >
        {isLoading ? <LoadingIndicator /> : <p className="text-sm font-body leading-relaxed">{message.content}</p>}
      </Card>
    </div>
  );
}
