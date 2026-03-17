import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, AlertCircle, CheckCircle, Zap } from 'lucide-react';

interface MetricData {
  name: string;
  value: number;
  change: number;
}

interface ErrorPattern {
  errorType: string;
  frequency: number;
  successRate: number;
}

export default function LearningDashboard() {
  const [metrics, setMetrics] = useState<MetricData[]>([
    { name: 'Code Quality', value: 75, change: 12 },
    { name: 'Success Rate', value: 82, change: 8 },
    { name: 'Error Reduction', value: 65, change: 15 },
    { name: 'Learning Speed', value: 88, change: 5 },
  ]);

  const [errorPatterns, setErrorPatterns] = useState<ErrorPattern[]>([
    { errorType: 'SyntaxError', frequency: 24, successRate: 0.92 },
    { errorType: 'TypeError', frequency: 18, successRate: 0.85 },
    { errorType: 'ReferenceError', frequency: 12, successRate: 0.88 },
    { errorType: 'LogicError', frequency: 8, successRate: 0.75 },
  ]);

  const [progressData, setProgressData] = useState([
    { day: 'Mon', accuracy: 65, errors: 15 },
    { day: 'Tue', accuracy: 70, errors: 12 },
    { day: 'Wed', accuracy: 75, errors: 10 },
    { day: 'Thu', accuracy: 78, errors: 8 },
    { day: 'Fri', accuracy: 82, errors: 6 },
    { day: 'Sat', accuracy: 85, errors: 5 },
    { day: 'Sun', accuracy: 88, errors: 4 },
  ]);

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <Card key={metric.name} className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-2">{metric.name}</p>
                <p className="text-3xl font-bold text-slate-900">{metric.value}%</p>
              </div>
              <div className={`p-3 rounded-lg ${metric.change > 0 ? 'bg-green-100' : 'bg-red-100'}`}>
                <TrendingUp className={`w-6 h-6 ${metric.change > 0 ? 'text-green-600' : 'text-red-600'}`} />
              </div>
            </div>
            <p className={`text-sm mt-3 ${metric.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {metric.change > 0 ? '+' : ''}{metric.change}% from last week
            </p>
          </Card>
        ))}
      </div>

      {/* Progress Chart */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Weekly Progress</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={progressData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="accuracy" stroke="#3b82f6" name="Accuracy %" />
            <Line type="monotone" dataKey="errors" stroke="#ef4444" name="Errors" />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Error Patterns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Error Pattern Analysis</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={errorPatterns}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="errorType" angle={-45} textAnchor="end" height={80} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="frequency" fill="#8b5cf6" name="Frequency" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Error Details */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Error Resolution Success</h3>
          <div className="space-y-3">
            {errorPatterns.map((pattern) => (
              <div key={pattern.errorType} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-3">
                  {pattern.successRate > 0.85 ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-orange-500" />
                  )}
                  <div>
                    <p className="font-medium text-slate-900">{pattern.errorType}</p>
                    <p className="text-xs text-slate-500">{pattern.frequency} occurrences</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-slate-900">{(pattern.successRate * 100).toFixed(0)}%</p>
                  <p className="text-xs text-slate-500">success rate</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Learning Insights */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <div className="flex items-start gap-3">
          <Zap className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-blue-900 mb-2">AI Learning Insights</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>✓ Syntax errors reduced by 60% over the past week</li>
              <li>✓ Type-related errors now resolved in 85% of attempts</li>
              <li>✓ Code quality improving at 12% per week</li>
              <li>→ Focus on logic errors for next improvement cycle</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Recent Learning Events */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Learning Events</h3>
        <div className="space-y-3">
          {[
            { type: 'success', title: 'Successfully fixed async/await issue', time: '2 hours ago' },
            { type: 'improvement', title: 'Improved error handling pattern recognition', time: '4 hours ago' },
            { type: 'milestone', title: 'Reached 85% code quality score', time: '1 day ago' },
            { type: 'error', title: 'Encountered null pointer exception', time: '1 day ago' },
          ].map((event, idx) => (
            <div key={idx} className="flex items-start gap-3 p-3 border-l-4 border-slate-200 hover:bg-slate-50">
              <div className={`w-3 h-3 rounded-full mt-1.5 ${
                event.type === 'success' ? 'bg-green-500' :
                event.type === 'improvement' ? 'bg-blue-500' :
                event.type === 'milestone' ? 'bg-purple-500' :
                'bg-red-500'
              }`} />
              <div className="flex-1">
                <p className="font-medium text-slate-900">{event.title}</p>
                <p className="text-xs text-slate-500">{event.time}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
