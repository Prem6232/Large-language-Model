import AppLayout from "@/components/layout/AppLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Brain, Clock, Target, TrendingUp, Play, Award } from "lucide-react"

export default function PracticePage() {
  return (
    <AppLayout showChat={false} showRightPanel={true}>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Practice</h1>
            <p className="text-muted-foreground">AI-generated practice questions and assessments</p>
          </div>
          <Button>
            <Play className="h-4 w-4 mr-2" />
            Start New Session
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Questions Answered</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">156</div>
              <p className="text-xs text-muted-foreground">+12 this week</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Accuracy Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">78%</div>
              <p className="text-xs text-muted-foreground">+5% improvement</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Study Streak</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">5 days</div>
              <p className="text-xs text-muted-foreground">Keep it up!</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Time</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2.3m</div>
              <p className="text-xs text-muted-foreground">per question</p>
            </CardContent>
          </Card>
        </div>

        {/* Subject Progress */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Subject Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Database Design</span>
                  <span>85%</span>
                </div>
                <Progress value={85} />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>SQL Queries</span>
                  <span>72%</span>
                </div>
                <Progress value={72} />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Java OOP</span>
                  <span>68%</span>
                </div>
                <Progress value={68} />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Algorithms</span>
                  <span>45%</span>
                </div>
                <Progress value={45} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recommended Practice</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Brain className="h-4 w-4 mr-2" />
                SQL Join Questions
                <Badge variant="secondary" className="ml-auto">New</Badge>
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Brain className="h-4 w-4 mr-2" />
                Java Inheritance Quiz
                <Badge variant="outline" className="ml-auto">15 min</Badge>
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Brain className="h-4 w-4 mr-2" />
                Database Normalization
                <Badge variant="outline" className="ml-auto">20 min</Badge>
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Brain className="h-4 w-4 mr-2" />
                Algorithm Complexity
                <Badge variant="outline" className="ml-auto">25 min</Badge>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Practice Sessions */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Practice Sessions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h3 className="font-medium">SQL Joins Mastery</h3>
                  <p className="text-sm text-muted-foreground">10 questions • 85% accuracy</p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">2 hours ago</div>
                  <Badge variant="secondary">Completed</Badge>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h3 className="font-medium">Java Polymorphism</h3>
                  <p className="text-sm text-muted-foreground">8 questions • 75% accuracy</p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Yesterday</div>
                  <Badge variant="secondary">Completed</Badge>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h3 className="font-medium">Database Normalization</h3>
                  <p className="text-sm text-muted-foreground">12 questions • 92% accuracy</p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">2 days ago</div>
                  <Badge variant="secondary">Completed</Badge>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h3 className="font-medium">Algorithm Analysis</h3>
                  <p className="text-sm text-muted-foreground">15 questions • 68% accuracy</p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">3 days ago</div>
                  <Badge variant="outline">In Progress</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
