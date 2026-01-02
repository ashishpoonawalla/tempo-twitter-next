import { Heart, MessageCircle, Repeat2, Share, MoreHorizontal } from "lucide-react";
import { useState } from "react";

export interface Tweet {
  id: string;
  author: string;
  username: string;
  content: string;
  timestamp: string;
  likes: number;
  retweets: number;
  replies: number;
  avatar?: string;
}

interface TweetCardProps {
  tweet: Tweet;
  onLike: (id: string) => void;
  onRetweet: (id: string) => void;
  onReply: (id: string) => void;
}

export function TweetCard({ tweet, onLike, onRetweet, onReply }: TweetCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isRetweeted, setIsRetweeted] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    onLike(tweet.id);
  };

  const handleRetweet = () => {
    setIsRetweeted(!isRetweeted);
    onRetweet(tweet.id);
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getAvatarColor = (username: string) => {
    const colors = [
      "from-blue-500 to-purple-500",
      "from-green-500 to-teal-500",
      "from-orange-500 to-red-500",
      "from-pink-500 to-rose-500",
      "from-indigo-500 to-blue-500",
      "from-yellow-500 to-orange-500",
    ];
    const index = username.charCodeAt(0) % colors.length;
    return colors[index];
  };

  return (
    <div className="tweet-card">
      <div className="flex gap-3">
        <div
          className={`w-10 h-10 rounded-full bg-gradient-to-br ${getAvatarColor(
            tweet.username
          )} flex items-center justify-center text-white font-semibold flex-shrink-0`}
        >
          {getInitials(tweet.author)}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-semibold text-[15px] text-[#18181B] truncate">
                {tweet.author}
              </span>
              <span className="text-[13px] text-[#71717A] font-mono flex-shrink-0">
                @{tweet.username}
              </span>
              <span className="text-[#71717A]">·</span>
              <span className="text-[13px] text-[#71717A] font-mono flex-shrink-0">
                {tweet.timestamp}
              </span>
            </div>
            <button className="p-1 rounded-full hover:bg-[#EFF6FF] text-[#71717A] transition-colors flex-shrink-0">
              <MoreHorizontal className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-2 text-[15px] text-[#18181B] leading-relaxed whitespace-pre-wrap">
            {tweet.content}
          </p>

          <div className="mt-3 flex items-center justify-between max-w-md">
            <button
              onClick={() => onReply(tweet.id)}
              className="flex items-center gap-2 text-[#71717A] hover:text-[#2563EB] transition-colors group"
            >
              <div className="p-2 rounded-full group-hover:bg-[#EFF6FF] transition-colors">
                <MessageCircle className="h-4 w-4" />
              </div>
              <span className="text-[13px] font-mono">{tweet.replies}</span>
            </button>

            <button
              onClick={handleRetweet}
              className={`flex items-center gap-2 transition-colors group ${
                isRetweeted ? "text-green-500" : "text-[#71717A] hover:text-green-500"
              }`}
            >
              <div className="p-2 rounded-full group-hover:bg-green-50 transition-colors">
                <Repeat2 className="h-4 w-4" />
              </div>
              <span className="text-[13px] font-mono">
                {tweet.retweets + (isRetweeted ? 1 : 0)}
              </span>
            </button>

            <button
              onClick={handleLike}
              className={`flex items-center gap-2 transition-all group ${
                isLiked ? "text-red-500" : "text-[#71717A] hover:text-red-500"
              }`}
            >
              <div className="p-2 rounded-full group-hover:bg-red-50 transition-colors">
                <Heart
                  className={`h-4 w-4 transition-transform ${
                    isLiked ? "fill-current scale-110" : ""
                  }`}
                />
              </div>
              <span className="text-[13px] font-mono">
                {tweet.likes + (isLiked ? 1 : 0)}
              </span>
            </button>

            <button className="flex items-center gap-2 text-[#71717A] hover:text-[#2563EB] transition-colors group">
              <div className="p-2 rounded-full group-hover:bg-[#EFF6FF] transition-colors">
                <Share className="h-4 w-4" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
