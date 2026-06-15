"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { X, FileText, BookOpen, Brain, Clock, Sparkles } from "lucide-react"

interface RightPanelProps {
  className?: string
  onCollapse?: () => void
}

export default function RightPanel({ className, onCollapse }: RightPanelProps) {
  const [activeTab, setActiveTab] = useState("notes")

  return (
    <div className={cn("flex flex-col h-full bg-surface", className)} style={{ background: "var(--bg-surface)" }}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b" style={{ borderColor: "var(--border-subtle)", background: "var(--header-bg)", backdropFilter: "blur(16px)" }}>
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-violet-400" />
          <h3 className="text-[15px] font-semibold text-primary">Context Panel</h3>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onCollapse}
          className="h-8 w-8 p-0 hover:bg-violet-500/10 hover:text-violet-300 text-muted-foreground"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col min-h-0">
        <TabsList className="grid w-full grid-cols-3 mx-4 mt-4 bg-black/40 border border-violet-500/20 shrink-0">
          <TabsTrigger value="notes" className="text-[11px] data-[state=active]:bg-violet-500/20 data-[state=active]:text-violet-300">
            <FileText className="h-3 w-3 mr-1" /> Notes
          </TabsTrigger>
          <TabsTrigger value="topics" className="text-[11px] data-[state=active]:bg-violet-500/20 data-[state=active]:text-violet-300">
            <BookOpen className="h-3 w-3 mr-1" /> Topics
          </TabsTrigger>
          <TabsTrigger value="practice" className="text-[11px] data-[state=active]:bg-violet-500/20 data-[state=active]:text-violet-300">
            <Brain className="h-3 w-3 mr-1" /> Practice
          </TabsTrigger>
        </TabsList>

        <div className="flex-1 overflow-hidden mt-2 relative">
          {/* Notes Tab */}
          <TabsContent value="notes" className="absolute inset-0 m-0 data-[state=inactive]:hidden">
            <div className="h-full w-full p-4 overflow-y-auto custom-scrollbar">
              <div className="space-y-4 pb-4">
                <Card className="border-violet-500/20 bg-black/40 backdrop-blur-md">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-semibold flex items-center gap-2 text-violet-300">
                      <Clock className="h-3.5 w-3.5" /> Recent Notes
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="p-3 bg-violet-500/5 hover:bg-violet-500/10 transition-colors rounded-lg border border-violet-500/10 cursor-pointer">
                      <p className="text-sm font-medium text-gray-200">Database Normalization</p>
                      <p className="text-[10px] text-muted-foreground mt-1">2 hours ago</p>
                    </div>
                    <div className="p-3 bg-violet-500/5 hover:bg-violet-500/10 transition-colors rounded-lg border border-violet-500/10 cursor-pointer">
                      <p className="text-sm font-medium text-gray-200">Java OOP Concepts</p>
                      <p className="text-[10px] text-muted-foreground mt-1">Yesterday</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-violet-500/20 bg-black/40 backdrop-blur-md">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-semibold text-violet-300">Quick Notes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 text-sm">
                      <div className="p-3 border-l-2 border-violet-500 bg-gradient-to-r from-violet-500/10 to-transparent">
                        <p className="text-gray-300 text-xs leading-relaxed">SQL joins combine rows from multiple tables</p>
                      </div>
                      <div className="p-3 border-l-2 border-fuchsia-500 bg-gradient-to-r from-fuchsia-500/10 to-transparent">
                        <p className="text-gray-300 text-xs leading-relaxed">Polymorphism allows objects of different types to be treated as same type</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Topics Tab */}
          <TabsContent value="topics" className="absolute inset-0 m-0 data-[state=inactive]:hidden">
            <div className="h-full w-full p-4 overflow-y-auto custom-scrollbar">
              <div className="space-y-4 pb-4">
                <Card className="border-violet-500/20 bg-black/40 backdrop-blur-md">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-semibold text-violet-300">Related Topics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-2.5 bg-violet-500/5 rounded-lg border border-violet-500/10">
                        <span className="text-xs text-gray-200">Database Design</span>
                        <span className="text-[10px] font-semibold bg-violet-500 text-white px-2 py-0.5 rounded-full shadow-[0_0_10px_rgba(139,92,246,0.5)]">85%</span>
                      </div>
                      <div className="flex items-center justify-between p-2.5 bg-violet-500/5 rounded-lg border border-violet-500/10">
                        <span className="text-xs text-gray-200">SQL Queries</span>
                        <span className="text-[10px] font-semibold bg-indigo-500 text-white px-2 py-0.5 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]">72%</span>
                      </div>
                      <div className="flex items-center justify-between p-2.5 bg-violet-500/5 rounded-lg border border-violet-500/10">
                        <span className="text-xs text-gray-200">Java Classes</span>
                        <span className="text-[10px] font-semibold bg-fuchsia-500 text-white px-2 py-0.5 rounded-full shadow-[0_0_10px_rgba(217,70,239,0.5)]">68%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Practice Tab */}
          <TabsContent value="practice" className="absolute inset-0 m-0 data-[state=inactive]:hidden">
            <div className="h-full w-full p-4 overflow-y-auto custom-scrollbar">
              <div className="space-y-4 pb-4">
                <Card className="border-violet-500/20 bg-black/40 backdrop-blur-md">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-semibold text-violet-300">Recommended Practice</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <Button variant="outline" className="w-full justify-start text-xs border-violet-500/30 hover:bg-violet-500/20 hover:text-white bg-violet-500/5 text-gray-300 transition-all">
                        <Brain className="h-3.5 w-3.5 mr-2 text-violet-400" /> SQL Join Questions
                      </Button>
                      <Button variant="outline" className="w-full justify-start text-xs border-indigo-500/30 hover:bg-indigo-500/20 hover:text-white bg-indigo-500/5 text-gray-300 transition-all">
                        <Brain className="h-3.5 w-3.5 mr-2 text-indigo-400" /> Java Inheritance Quiz
                      </Button>
                      <Button variant="outline" className="w-full justify-start text-xs border-fuchsia-500/30 hover:bg-fuchsia-500/20 hover:text-white bg-fuchsia-500/5 text-gray-300 transition-all">
                        <Brain className="h-3.5 w-3.5 mr-2 text-fuchsia-400" /> Database Normalization
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-violet-500/20 bg-black/40 backdrop-blur-md">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-semibold text-violet-300">Recent Progress</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 text-xs">
                      <div className="flex justify-between items-center border-b border-violet-500/10 pb-2">
                        <span className="text-gray-400">Questions Answered</span>
                        <span className="font-semibold text-gray-200">24</span>
                      </div>
                      <div className="flex justify-between items-center border-b border-violet-500/10 pb-2">
                        <span className="text-gray-400">Accuracy Rate</span>
                        <span className="font-semibold text-emerald-400">78%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Study Streak</span>
                        <span className="font-semibold text-orange-400 flex items-center gap-1">5 days <span>🔥</span></span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  )
}
