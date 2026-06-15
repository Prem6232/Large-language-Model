import AppLayout from "@/components/layout/AppLayout"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AppLayout showChat={false} showRightPanel={true}>
      {children}
    </AppLayout>
  )
}
