import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  AtSign,
  ChevronDown,
  Hash,
  Lock,
  LogOut,
  MessageSquare,
  Mic,
  MoreVertical,
  Paperclip,
  Phone,
  Plus,
  Search,
  Send,
  Settings,
  Smile,
  User,
  Users,
  Video,
} from "lucide-react";
import { useState } from "react";

/* ─── Types ─── */
interface UserType {
  id: string;
  name: string;
  initials: string;
  status: "online" | "away" | "offline";
}

interface Message {
  id: string;
  userId: string;
  text: string;
  timestamp: string;
}

interface Channel {
  id: string;
  name: string;
  type: "public" | "private";
  unread: number;
}

interface Workspace {
  id: string;
  name: string;
  initials: string;
  channels: Channel[];
  members: UserType[];
  messages: Record<string, Message[]>;
}

/* ─── Mock Data ─── */
const MOCK_USERS: UserType[] = [
  { id: "u1", name: "John Reilly", initials: "JR", status: "online" },
  { id: "u2", name: "Sarah Chen", initials: "SC", status: "online" },
  { id: "u3", name: "Mike Ross", initials: "MR", status: "away" },
  { id: "u4", name: "Emily Davis", initials: "ED", status: "offline" },
];

const MOCK_WORKSPACES: Workspace[] = [
  {
    id: "ws1",
    name: "Engineering",
    initials: "EN",
    channels: [
      { id: "c1", name: "general", type: "public", unread: 0 },
      { id: "c2", name: "frontend", type: "private", unread: 3 },
      { id: "c3", name: "backend", type: "private", unread: 0 },
      { id: "c4", name: "deployments", type: "public", unread: 1 },
    ],
    members: MOCK_USERS,
    messages: {
      c1: [
        {
          id: "m1",
          userId: "u1",
          text: "Welcome to the Engineering workspace!",
          timestamp: "9:00 AM",
        },
        {
          id: "m2",
          userId: "u2",
          text: "Great to be here. Let's build something amazing.",
          timestamp: "9:05 AM",
        },
        {
          id: "m3",
          userId: "u3",
          text: "Has anyone reviewed the latest PR?",
          timestamp: "9:12 AM",
        },
        {
          id: "m4",
          userId: "u1",
          text: "I'll take a look this morning.",
          timestamp: "9:15 AM",
        },
      ],
      c2: [
        {
          id: "m5",
          userId: "u2",
          text: "New design tokens are ready for review.",
          timestamp: "10:00 AM",
        },
        {
          id: "m6",
          userId: "u1",
          text: "The pearl shell theme looks stunning.",
          timestamp: "10:05 AM",
        },
        {
          id: "m7",
          userId: "u3",
          text: "Can we add a shimmer effect to the borders?",
          timestamp: "10:08 AM",
        },
      ],
      c3: [
        {
          id: "m8",
          userId: "u4",
          text: "API schema updated in staging.",
          timestamp: "11:00 AM",
        },
        {
          id: "m9",
          userId: "u1",
          text: "Thanks Emily, I'll sync the frontend types.",
          timestamp: "11:05 AM",
        },
      ],
      c4: [
        {
          id: "m10",
          userId: "u2",
          text: "Deployment to production complete.",
          timestamp: "2:00 PM",
        },
        {
          id: "m11",
          userId: "u1",
          text: "All systems green. Nice work team!",
          timestamp: "2:05 PM",
        },
      ],
    },
  },
  {
    id: "ws2",
    name: "Product",
    initials: "PR",
    channels: [
      { id: "c5", name: "general", type: "public", unread: 0 },
      { id: "c6", name: "roadmap", type: "private", unread: 0 },
      { id: "c7", name: "feedback", type: "public", unread: 5 },
    ],
    members: [MOCK_USERS[0], MOCK_USERS[1], MOCK_USERS[3]],
    messages: {
      c5: [
        {
          id: "m12",
          userId: "u1",
          text: "Product sync at 3 PM today.",
          timestamp: "8:30 AM",
        },
        {
          id: "m13",
          userId: "u3",
          text: "I'll prepare the slides.",
          timestamp: "8:35 AM",
        },
      ],
      c6: [
        {
          id: "m14",
          userId: "u1",
          text: "Q3 roadmap draft is ready for review.",
          timestamp: "1:00 PM",
        },
      ],
      c7: [
        {
          id: "m15",
          userId: "u2",
          text: "Users love the new video call feature!",
          timestamp: "3:00 PM",
        },
        {
          id: "m16",
          userId: "u4",
          text: "Feedback score is up 15% this week.",
          timestamp: "3:10 PM",
        },
      ],
    },
  },
  {
    id: "ws3",
    name: "Design",
    initials: "DS",
    channels: [
      { id: "c8", name: "general", type: "public", unread: 0 },
      { id: "c9", name: "ui-kit", type: "private", unread: 2 },
    ],
    members: [MOCK_USERS[0], MOCK_USERS[2]],
    messages: {
      c8: [
        {
          id: "m17",
          userId: "u1",
          text: "Design review scheduled for Friday.",
          timestamp: "4:00 PM",
        },
      ],
      c9: [
        {
          id: "m18",
          userId: "u2",
          text: "Updated the button component with new variants.",
          timestamp: "4:30 PM",
        },
        {
          id: "m19",
          userId: "u1",
          text: "The iridescent shimmer is a nice touch.",
          timestamp: "4:35 PM",
        },
      ],
    },
  },
];

/* ─── Helpers ─── */
function getUser(id: string) {
  return MOCK_USERS.find((u) => u.id === id) ?? MOCK_USERS[0];
}

function statusColor(status: UserType["status"]) {
  switch (status) {
    case "online":
      return "bg-emerald-500";
    case "away":
      return "bg-amber-500";
    case "offline":
      return "bg-muted-foreground/40";
  }
}

/* ─── Auth Modal ─── */
function AuthModal({
  open,
  onClose,
  onAuth,
}: {
  open: boolean;
  onClose: () => void;
  onAuth: (method: string) => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-center font-display text-xl">
            Sign in to <span className="shimmer-text">Pearl Cloud</span>
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <Button
            variant="outline"
            className="w-full justify-center gap-2 border-border hover:bg-muted transition-smooth"
            onClick={() => onAuth("ii")}
            data-ocid="auth.internet_identity_button"
          >
            <User className="h-4 w-4" />
            Internet Identity
          </Button>
          <Button
            variant="outline"
            className="w-full justify-center gap-2 border-border hover:bg-muted transition-smooth"
            onClick={() => onAuth("google")}
            data-ocid="auth.google_button"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24">
              <title>Google logo</title>
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.84z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continue with Google
          </Button>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">
                or sign in with email
              </span>
            </div>
          </div>
          <div className="space-y-2">
            <Input
              placeholder="Email address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border-input bg-background"
              data-ocid="auth.email_input"
            />
            <Input
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border-input bg-background"
              data-ocid="auth.password_input"
            />
            <Button
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth"
              onClick={() => onAuth("email")}
              data-ocid="auth.email_signin_button"
            >
              Sign In
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ─── Workspace Sidebar ─── */
function WorkspaceSidebar({
  workspaces,
  activeId,
  onSelect,
}: {
  workspaces: Workspace[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="flex flex-col items-center gap-3 py-4 px-2 bg-card border-r border-border w-16 shrink-0">
      <TooltipProvider>
        {workspaces.map((ws) => (
          <Tooltip key={ws.id}>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={() => onSelect(ws.id)}
                className={`relative flex items-center justify-center w-10 h-10 rounded-xl font-display font-bold text-sm transition-smooth ${
                  ws.id === activeId
                    ? "bg-primary text-primary-foreground shimmer-border"
                    : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                }`}
                data-ocid={`workspace.tab.${ws.id}`}
              >
                {ws.initials}
              </button>
            </TooltipTrigger>
            <TooltipContent side="right">
              <p>{ws.name}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </TooltipProvider>
      <div className="mt-auto">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                className="flex items-center justify-center w-10 h-10 rounded-xl bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground transition-smooth"
                data-ocid="workspace.add_button"
              >
                <Plus className="h-5 w-5" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="right">
              <p>Add workspace</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  );
}

/* ─── Channel List ─── */
function ChannelList({
  workspace,
  activeChannelId,
  onSelectChannel,
}: {
  workspace: Workspace;
  activeChannelId: string;
  onSelectChannel: (id: string) => void;
}) {
  return (
    <div className="flex flex-col w-64 bg-sidebar border-r border-border shrink-0">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <h2 className="font-display font-semibold text-sidebar-foreground truncate">
          {workspace.name}
        </h2>
        <ChevronDown className="h-4 w-4 text-sidebar-foreground/60" />
      </div>

      <div className="flex-1 overflow-y-auto py-2">
        <div className="px-4 py-2">
          <div className="flex items-center gap-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            <ChevronDown className="h-3 w-3" />
            Channels
          </div>
          <div className="space-y-0.5">
            {workspace.channels.map((ch) => (
              <button
                type="button"
                key={ch.id}
                onClick={() => onSelectChannel(ch.id)}
                className={`flex items-center gap-2 w-full px-2 py-1.5 rounded-md text-sm transition-smooth ${
                  ch.id === activeChannelId
                    ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                }`}
                data-ocid={`channel.item.${ch.id}`}
              >
                {ch.type === "private" ? (
                  <Lock className="h-3.5 w-3.5 shrink-0" />
                ) : (
                  <Hash className="h-3.5 w-3.5 shrink-0" />
                )}
                <span className="truncate">{ch.name}</span>
                {ch.unread > 0 && (
                  <Badge
                    variant="secondary"
                    className="ml-auto h-5 min-w-5 px-1.5 text-xs bg-primary text-primary-foreground"
                  >
                    {ch.unread}
                  </Badge>
                )}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="flex items-center gap-2 w-full px-2 py-1.5 rounded-md text-sm text-muted-foreground hover:text-sidebar-foreground transition-smooth mt-1"
            data-ocid="channel.add_button"
          >
            <Plus className="h-3.5 w-3.5" />
            Add channel
          </button>
        </div>

        <div className="px-4 py-2 mt-2">
          <div className="flex items-center gap-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            <ChevronDown className="h-3 w-3" />
            Members
          </div>
          <div className="space-y-1">
            {workspace.members.map((member) => (
              <div
                key={member.id}
                className="flex items-center gap-2 px-2 py-1 rounded-md text-sm text-sidebar-foreground/80"
              >
                <div className="relative">
                  <Avatar className="h-6 w-6">
                    <AvatarFallback className="text-xs bg-muted">
                      {member.initials}
                    </AvatarFallback>
                  </Avatar>
                  <span
                    className={`absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-sidebar ${statusColor(member.status)}`}
                  />
                </div>
                <span className="truncate">{member.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Chat Area ─── */
function ChatArea({
  workspace,
  channelId,
  currentUser,
  onSendMessage,
}: {
  workspace: Workspace;
  channelId: string;
  currentUser: UserType;
  onSendMessage: (text: string) => void;
}) {
  const [input, setInput] = useState("");
  const channel = workspace.channels.find((c) => c.id === channelId);
  const messages = workspace.messages[channelId] ?? [];

  const handleSend = () => {
    if (!input.trim()) return;
    onSendMessage(input.trim());
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col flex-1 bg-background min-w-0">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-border bg-card">
        <div className="flex items-center gap-3 min-w-0">
          {channel?.type === "private" ? (
            <Lock className="h-4 w-4 text-muted-foreground shrink-0" />
          ) : (
            <Hash className="h-4 w-4 text-muted-foreground shrink-0" />
          )}
          <div className="min-w-0">
            <h3 className="font-display font-semibold text-foreground truncate">
              {channel?.name}
            </h3>
            <p className="text-xs text-muted-foreground truncate">
              {workspace.members.length} members
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-foreground transition-smooth"
            data-ocid="chat.video_call_button"
          >
            <Video className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-foreground transition-smooth"
            data-ocid="chat.phone_call_button"
          >
            <Phone className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-foreground transition-smooth"
            data-ocid="chat.search_button"
          >
            <Search className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-foreground transition-smooth"
            data-ocid="chat.more_button"
          >
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {messages.map((msg) => {
          const user = getUser(msg.userId);
          const isMe = msg.userId === currentUser.id;
          return (
            <div
              key={msg.id}
              className={`flex gap-3 ${isMe ? "flex-row-reverse" : ""}`}
              data-ocid={`chat.message.${msg.id}`}
            >
              <Avatar className="h-8 w-8 shrink-0">
                <AvatarFallback className="text-xs bg-muted">
                  {user.initials}
                </AvatarFallback>
              </Avatar>
              <div className={`max-w-[70%] ${isMe ? "items-end" : ""}`}>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-sm font-semibold text-foreground">
                    {user.name}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {msg.timestamp}
                  </span>
                </div>
                <div
                  className={`px-3 py-2 rounded-2xl text-sm ${
                    isMe
                      ? "bg-primary text-primary-foreground rounded-br-md"
                      : "bg-muted text-foreground rounded-bl-md"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Input */}
      <div className="px-6 py-3 border-t border-border bg-card">
        <div className="flex items-end gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 shrink-0 text-muted-foreground hover:text-foreground transition-smooth"
            data-ocid="chat.attach_button"
          >
            <Paperclip className="h-4 w-4" />
          </Button>
          <div className="flex-1 relative">
            <Input
              placeholder={`Message #${channel?.name}`}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="pr-20 border-input bg-background"
              data-ocid="chat.message_input"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-muted-foreground hover:text-foreground"
                data-ocid="chat.emoji_button"
              >
                <Smile className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-muted-foreground hover:text-foreground"
                data-ocid="chat.mention_button"
              >
                <AtSign className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 shrink-0 text-muted-foreground hover:text-foreground transition-smooth"
            data-ocid="chat.mic_button"
          >
            <Mic className="h-4 w-4" />
          </Button>
          <Button
            className="h-9 px-4 bg-emerald-600 text-white hover:bg-emerald-700 transition-smooth shrink-0"
            onClick={handleSend}
            data-ocid="chat.send_button"
          >
            <Send className="h-4 w-4 mr-1.5" />
            Send
          </Button>
        </div>
      </div>
    </div>
  );
}

/* ─── Main App ─── */
export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [_showAuth, setShowAuth] = useState(false);
  const [activeWorkspaceId, setActiveWorkspaceId] = useState(
    MOCK_WORKSPACES[0].id,
  );
  const [activeChannelId, setActiveChannelId] = useState(
    MOCK_WORKSPACES[0].channels[0].id,
  );
  const [workspaces, setWorkspaces] = useState<Workspace[]>(MOCK_WORKSPACES);

  const currentWorkspace =
    workspaces.find((w) => w.id === activeWorkspaceId) ?? workspaces[0];
  const currentUser = MOCK_USERS[0];

  const handleAuth = (method: string) => {
    console.log("Auth method:", method);
    setIsAuthenticated(true);
    setShowAuth(false);
  };

  const handleSendMessage = (text: string) => {
    const newMessage: Message = {
      id: `m${Date.now()}`,
      userId: currentUser.id,
      text,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setWorkspaces((prev) =>
      prev.map((ws) =>
        ws.id === activeWorkspaceId
          ? {
              ...ws,
              messages: {
                ...ws.messages,
                [activeChannelId]: [
                  ...(ws.messages[activeChannelId] ?? []),
                  newMessage,
                ],
              },
            }
          : ws,
      ),
    );
  };

  const handleWorkspaceChange = (id: string) => {
    setActiveWorkspaceId(id);
    const ws = workspaces.find((w) => w.id === id);
    if (ws) {
      setActiveChannelId(ws.channels[0]?.id ?? "");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <AuthModal
          open={!isAuthenticated}
          onClose={() => {}}
          onAuth={handleAuth}
        />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-6 max-w-lg px-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-card shimmer-border shimmer-glow mb-4">
              <MessageSquare className="h-10 w-10 text-primary" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Welcome to <span className="shimmer-text">Pearl Cloud</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Your workspace for team communication, video calls, and
              collaboration.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg shimmer-border transition-smooth"
                onClick={() => setShowAuth(true)}
                data-ocid="landing.signin_button"
              >
                Sign In
              </Button>
              <Button
                variant="outline"
                className="border-border hover:bg-muted px-8 py-6 text-lg transition-smooth"
                data-ocid="landing.learn_more_button"
              >
                Learn More
              </Button>
            </div>
            <div className="flex items-center justify-center gap-6 pt-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span>Group video calls</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                <span>Team messaging</span>
              </div>
              <div className="flex items-center gap-2">
                <Paperclip className="h-4 w-4" />
                <span>File sharing</span>
              </div>
            </div>
          </div>
        </div>
        <footer className="py-4 text-center text-sm text-muted-foreground border-t border-border bg-card">
          &copy; {new Date().getFullYear()}. Built with love using{" "}
          <a
            href="https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=pearl-cloud"
            className="text-primary hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            caffeine.ai
          </a>
        </footer>
      </div>
    );
  }

  return (
    <TooltipProvider>
      <div className="flex h-screen bg-background overflow-hidden">
        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-2 bg-card border-b border-border">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-primary-foreground font-display font-bold text-sm shimmer-border">
              PC
            </div>
            <span className="font-display font-semibold text-foreground hidden sm:inline">
              Pearl Cloud
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-foreground transition-smooth"
              data-ocid="header.settings_button"
            >
              <Settings className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-foreground transition-smooth"
              onClick={() => setIsAuthenticated(false)}
              data-ocid="header.logout_button"
            >
              <LogOut className="h-4 w-4" />
            </Button>
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                {currentUser.initials}
              </AvatarFallback>
            </Avatar>
          </div>
        </div>

        {/* Three-panel layout */}
        <div className="flex flex-1 pt-12">
          <WorkspaceSidebar
            workspaces={workspaces}
            activeId={activeWorkspaceId}
            onSelect={handleWorkspaceChange}
          />
          <ChannelList
            workspace={currentWorkspace}
            activeChannelId={activeChannelId}
            onSelectChannel={setActiveChannelId}
          />
          <ChatArea
            workspace={currentWorkspace}
            channelId={activeChannelId}
            currentUser={currentUser}
            onSendMessage={handleSendMessage}
          />
        </div>
      </div>
    </TooltipProvider>
  );
}
