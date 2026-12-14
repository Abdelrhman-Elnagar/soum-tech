
import { Bell, UserRound } from "lucide-react";

type DashboardHeaderProps = {
  title: string;
  userName?: string;
};

export function DashboardHeader({
  title,
  userName = "المستخدم",
}: DashboardHeaderProps) {
  return (
    <header className="flex h-20 items-center justify-between border-b border-gray-100 bg-white px-6">
      {/* Page Title */}
      <h1 className="text-lg font-semibold text-gray-800">
        {title}
      </h1>

      {/* User Actions */}
      <div className="flex items-center gap-5">
        <button
          type="button"
          aria-label="الإشعارات"
          className="relative text-gray-500 transition-colors hover:text-gray-800"
        >
          <Bell size={21} />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-full bg-gray-100 text-gray-600">
            <UserRound size={21} />
          </div>

          <span className="text-sm font-medium text-gray-700">
            {userName}
          </span>
        </div>
      </div>
    </header>
  );
}
