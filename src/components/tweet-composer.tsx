import { useState } from "react";
import { Image, Smile, Calendar, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface TweetComposerProps {
  onPost: (content: string) => void;
}

export function TweetComposer({ onPost }: TweetComposerProps) {
  const [content, setContent] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const maxChars = 280;
  const charsLeft = maxChars - content.length;

  const handlePost = () => {
    if (content.trim()) {
      onPost(content);
      setContent("");
      setIsFocused(false);
    }
  };

  return (
    <div 
      className={`bg-white border-b border-[#E4E4E7] transition-all duration-300 ${
        isFocused ? "p-5" : "p-4"
      }`}
    >
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
          U
        </div>
        
        <div className="flex-1">
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onFocus={() => setIsFocused(true)}
            placeholder="What's happening?"
            className={`border-0 resize-none text-[15px] p-0 focus-visible:ring-0 placeholder:text-[#71717A] transition-all ${
              isFocused ? "min-h-[80px]" : "min-h-[40px]"
            }`}
          />
          
          {isFocused && (
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-1">
                <button className="p-2 rounded-full hover:bg-[#EFF6FF] text-[#2563EB] transition-colors">
                  <Image className="h-5 w-5" />
                </button>
                <button className="p-2 rounded-full hover:bg-[#EFF6FF] text-[#2563EB] transition-colors">
                  <Smile className="h-5 w-5" />
                </button>
                <button className="p-2 rounded-full hover:bg-[#EFF6FF] text-[#2563EB] transition-colors">
                  <Calendar className="h-5 w-5" />
                </button>
                <button className="p-2 rounded-full hover:bg-[#EFF6FF] text-[#2563EB] transition-colors">
                  <MapPin className="h-5 w-5" />
                </button>
              </div>
              
              <div className="flex items-center gap-3">
                <span 
                  className={`text-sm font-mono ${
                    charsLeft < 0 ? "text-red-500" : "text-[#71717A]"
                  }`}
                >
                  {charsLeft}
                </span>
                <Button
                  onClick={handlePost}
                  disabled={!content.trim() || charsLeft < 0}
                  className="h-9 px-6 bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-semibold rounded-md disabled:opacity-50"
                >
                  Post
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
