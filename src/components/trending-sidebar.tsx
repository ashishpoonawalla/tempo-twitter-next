import { Search, MoreHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const trendingTopics = [
  { category: "Technology", topic: "#WebDevelopment", tweets: "125K" },
  { category: "Programming", topic: "#ReactJS", tweets: "89K" },
  { category: "Design", topic: "#UIDesign", tweets: "67K" },
  { category: "Tech News", topic: "#AI", tweets: "234K" },
  { category: "Trending", topic: "#DevCommunity", tweets: "156K" },
];

const suggestedUsers = [
  { name: "Jane Developer", username: "janedev", bio: "Full-stack developer" },
  { name: "Alex Designer", username: "alexdesigns", bio: "UI/UX enthusiast" },
  { name: "Sam Engineer", username: "samcodes", bio: "Software architect" },
];

export function TrendingSidebar() {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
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
    <div className="w-[350px] h-screen fixed right-0 top-0 px-6 py-4 overflow-y-auto">
      <div className="sticky top-0 bg-[#FAFAF9] pb-4 z-10">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#71717A]" />
          <Input
            placeholder="Search"
            className="pl-10 h-11 bg-[#F4F4F5] border-[#E4E4E7] rounded-full"
          />
        </div>
      </div>

      <div className="bg-white rounded-lg border border-[#E4E4E7] p-4 mb-4 shadow-sm">
        <h2 className="text-[20px] font-bold mb-4" style={{ fontFamily: 'Fraunces, serif' }}>
          What's happening
        </h2>
        <div className="space-y-4">
          {trendingTopics.map((trend, index) => (
            <div
              key={index}
              className="flex justify-between items-start hover:bg-[#F4F4F5] -mx-2 px-2 py-2 rounded-lg transition-colors cursor-pointer"
            >
              <div className="flex-1">
                <p className="text-[13px] text-[#71717A]">{trend.category}</p>
                <p className="text-[15px] font-semibold text-[#18181B] mt-0.5">
                  {trend.topic}
                </p>
                <p className="text-[13px] text-[#71717A] font-mono mt-0.5">
                  {trend.tweets} posts
                </p>
              </div>
              <button className="p-1 rounded-full hover:bg-[#EFF6FF] text-[#71717A] transition-colors">
                <MoreHorizontal className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
        <button className="text-[15px] text-[#2563EB] hover:underline mt-4 font-semibold">
          Show more
        </button>
      </div>

      <div className="bg-white rounded-lg border border-[#E4E4E7] p-4 mb-4 shadow-sm">
        <h2 className="text-[20px] font-bold mb-4" style={{ fontFamily: 'Fraunces, serif' }}>
          Who to follow
        </h2>
        <div className="space-y-4">
          {suggestedUsers.map((user, index) => (
            <div key={index} className="flex items-start gap-3">
              <div
                className={`w-10 h-10 rounded-full bg-gradient-to-br ${getAvatarColor(
                  user.username
                )} flex items-center justify-center text-white font-semibold flex-shrink-0`}
              >
                {getInitials(user.name)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[15px] font-semibold text-[#18181B] truncate">
                  {user.name}
                </p>
                <p className="text-[13px] text-[#71717A] font-mono truncate">
                  @{user.username}
                </p>
              </div>
              <Button
                variant="outline"
                className="h-8 px-4 text-[13px] font-semibold rounded-full border-[#E4E4E7] hover:bg-[#F4F4F5]"
              >
                Follow
              </Button>
            </div>
          ))}
        </div>
        <button className="text-[15px] text-[#2563EB] hover:underline mt-4 font-semibold">
          Show more
        </button>
      </div>

      <div className="text-[13px] text-[#71717A] space-x-3">
        <a href="#" className="hover:underline">Terms of Service</a>
        <a href="#" className="hover:underline">Privacy Policy</a>
        <a href="#" className="hover:underline">Cookie Policy</a>
        <a href="#" className="hover:underline">Accessibility</a>
        <a href="#" className="hover:underline">Ads info</a>
        <p className="mt-2">© 2024 X Corp.</p>
      </div>
    </div>
  );
}
