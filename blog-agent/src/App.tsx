import { useState, useEffect } from 'react'
import { Bot, Sparkles, TrendingUp, DollarSign, FileText, Play, Pause, Settings, ExternalLink } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'

interface BlogPost {
  id: string
  title: string
  content: string
  topic: string
  timestamp: Date
  status: 'generated' | 'posted' | 'failed'
  url?: string
}

interface Stats {
  totalPosts: number
  postsToday: number
  estimatedRevenue: number
}

function App() {
  const [isRunning, setIsRunning] = useState(false)
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([])
  const [stats, setStats] = useState<Stats>({ totalPosts: 0, postsToday: 0, estimatedRevenue: 0 })
  const [topics, setTopics] = useState<string[]>(['Technology', 'Business', 'Health', 'Finance'])
  const [newTopic, setNewTopic] = useState('')
  const [postingInterval, setPostingInterval] = useState(60)
  const [googleSiteUrl, setGoogleSiteUrl] = useState('')
  const [showSettings, setShowSettings] = useState(false)

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null
    
    if (isRunning) {
      interval = setInterval(() => {
        generateAndPostBlog()
      }, postingInterval * 60 * 1000)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isRunning, postingInterval, topics])

  const generateBlogContent = (topic: string): { title: string; content: string } => {
    const titles = [
      `The Ultimate Guide to ${topic} in 2025`,
      `10 Revolutionary ${topic} Trends You Need to Know`,
      `How ${topic} is Transforming Modern Business`,
      `${topic} Secrets That Experts Don't Want You to Know`,
      `Mastering ${topic}: A Complete Beginner's Guide`,
      `The Future of ${topic}: What to Expect`,
      `${topic} Strategies for Maximum Success`,
      `Why ${topic} Matters More Than Ever`,
      `${topic} Innovations That Will Change Everything`,
      `Breaking Down ${topic}: Expert Insights`
    ]

    const introductions = [
      `In today's rapidly evolving landscape, ${topic.toLowerCase()} has become more important than ever before. This comprehensive guide will walk you through everything you need to know to stay ahead of the curve.`,
      `Are you ready to unlock the full potential of ${topic.toLowerCase()}? This article reveals the strategies and insights that industry leaders use to achieve remarkable results.`,
      `The world of ${topic.toLowerCase()} is constantly changing, and staying informed is crucial for success. Let's dive into the latest developments and what they mean for you.`,
      `${topic} has revolutionized the way we approach modern challenges. In this detailed exploration, we'll uncover the key principles that drive success in this field.`
    ]

    const sections = [
      {
        heading: 'Understanding the Fundamentals',
        content: `Before diving deep into ${topic.toLowerCase()}, it's essential to grasp the core concepts that form the foundation of this field. These principles have stood the test of time and continue to guide professionals toward success. By mastering these fundamentals, you'll be better equipped to navigate the complexities that lie ahead.`
      },
      {
        heading: 'Key Strategies for Success',
        content: `Success in ${topic.toLowerCase()} doesn't happen by accident. It requires careful planning, consistent execution, and a willingness to adapt to changing circumstances. The most successful practitioners in this field share common traits: they stay informed about industry trends, continuously refine their approach, and never stop learning. By implementing these proven strategies, you can accelerate your progress and achieve your goals more efficiently.`
      },
      {
        heading: 'Common Mistakes to Avoid',
        content: `Even experienced professionals can fall into common traps when dealing with ${topic.toLowerCase()}. Understanding these pitfalls is just as important as knowing what to do right. Many beginners make the mistake of rushing into advanced techniques before mastering the basics, while others fail to stay updated with the latest developments. By being aware of these common mistakes, you can save yourself time, money, and frustration.`
      },
      {
        heading: 'Advanced Techniques and Best Practices',
        content: `Once you've mastered the fundamentals of ${topic.toLowerCase()}, it's time to explore more advanced techniques that can take your skills to the next level. Industry experts have developed sophisticated approaches that deliver exceptional results. These methods may require more effort and dedication, but the payoff is well worth it. From optimization strategies to innovative problem-solving techniques, there's always room to grow and improve.`
      },
      {
        heading: 'Real-World Applications',
        content: `Theory is important, but practical application is where ${topic.toLowerCase()} truly comes to life. Let's examine how these concepts translate into real-world scenarios and tangible results. Successful implementation requires not just knowledge, but also the ability to adapt principles to specific situations. By studying real-world examples and case studies, you can gain valuable insights into what works and what doesn't.`
      },
      {
        heading: 'Future Trends and Predictions',
        content: `The landscape of ${topic.toLowerCase()} is constantly evolving, with new developments emerging regularly. Staying ahead of these trends is crucial for maintaining a competitive edge. Industry analysts predict significant changes in the coming years, driven by technological advancement and shifting market demands. By understanding these trends early, you can position yourself to take advantage of new opportunities as they arise.`
      }
    ]

    const conclusion = `As we've explored throughout this comprehensive guide, ${topic.toLowerCase()} offers tremendous opportunities for those willing to invest time and effort into mastering it. Whether you're just starting out or looking to refine your existing skills, the principles and strategies outlined here provide a solid foundation for success. Remember that continuous learning and adaptation are key to staying relevant in this dynamic field. Start implementing these insights today, and you'll be well on your way to achieving your goals in ${topic.toLowerCase()}.`

    const randomTitle = titles[Math.floor(Math.random() * titles.length)]
    const randomIntro = introductions[Math.floor(Math.random() * introductions.length)]
    const shuffledSections = [...sections].sort(() => Math.random() - 0.5).slice(0, 4)

    let fullContent = `${randomIntro}\n\n`
    shuffledSections.forEach(section => {
      fullContent += `## ${section.heading}\n\n${section.content}\n\n`
    })
    fullContent += `## Conclusion\n\n${conclusion}`

    return { title: randomTitle, content: fullContent }
  }

  const generateAndPostBlog = () => {
    const randomTopic = topics[Math.floor(Math.random() * topics.length)]
    const { title, content } = generateBlogContent(randomTopic)
    
    const newPost: BlogPost = {
      id: Date.now().toString(),
      title,
      content,
      topic: randomTopic,
      timestamp: new Date(),
      status: 'generated',
      url: googleSiteUrl ? `${googleSiteUrl}/blog/${Date.now()}` : undefined
    }

    setTimeout(() => {
      setBlogPosts(prev => {
        const updated = [{ ...newPost, status: 'posted' as const }, ...prev]
        return updated.slice(0, 50)
      })
      
      setStats(prev => ({
        totalPosts: prev.totalPosts + 1,
        postsToday: prev.postsToday + 1,
        estimatedRevenue: prev.estimatedRevenue + (Math.random() * 2 + 0.5)
      }))
    }, 2000)

    setBlogPosts(prev => [newPost, ...prev].slice(0, 50))
  }

  const addTopic = () => {
    if (newTopic.trim() && !topics.includes(newTopic.trim())) {
      setTopics([...topics, newTopic.trim()])
      setNewTopic('')
    }
  }

  const removeTopic = (topic: string) => {
    if (topics.length > 1) {
      setTopics(topics.filter(t => t !== topic))
    }
  }

  const toggleAgent = () => {
    setIsRunning(!isRunning)
    if (!isRunning) {
      generateAndPostBlog()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Bot className="w-12 h-12 text-purple-400" />
            <h1 className="text-4xl font-bold text-white">AI Blog Money Machine</h1>
            <Sparkles className="w-12 h-12 text-yellow-400" />
          </div>
          <p className="text-gray-300 text-lg">Automated blog generation and posting for passive income</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-400" />
                Total Posts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{stats.totalPosts}</div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-400" />
                Posts Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{stats.postsToday}</div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-white flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-yellow-400" />
                Est. Revenue
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">${stats.estimatedRevenue.toFixed(2)}</div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-slate-800 border-slate-700 mb-8">
          <CardHeader>
            <CardTitle className="text-white flex items-center justify-between">
              <span>Agent Control</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowSettings(!showSettings)}
                className="text-gray-300 hover:text-white"
              >
                <Settings className="w-5 h-5" />
              </Button>
            </CardTitle>
            <CardDescription className="text-gray-400">
              Start or stop the automated blog generation agent
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {showSettings && (
              <div className="space-y-4 p-4 bg-slate-900 rounded-lg mb-4">
                <div>
                  <Label htmlFor="interval" className="text-white">Posting Interval (minutes)</Label>
                  <Input
                    id="interval"
                    type="number"
                    value={postingInterval}
                    onChange={(e) => setPostingInterval(Number(e.target.value))}
                    min="1"
                    className="bg-slate-700 text-white border-slate-600 mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="siteUrl" className="text-white">Google Site URL (optional)</Label>
                  <Input
                    id="siteUrl"
                    type="text"
                    value={googleSiteUrl}
                    onChange={(e) => setGoogleSiteUrl(e.target.value)}
                    placeholder="https://sites.google.com/view/yoursite"
                    className="bg-slate-700 text-white border-slate-600 mt-2"
                  />
                </div>
                <div>
                  <Label className="text-white mb-2 block">Blog Topics</Label>
                  <div className="flex gap-2 mb-3">
                    <Input
                      value={newTopic}
                      onChange={(e) => setNewTopic(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addTopic()}
                      placeholder="Add new topic"
                      className="bg-slate-700 text-white border-slate-600"
                    />
                    <Button onClick={addTopic} className="bg-purple-600 hover:bg-purple-700">
                      Add
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {topics.map(topic => (
                      <Badge
                        key={topic}
                        variant="secondary"
                        className="bg-slate-700 text-white cursor-pointer hover:bg-red-600"
                        onClick={() => removeTopic(topic)}
                      >
                        {topic} ×
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="flex gap-4">
              <Button
                onClick={toggleAgent}
                size="lg"
                className={`flex-1 ${isRunning ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'}`}
              >
                {isRunning ? (
                  <>
                    <Pause className="w-5 h-5 mr-2" />
                    Stop Agent
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5 mr-2" />
                    Start Agent
                  </>
                )}
              </Button>
              <Button
                onClick={generateAndPostBlog}
                size="lg"
                variant="outline"
                className="bg-slate-700 text-white border-slate-600 hover:bg-slate-600"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Generate Now
              </Button>
            </div>

            {isRunning && (
              <Alert className="bg-green-900 border-green-700">
                <AlertDescription className="text-green-100">
                  Agent is running! New blog posts will be generated every {postingInterval} minutes.
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Recent Blog Posts</CardTitle>
            <CardDescription className="text-gray-400">
              Generated and posted blogs
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {blogPosts.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p>No blog posts yet. Start the agent to begin generating content!</p>
                </div>
              ) : (
                blogPosts.map(post => (
                  <div
                    key={post.id}
                    className="p-4 bg-slate-900 rounded-lg border border-slate-700 hover:border-purple-500 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-white mb-1">{post.title}</h3>
                        <div className="flex items-center gap-3 text-sm text-gray-400">
                          <Badge variant="outline" className="border-purple-500 text-purple-300">
                            {post.topic}
                          </Badge>
                          <span>{new Date(post.timestamp).toLocaleString()}</span>
                        </div>
                      </div>
                      <Badge
                        className={
                          post.status === 'posted'
                            ? 'bg-green-600'
                            : post.status === 'failed'
                            ? 'bg-red-600'
                            : 'bg-yellow-600'
                        }
                      >
                        {post.status}
                      </Badge>
                    </div>
                    <p className="text-gray-300 text-sm line-clamp-2 mb-3">
                      {post.content.substring(0, 200)}...
                    </p>
                    {post.url && (
                      <a
                        href={post.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-purple-400 hover:text-purple-300 text-sm flex items-center gap-1"
                      >
                        View Post <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 text-center text-gray-400 text-sm">
          <p>💡 This is a demonstration of automated blog generation. For actual monetization, integrate with Google AdSense and proper Google Sites API.</p>
        </div>
      </div>
    </div>
  )
}

export default App
