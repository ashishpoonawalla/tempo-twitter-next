import { Home, Search, Bell, Mail, User, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { icon: Home, label: "Home", active: true },
  { icon: Search, label: "Explore", active: false },
  { icon: Bell, label: "Notifications", active: false },
  { icon: Mail, label: "Messages", active: false },
  { icon: User, label: "Profile", active: false },
  { icon: MoreHorizontal, label: "More", active: false },
];

export function NavigationSidebar() {
  return (
    <div className="w-[280px] h-screen fixed left-0 top-0 border-r border-[#E4E4E7] bg-white px-6 py-4 flex flex-col">
      <div className="mb-8">
        <h1 
          className="text-[32px] font-black text-[#2563EB]" 
          style={{ fontFamily: 'Fraunces, serif' }}
        >
          X
        </h1>
      </div>
      
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={`flex items-center gap-4 px-4 py-3 rounded-lg w-full transition-colors ${
              item.active
                ? "bg-[#EFF6FF] text-[#2563EB]"
                : "text-[#18181B] hover:bg-[#F4F4F5]"
            }`}
          >
            <item.icon className="h-6 w-6" />
            <span className="text-[15px] font-semibold">{item.label}</span>
          </button>
        ))}
      </nav>
      
      <Button
        className="w-full h-12 bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-semibold rounded-md text-[15px] mt-4"
      >
        Post
      </Button>
      
      <div className="mt-4 pt-4 border-t border-[#E4E4E7]">
        <button className="flex items-center gap-3 w-full px-2 py-2 rounded-lg hover:bg-[#F4F4F5] transition-colors">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold">
            U
          </div>
          <div className="flex-1 text-left">
            <p className="text-sm font-semibold text-[#18181B]">User</p>
            <p className="text-xs text-[#71717A] font-mono">@user</p>
          </div>
          <MoreHorizontal className="h-5 w-5 text-[#71717A]" />
        </button>
      </div>
    </div>
  );
}
