"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { timeAgo } from "@/lib/utils";
import { MessageCircle, Send, Trash2, Reply } from "lucide-react";

interface Comment {
  id: string;
  created_at: string;
  stream_id: string;
  user_id: string;
  username: string;
  content: string;
  parent_id: string | null;
}

export function CommentsSection({ streamId }: { streamId: string }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    fetchComments();
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
  }, []);

  const fetchComments = async () => {
    const { data } = await supabase
      .from("comments")
      .select("*")
      .eq("stream_id", streamId)
      .order("created_at", { ascending: true });
    setComments(data || []);
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !user) return;

    await supabase.from("comments").insert({
      stream_id: streamId,
      user_id: user.id,
      username:
        user.user_metadata?.username ||
        user.email?.split("@")[0] ||
        "anonymous",
      content: newComment.trim(),
      parent_id: replyTo,
    });

    setNewComment("");
    setReplyTo(null);
    fetchComments();
  };

  const handleDelete = async (id: string) => {
    await supabase.from("comments").delete().eq("id", id);
    fetchComments();
  };

  const topLevel = comments.filter((c) => !c.parent_id);
  const replies = (parentId: string) =>
    comments.filter((c) => c.parent_id === parentId);

  return (
    <div>
      <h2 className="flex items-center gap-2 text-sm font-medium mb-6">
        <MessageCircle className="h-4 w-4" />
        Comments ({comments.length})
      </h2>

      {/* Comment Form */}
      {user ? (
        <form onSubmit={handleSubmit} className="mb-6">
          {replyTo && (
            <div className="mb-2 flex items-center gap-2 text-xs text-[var(--gray-500)]">
              <Reply className="h-3 w-3" />
              Replying to a comment
              <button
                type="button"
                onClick={() => setReplyTo(null)}
                className="text-[var(--gray-400)] hover:text-white"
              >
                Cancel
              </button>
            </div>
          )}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Write a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-sm text-white placeholder:text-[var(--gray-600)] focus:border-[var(--accent)] focus:outline-none transition-colors"
            />
            <button
              type="submit"
              disabled={!newComment.trim()}
              className="flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-sm font-medium text-black hover:bg-[var(--gray-200)] disabled:opacity-30 transition-colors"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
        </form>
      ) : (
        <p className="mb-6 text-sm text-[var(--gray-500)]">
          <a href="/auth" className="text-[var(--accent)] hover:underline">
            Sign in
          </a>{" "}
          to leave a comment.
        </p>
      )}

      {/* Comments List */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-16 rounded-lg bg-[var(--gray-900)] animate-pulse"
            />
          ))}
        </div>
      ) : topLevel.length === 0 ? (
        <p className="text-sm text-[var(--gray-600)] text-center py-8">
          No comments yet. Be the first!
        </p>
      ) : (
        <div className="space-y-3">
          {topLevel.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              replies={replies(comment.id)}
              userId={user?.id}
              onReply={(id) => setReplyTo(id)}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function CommentItem({
  comment,
  replies,
  userId,
  onReply,
  onDelete,
}: {
  comment: Comment;
  replies: Comment[];
  userId?: string;
  onReply: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <div>
      <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-3">
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-medium text-[var(--gray-300)]">
              {comment.username}
            </span>
            <span className="text-[var(--gray-600)]">
              {timeAgo(comment.created_at)}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => onReply(comment.id)}
              className="p-1 text-[var(--gray-600)] hover:text-white transition-colors"
            >
              <Reply className="h-3 w-3" />
            </button>
            {userId === comment.user_id && (
              <button
                onClick={() => onDelete(comment.id)}
                className="p-1 text-[var(--gray-600)] hover:text-red-400 transition-colors"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>
        <p className="text-sm text-[var(--gray-400)]">{comment.content}</p>
      </div>

      {/* Replies */}
      {replies.length > 0 && (
        <div className="ml-6 mt-2 space-y-2">
          {replies.map((reply) => (
            <div
              key={reply.id}
              className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-3"
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-medium text-[var(--gray-300)]">
                    {reply.username}
                  </span>
                  <span className="text-[var(--gray-600)]">
                    {timeAgo(reply.created_at)}
                  </span>
                </div>
                {userId === reply.user_id && (
                  <button
                    onClick={() => onDelete(reply.id)}
                    className="p-1 text-[var(--gray-600)] hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                )}
              </div>
              <p className="text-sm text-[var(--gray-400)]">{reply.content}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
