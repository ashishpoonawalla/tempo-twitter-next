import { useState } from "react";
import { TweetCard, Tweet } from "./tweet-card";
import { TweetComposer } from "./tweet-composer";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const initialTweets: Tweet[] = [
  {
    id: "1",
    author: "Sarah Johnson",
    username: "sarahj",
    content: "Just launched my new portfolio site! Built with React and Tailwind CSS. The animation transitions came out better than expected 🎨✨",
    timestamp: "2h",
    likes: 45,
    retweets: 12,
    replies: 8,
  },
  {
    id: "2",
    author: "Mike Chen",
    username: "mikechen",
    content: "Hot take: TypeScript makes you a better JavaScript developer even when you're not using TypeScript. The mental model shifts how you think about code structure.",
    timestamp: "4h",
    likes: 128,
    retweets: 34,
    replies: 23,
  },
  {
    id: "3",
    author: "Emily Rodriguez",
    username: "emilyrod",
    content: "Working on a new design system for our product. The challenge isn't creating components—it's creating components that actually get used consistently across teams.",
    timestamp: "6h",
    likes: 89,
    retweets: 21,
    replies: 15,
  },
  {
    id: "4",
    author: "David Park",
    username: "davidpark",
    content: "Finally fixed that bug that's been haunting me for 3 days. Turns out it was a typo. Classic. 😅",
    timestamp: "8h",
    likes: 234,
    retweets: 45,
    replies: 32,
  },
  {
    id: "5",
    author: "Alex Turner",
    username: "alexturner",
    content: "The best code is code you don't write. Spent today deleting 500 lines and the app runs faster than ever.",
    timestamp: "10h",
    likes: 167,
    retweets: 56,
    replies: 19,
  },
  {
    id: "6",
    author: "Lisa Wang",
    username: "lisawang",
    content: "Reminder: Your side project doesn't need to be perfect. It just needs to exist. Ship it and iterate. 🚀",
    timestamp: "12h",
    likes: 312,
    retweets: 89,
    replies: 41,
  },
];

export function MainFeed() {
  const [tweets, setTweets] = useState<Tweet[]>(initialTweets);
  const [activeTab, setActiveTab] = useState("foryou");

  const handlePost = (content: string) => {
    const newTweet: Tweet = {
      id: Date.now().toString(),
      author: "You",
      username: "user",
      content,
      timestamp: "now",
      likes: 0,
      retweets: 0,
      replies: 0,
    };
    setTweets([newTweet, ...tweets]);
  };

  const handleLike = (id: string) => {
    // Handle like action
  };

  const handleRetweet = (id: string) => {
    // Handle retweet action
  };

  const handleReply = (id: string) => {
    // Handle reply action
  };

  return (
    <div className="w-[600px] border-l border-r border-[#E4E4E7] min-h-screen bg-white">
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-[#E4E4E7]">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full h-14 bg-transparent rounded-none border-b-0 p-0">
            <TabsTrigger
              value="foryou"
              className="flex-1 h-14 rounded-none data-[state=active]:bg-transparent data-[state=active]:shadow-none relative font-semibold text-[15px] data-[state=active]:text-[#18181B] text-[#71717A]"
            >
              For You
              {activeTab === "foryou" && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#2563EB] rounded-full" />
              )}
            </TabsTrigger>
            <TabsTrigger
              value="following"
              className="flex-1 h-14 rounded-none data-[state=active]:bg-transparent data-[state=active]:shadow-none relative font-semibold text-[15px] data-[state=active]:text-[#18181B] text-[#71717A]"
            >
              Following
              {activeTab === "following" && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#2563EB] rounded-full" />
              )}
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="sticky top-14 z-10">
        <TweetComposer onPost={handlePost} />
      </div>

      <div>
        {tweets.map((tweet, index) => (
          <div
            key={tweet.id}
            className="p-4 border-b border-[#E4E4E7] animate-in fade-in duration-300"
            style={{
              animationDelay: `${index * 60}ms`,
            }}
          >
            <TweetCard
              tweet={tweet}
              onLike={handleLike}
              onRetweet={handleRetweet}
              onReply={handleReply}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
