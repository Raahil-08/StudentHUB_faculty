import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, 
  Send, 
  User, 
  Clock, 
  Search,
  ArrowLeft,
  CheckCircle2,
  FileText
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { mockMessages, mockStudents, type Message } from '@/utils/mockData';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface ChatThread {
  studentId: string;
  studentName: string;
  rollNo: string;
  department: string;
  submissionTitle: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: Message[];
}

export default function Messages() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedThread, setSelectedThread] = useState<ChatThread | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const { toast } = useToast();

  // Create chat threads from messages
  const chatThreads: ChatThread[] = mockMessages.reduce((threads: ChatThread[], message) => {
    const student = mockStudents.find(s => s.id === message.studentId);
    if (!student) return threads;

    const existingThread = threads.find(t => t.studentId === message.studentId);
    
    if (existingThread) {
      existingThread.messages.push(message);
      if (new Date(message.timestamp) > new Date(existingThread.lastMessageTime)) {
        existingThread.lastMessage = message.message;
        existingThread.lastMessageTime = message.timestamp;
      }
      if (!message.read && message.sender === 'student') {
        existingThread.unreadCount++;
      }
    } else {
      threads.push({
        studentId: message.studentId,
        studentName: student.name,
        rollNo: student.rollNo,
        department: student.department,
        submissionTitle: 'International Coding Championship 2024', // Mock submission title
        lastMessage: message.message,
        lastMessageTime: message.timestamp,
        unreadCount: !message.read && message.sender === 'student' ? 1 : 0,
        messages: [message]
      });
    }
    
    return threads;
  }, []).sort((a, b) => new Date(b.lastMessageTime).getTime() - new Date(a.lastMessageTime).getTime());

  const filteredThreads = chatThreads.filter(thread =>
    thread.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    thread.rollNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    thread.submissionTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedThread) return;

    const message: Message = {
      id: Date.now().toString(),
      submissionId: '1',
      studentId: selectedThread.studentId,
      facultyId: '1',
      message: newMessage,
      sender: 'faculty',
      timestamp: new Date().toISOString(),
      read: false
    };

    // Add message to selected thread
    selectedThread.messages.push(message);
    selectedThread.lastMessage = newMessage;
    selectedThread.lastMessageTime = new Date().toISOString();

    setNewMessage('');
    
    toast({
      title: "Message Sent",
      description: "Your message has been sent to the student.",
    });
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (diffDays === 1) {
      return 'Yesterday';
    } else if (diffDays < 7) {
      return date.toLocaleDateString([], { weekday: 'short' });
    } else {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col lg:flex-row gap-6">
      {/* Chat List */}
      <div className={cn(
        "w-full lg:w-96 flex flex-col",
        selectedThread && "hidden lg:flex"
      )}>
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-gradient-primary rounded-lg">
            <MessageSquare className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Messages</h1>
            <p className="text-muted-foreground">Student communications</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search conversations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Threads List */}
        <div className="flex-1 overflow-y-auto space-y-2">
          <AnimatePresence>
            {filteredThreads.map((thread, index) => (
              <motion.div
                key={thread.studentId}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ scale: 1.01 }}
              >
                <Card 
                  className={cn(
                    "glass-card cursor-pointer transition-all duration-200 hover:shadow-md",
                    selectedThread?.studentId === thread.studentId && "ring-2 ring-primary"
                  )}
                  onClick={() => setSelectedThread(thread)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${thread.studentName}`} />
                        <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                          {thread.studentName.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-semibold text-foreground truncate">
                            {thread.studentName}
                          </h3>
                          <div className="flex items-center gap-2">
                            {thread.unreadCount > 0 && (
                              <Badge variant="destructive" className="h-5 w-5 text-xs p-0 flex items-center justify-center">
                                {thread.unreadCount}
                              </Badge>
                            )}
                            <span className="text-xs text-muted-foreground">
                              {formatTime(thread.lastMessageTime)}
                            </span>
                          </div>
                        </div>
                        
                        <p className="text-sm text-muted-foreground mb-1">
                          {thread.rollNo} • {thread.department}
                        </p>
                        
                        <p className="text-sm text-muted-foreground mb-2 truncate">
                          Re: {thread.submissionTitle}
                        </p>
                        
                        <p className="text-sm text-foreground/80 truncate">
                          {thread.lastMessage}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredThreads.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-8"
            >
              <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
                <MessageSquare className="w-6 h-6 text-muted-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">No Conversations</h3>
              <p className="text-sm text-muted-foreground">
                {searchTerm ? 'No conversations match your search.' : 'No student messages yet.'}
              </p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Chat Window */}
      <div className={cn(
        "flex-1 flex flex-col",
        !selectedThread && "hidden lg:flex"
      )}>
        {selectedThread ? (
          <>
            {/* Chat Header */}
            <div className="flex items-center gap-3 p-4 border-b border-border glass-card rounded-t-lg">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedThread(null)}
                className="lg:hidden"
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
              
              <Avatar className="w-10 h-10">
                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${selectedThread.studentName}`} />
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {selectedThread.studentName.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">{selectedThread.studentName}</h3>
                <p className="text-sm text-muted-foreground">
                  {selectedThread.rollNo} • {selectedThread.department}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground hidden sm:inline">
                  {selectedThread.submissionTitle}
                </span>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 glass-card">
              <AnimatePresence>
                {selectedThread.messages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className={cn(
                      "flex gap-3",
                      message.sender === 'faculty' ? "flex-row-reverse" : "flex-row"
                    )}
                  >
                    <Avatar className="w-8 h-8">
                      <AvatarImage 
                        src={message.sender === 'faculty' 
                          ? 'https://api.dicebear.com/7.x/avataaars/svg?seed=faculty'
                          : `https://api.dicebear.com/7.x/avataaars/svg?seed=${selectedThread.studentName}`
                        } 
                      />
                      <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                        {message.sender === 'faculty' ? 'F' : 'S'}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className={cn(
                      "max-w-[70%] space-y-1",
                      message.sender === 'faculty' ? "items-end" : "items-start"
                    )}>
                      <div className={cn(
                        "px-4 py-2 rounded-lg",
                        message.sender === 'faculty'
                          ? "bg-gradient-primary text-white"
                          : "glass-card border"
                      )}>
                        <p className="text-sm whitespace-pre-wrap">{message.message}</p>
                      </div>
                      
                      <div className={cn(
                        "flex items-center gap-1 text-xs text-muted-foreground",
                        message.sender === 'faculty' ? "justify-end" : "justify-start"
                      )}>
                        <Clock className="w-3 h-3" />
                        <span>{formatTime(message.timestamp)}</span>
                        {message.sender === 'faculty' && (
                          <CheckCircle2 className="w-3 h-3 text-primary" />
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-border glass-card rounded-b-lg">
              <div className="flex gap-2">
                <Textarea
                  placeholder="Type your message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  rows={2}
                  className="flex-1 resize-none"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim()}
                  className="bg-gradient-primary hover:opacity-90 self-end"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Press Enter to send, Shift+Enter for new line
              </p>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center glass-card rounded-lg">
            <div className="text-center">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Select a Conversation
              </h3>
              <p className="text-muted-foreground">
                Choose a student conversation from the left to start messaging.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}