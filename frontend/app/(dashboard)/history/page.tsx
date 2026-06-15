import AppLayout from "@/components/layout/AppLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, MessageCircle, Clock, Filter, Calendar } from "lucide-react"

export default function HistoryPage() {
  return (
    <AppLayout showChat={false} showRightPanel={true}>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">History</h1>
            <p className="text-muted-foreground">Complete conversation history and learning journey</p>
          </div>
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
        </div>

        {/* Search and Filter */}
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search conversations..." 
              className="pl-10"
            />
          </div>
          <Button variant="outline">
            <Calendar className="h-4 w-4 mr-2" />
            Date Range
          </Button>
        </div>

        {/* Conversation List */}
        <div className="space-y-4">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <CardTitle className="text-lg">Database Normalization Explained</CardTitle>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>March 25, 2026 at 8:30 PM</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Badge variant="secondary">Database</Badge>
                  <Badge variant="outline">12 messages</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Started with questions about 1NF, 2NF, and 3NF. Explored practical examples of normalization and discussed when to denormalize for performance...
              </p>
              <div className="flex items-center justify-between">
                <Button variant="ghost" size="sm">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Continue Conversation
                </Button>
                <Button variant="ghost" size="sm">
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <CardTitle className="text-lg">Java Inheritance Concepts</CardTitle>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>March 24, 2026 at 6:15 PM</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Badge variant="secondary">Java</Badge>
                  <Badge variant="outline">18 messages</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Deep dive into inheritance, polymorphism, and abstraction. Covered method overriding, super keyword usage, and real-world examples...
              </p>
              <div className="flex items-center justify-between">
                <Button variant="ghost" size="sm">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Continue Conversation
                </Button>
                <Button variant="ghost" size="sm">
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <CardTitle className="text-lg">SQL Join Types Practice</CardTitle>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>March 23, 2026 at 4:45 PM</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Badge variant="secondary">SQL</Badge>
                  <Badge variant="outline">15 messages</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Practical exercises on INNER JOIN, LEFT JOIN, RIGHT JOIN, and FULL OUTER JOIN. Included complex scenarios with multiple tables...
              </p>
              <div className="flex items-center justify-between">
                <Button variant="ghost" size="sm">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Continue Conversation
                </Button>
                <Button variant="ghost" size="sm">
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <CardTitle className="text-lg">Algorithm Complexity Analysis</CardTitle>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>March 22, 2026 at 3:20 PM</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Badge variant="secondary">Algorithms</Badge>
                  <Badge variant="outline">22 messages</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Comprehensive discussion on Big O notation, time and space complexity, and analysis of common algorithms...
              </p>
              <div className="flex items-center justify-between">
                <Button variant="ghost" size="sm">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Continue Conversation
                </Button>
                <Button variant="ghost" size="sm">
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <CardTitle className="text-lg">Data Structures Overview</CardTitle>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>March 21, 2026 at 7:00 PM</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Badge variant="secondary">Programming</Badge>
                  <Badge variant="outline">25 messages</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Covered arrays, linked lists, stacks, queues, trees, and graphs. Discussed use cases and implementation details...
              </p>
              <div className="flex items-center justify-between">
                <Button variant="ghost" size="sm">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Continue Conversation
                </Button>
                <Button variant="ghost" size="sm">
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}
