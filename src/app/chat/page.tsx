import { Suspense } from "react";
import { ChatPageClient } from "./ChatPageClient";

export default function ChatPage() {
  return (
    <Suspense
      fallback={
        <div className="h-screen flex items-center justify-center bg-jig-sky">
          <p className="text-jig-navy">Loading tutor...</p>
        </div>
      }
    >
      <ChatPageClient />
    </Suspense>
  );
}
