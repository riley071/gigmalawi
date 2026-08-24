"use client";

import { useEffect, useState } from "react";
import {
  getConversations,
  getMessagesWithUser,
  getProfile,
  sendMessage,
} from "@/lib/api";
import DashboardShell from "../../app/dashboard/DashboardShell";
import { useRouter } from "next/navigation";

type Conversation = {
  user: {
    id: string;
    fullName: string;
    email: string;
    role: string;
  };
  lastMessage: {
    id: string;
    content: string;
    createdAt: string;
    senderId: string;
    receiverId: string;
    status: string;
  };
};

type Message = {
  id: string;
  content: string;
  createdAt: string;
  status: string;
  senderId: string;
  receiverId: string;
  sender: {
    id: string;
    fullName: string;
    email: string;
    role: string;
  };
  receiver: {
    id: string;
    fullName: string;
    email: string;
    role: string;
  };
};

export default function MessagesPage() {
  const router = useRouter();
  const [role, setRole] = useState<string>("");
  const [myUserId, setMyUserId] = useState<string>("");
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedUser, setSelectedUser] = useState<Conversation["user"] | null>(
    null,
  );
  const [messages, setMessages] = useState<Message[]>([]);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const loadConversations = async () => {
    if (!token) return;

    const data = await getConversations(token);
    if (Array.isArray(data)) {
      setConversations(data);
      if (!selectedUser && data.length > 0) {
        setSelectedUser(data[0].user);
      }
    }
  };

  const loadMessages = async (otherUserId: string) => {
    if (!token) return;

    const data = await getMessagesWithUser(token, otherUserId);
    if (Array.isArray(data)) {
      setMessages(data);
    }
  };

  useEffect(() => {
    const init = async () => {
      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const profile = await getProfile(token);
        setRole(profile.role);
        setMyUserId(profile.id || "");

        const convos = await getConversations(token);
        if (Array.isArray(convos)) {
          setConversations(convos);
          if (convos.length > 0) {
            setSelectedUser(convos[0].user);
            const msgs = await getMessagesWithUser(token, convos[0].user.id);
            if (Array.isArray(msgs)) setMessages(msgs);
          }
        }
      } catch {
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    init();
  }, [router]);

  const handleSelectConversation = async (user: Conversation["user"]) => {
    setSelectedUser(user);
    await loadMessages(user.id);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!token || !selectedUser || !content.trim()) return;

    setSending(true);

    try {
      const res = await sendMessage(token, {
        receiverId: selectedUser.id,
        content: content.trim(),
      });

      if (res.data) {
        setContent("");
        await loadMessages(selectedUser.id);
        await loadConversations();
      }
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return <main className="min-h-screen bg-[#f6f3ef] p-10">Loading...</main>;
  }

  return (
    <DashboardShell
      role={role}
      title="Messages"
      subtitle="Communicate with clients and freelancers from one workspace."
    >
      <div className="grid lg:grid-cols-[320px_1fr] gap-4 h-[70vh]">
        <div className="bg-white border border-stone-200 rounded-[16px] overflow-hidden flex flex-col">
          <div className="p-4 border-b border-stone-100">
            <h3 className="text-[16px] font-bold text-[#111110]">
              Conversations
            </h3>
          </div>

          <div className="flex-1 overflow-y-auto">
            {conversations.length === 0 ? (
              <div className="p-6 text-[14px] text-stone-500">
                No conversations yet.
              </div>
            ) : (
              conversations.map((conversation) => (
                <button
                  key={conversation.user.id}
                  onClick={() => handleSelectConversation(conversation.user)}
                  className={`w-full text-left p-4 border-b border-stone-100 hover:bg-stone-50 transition ${
                    selectedUser?.id === conversation.user.id ? "bg-red-50" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[14px] font-semibold text-[#111110]">
                        {conversation.user.fullName}
                      </p>
                      <p className="text-[12px] text-stone-400">
                        {conversation.user.role}
                      </p>
                      <p className="mt-1 text-[13px] text-stone-500 line-clamp-2">
                        {conversation.lastMessage.content}
                      </p>
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        <div className="bg-white border border-stone-200 rounded-[16px] overflow-hidden flex flex-col">
          {selectedUser ? (
            <>
              <div className="p-4 border-b border-stone-100">
                <p className="text-[15px] font-semibold text-[#111110]">
                  {selectedUser.fullName}
                </p>
                <p className="text-[12px] text-stone-400">
                  {selectedUser.role}
                </p>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#fcfbf9]">
                {messages.length === 0 ? (
                  <p className="text-[14px] text-stone-500">No messages yet.</p>
                ) : (
                  messages.map((message) => {
                    const mine = message.senderId === myUserId;

                    return (
                      <div
                        key={message.id}
                        className={`flex ${mine ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[75%] rounded-[16px] px-4 py-3 text-[14px] ${
                            mine
                              ? "bg-red-700 text-white"
                              : "bg-white border border-stone-200 text-[#111110]"
                          }`}
                        >
                          <p>{message.content}</p>
                          <p
                            className={`mt-1 text-[11px] ${
                              mine ? "text-white/70" : "text-stone-400"
                            }`}
                          >
                            {new Date(message.createdAt).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <form
                onSubmit={handleSend}
                className="p-4 border-t border-stone-100 flex gap-3"
              >
                <input
                  type="text"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 rounded-[10px] border border-stone-200 px-4 py-3 text-[14px] outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100"
                />
                <button
                  type="submit"
                  disabled={sending}
                  className="rounded-[10px] bg-red-700 px-5 py-3 text-sm font-semibold text-white hover:bg-red-800 disabled:bg-red-400"
                >
                  {sending ? "Sending..." : "Send"}
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-stone-500">
              Select a conversation to start messaging.
            </div>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
