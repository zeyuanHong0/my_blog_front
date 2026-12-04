import { useMemo, useState } from "react";

import { MessageCircle, Reply } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

type CommentSectionProps = {
  blogId?: string;
};

type CommentItem = {
  id: string;
  content: string;
  createTime: string;
  parentId?: string;
  user: {
    name: string;
  };
  replyTo?: string;
};

const MOCK_COMMENTS: CommentItem[] = [
  {
    id: "1",
    content: "文章写得很清晰，目录导航也很好用 👍",
    createTime: "2026-11-30 20:00",
    user: { name: "访客A" },
  },
  {
    id: "2",
    content: "请问后续会补一个配套 demo 吗？",
    createTime: "2026-11-30 20:15",
    parentId: "1",
    user: { name: "访客B" },
    replyTo: "访客A",
  },
  {
    id: "3",
    content: "排版很舒服，期待下一篇～",
    createTime: "2026-11-30 20:20",
    user: { name: "访客C" },
  },
];

const getInitials = (name: string) => name.slice(0, 1).toUpperCase();

const CommentSection = ({ blogId }: CommentSectionProps) => {
  const [activeReplyId, setActiveReplyId] = useState<string | null>(null); // 当前正在回复的评论ID
  const topLevelComments = useMemo(
    () => MOCK_COMMENTS.filter((item) => !item.parentId),
    [],
  );
  const repliesByParent = useMemo(() => {
    return MOCK_COMMENTS.reduce<Record<string, CommentItem[]>>((acc, item) => {
      if (!item.parentId) return acc;
      if (!acc[item.parentId]) acc[item.parentId] = [];
      acc[item.parentId].push(item);
      return acc;
    }, {});
  }, []);

  const renderReplyEditor = (commentId: string, replyTo: string) => {
    if (activeReplyId !== commentId) return null;
    return (
      <div className="mt-3 space-y-2">
        <Textarea
          placeholder={`回复 @${replyTo}...`}
          className="min-h-20 resize-y text-sm"
        />
        <div className="flex justify-end gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setActiveReplyId(null)}
          >
            取消
          </Button>
          <Button size="sm">发送回复</Button>
        </div>
      </div>
    );
  };

  const renderCommentItem = (item: CommentItem, isReply = false) => (
    <div key={item.id} className={isReply ? "pt-3" : ""}>
      <div className="mb-2 flex items-center gap-2">
        <Avatar className="size-8">
          <AvatarFallback className="text-xs font-semibold">
            {getInitials(item.user.name)}
          </AvatarFallback>
        </Avatar>
        <span className="text-sm font-medium">{item.user.name}</span>
        <span className="text-muted-foreground text-xs">{item.createTime}</span>
      </div>

      {item.replyTo && (
        <p className="text-muted-foreground mb-1 text-xs">
          回复 @{item.replyTo}
        </p>
      )}
      <p className="text-sm leading-6">{item.content}</p>

      <div className="mt-2 flex justify-end">
        <Button
          variant="ghost"
          size="sm"
          className="h-7 px-2 text-xs"
          onClick={() =>
            setActiveReplyId((prev) => (prev === item.id ? null : item.id))
          }
        >
          <Reply className="size-3.5" />
          回复
        </Button>
      </div>

      {renderReplyEditor(item.id, item.user.name)}
    </div>
  );

  return (
    <section
      data-blog-id={blogId}
      className="bg-card/40 mt-4 rounded-2xl px-4 py-5 md:px-6 md:py-6"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <MessageCircle className="size-5" />
          评论
          <span className="text-muted-foreground text-sm font-normal">
            ({MOCK_COMMENTS.length})
          </span>
        </h2>
      </div>

      <div className="space-y-3">
        <Textarea placeholder="写下你的评论..." className="min-h-24 resize-y" />
        <div className="flex justify-end">
          <Button size="sm">发表评论</Button>
        </div>
      </div>

      <Separator className="my-5" />

      <div className="divide-border/60 divide-y">
        {topLevelComments.map((item) => (
          <article key={item.id} className="py-4 first:pt-0 last:pb-0">
            {renderCommentItem(item)}
            {repliesByParent[item.id]?.length ? (
              <div className="border-border/50 mt-2 ml-6 border-l pl-4">
                {repliesByParent[item.id].map((reply) =>
                  renderCommentItem(reply, true),
                )}
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
};

export default CommentSection;
