import AppLayout from "@/components/layout/AppLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { 
  User, 
  Bell, 
  Palette, 
  Database, 
  Brain, 
  Shield,
  Download,
  Upload,
  Globe
} from "lucide-react"

export default function SettingsPage() {
  return (
    <AppLayout showChat={false} showRightPanel={false}>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Settings</h1>
          <p className="text-muted-foreground">Manage your preferences and platform configuration</p>
        </div>

        {/* Profile Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Profile Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Name</label>
                <Input defaultValue="Student" />
              </div>
              <div>
                <label className="text-sm font-medium">Email</label>
                <Input defaultValue="student@example.com" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Learning Goals</label>
              <Input placeholder="e.g., Master SQL and Java in 3 months" />
            </div>
            <Button>Save Profile</Button>
          </CardContent>
        </Card>

        {/* Learning Preferences */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5" />
              Learning Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Preferred Subjects</label>
              <div className="flex flex-wrap gap-2 mt-2">
                <Badge variant="secondary">Database Design</Badge>
                <Badge variant="secondary">SQL</Badge>
                <Badge variant="secondary">Java</Badge>
                <Badge variant="outline">+ Add Subject</Badge>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Difficulty Level</p>
                  <p className="text-sm text-muted-foreground">Adjust question complexity</p>
                </div>
                <select className="border rounded px-3 py-1">
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Learning Pace</p>
                  <p className="text-sm text-muted-foreground">Speed of content delivery</p>
                </div>
                <select className="border rounded px-3 py-1">
                  <option>Relaxed</option>
                  <option>Moderate</option>
                  <option>Intensive</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Assistant Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5" />
              AI Assistant Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Response Style</p>
                <p className="text-sm text-muted-foreground">How the AI communicates</p>
              </div>
              <select className="border rounded px-3 py-1">
                <option>Friendly</option>
                <option>Professional</option>
                <option>Technical</option>
              </select>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Explanation Depth</p>
                <p className="text-sm text-muted-foreground">Level of detail in responses</p>
              </div>
              <select className="border rounded px-3 py-1">
                <option>Concise</option>
                <option>Detailed</option>
                <option>Comprehensive</option>
              </select>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Code Examples</p>
                <p className="text-sm text-muted-foreground">Include code in explanations</p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        {/* Appearance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5" />
              Appearance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Theme</p>
                <p className="text-sm text-muted-foreground">Choose your preferred theme</p>
              </div>
              <select className="border rounded px-3 py-1">
                <option>System</option>
                <option>Light</option>
                <option>Dark</option>
              </select>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Compact Mode</p>
                <p className="text-sm text-muted-foreground">Reduce spacing between elements</p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Study Reminders</p>
                <p className="text-sm text-muted-foreground">Daily learning notifications</p>
              </div>
              <Switch defaultChecked />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Achievement Alerts</p>
                <p className="text-sm text-muted-foreground">Celebrate your progress</p>
              </div>
              <Switch defaultChecked />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Weekly Reports</p>
                <p className="text-sm text-muted-foreground">Summary of your learning activity</p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        {/* Data & Privacy */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Data & Privacy
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Data Collection</p>
                <p className="text-sm text-muted-foreground">Help improve the AI with your data</p>
              </div>
              <Switch defaultChecked />
            </div>
            
            <div className="flex gap-2">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
              <Button variant="outline">
                <Upload className="h-4 w-4 mr-2" />
                Import Data
              </Button>
              <Button variant="destructive">
                Clear All Data
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
