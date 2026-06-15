import AppLayout from "@/components/layout/AppLayout"

export default function ChatPage() {
  return (
    <AppLayout showChat={true} showRightPanel={true}>
      <div className="h-full">
        {/* Chat content will be handled by the ChatPanel in AppLayout */}
        <div className="flex items-center justify-center h-full text-muted-foreground">
          <div className="text-center">
            <h2 className="text-xl font-semibold mb-2">AI Study Assistant</h2>
            <p>Start a conversation with your AI tutor on the left</p>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
