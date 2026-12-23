import React, { useMemo } from 'react';
import {
  getComplianceAnalytics,
  getPredictiveAlerts,
  getPublishedChanges,
  getCategoryInfo,
  CHANGE_CATEGORIES } from
'../data/mockData';
import { User } from '../types';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend } from
'recharts';
import {
  TrendingUpIcon,
  AlertTriangleIcon,
  ShieldAlertIcon,
  ClockIcon,
  CheckCircle2Icon,
  UsersIcon,
  BellIcon,
  UserIcon,
  FileTextIcon } from
'lucide-react';
interface AnalyticsViewProps {
  user: User;
}
export function AnalyticsView({ user }: AnalyticsViewProps) {
  const analytics = useMemo(() => getComplianceAnalytics(), []);
  const alerts = useMemo(() => getPredictiveAlerts(), []);
  // Category completion data for bar chart
  const categoryChartData = useMemo(() => {
    return Object.entries(analytics.categoryStats).map(([cat, stats]) => {
      const catInfo = getCategoryInfo(cat as any);
      return {
        name: catInfo.label,
        completion:
        stats.total > 0 ?
        Math.round(stats.acknowledged / stats.total * 100) :
        0,
        total: stats.total,
        acknowledged: stats.acknowledged
      };
    });
  }, [analytics]);
  // Staff performance for bar chart
  const staffChartData = useMemo(() => {
    return analytics.staffPerformance.map((sp) => ({
      name: sp.name.split(' ')[0],
      acknowledged: sp.acknowledged,
      pending: sp.pending,
      overdue: sp.overdue
    }));
  }, [analytics]);
  return (
    <div>
      <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">
        Compliance Analytics
      </h2>

      {/* Top-level stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <MetricCard
          icon={
          <TrendingUpIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          }
          label="Completion Rate"
          value={`${analytics.overallCompletionRate}%`}
          bgColor="bg-blue-50 dark:bg-blue-900/30"
          subtext={`${analytics.totalAcknowledged} of ${analytics.totalAssigned} acknowledged`} />
        
        <MetricCard
          icon={
          <ClockIcon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          }
          label="Avg Response Time"
          value={`${analytics.averageResponseTimeHours}h`}
          bgColor="bg-indigo-50 dark:bg-indigo-900/30"
          subtext="Average time to acknowledge" />
        
        <MetricCard
          icon={
          <AlertTriangleIcon className="w-5 h-5 text-red-600 dark:text-red-400" />
          }
          label="Overdue Changes"
          value={analytics.overdueCount.toString()}
          bgColor="bg-red-50 dark:bg-red-900/30"
          subtext="Past deadline, incomplete" />
        
        <MetricCard
          icon={
          <BellIcon className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          }
          label="Active Alerts"
          value={alerts.length.toString()}
          bgColor="bg-amber-50 dark:bg-amber-900/30"
          subtext={`${alerts.filter((a) => a.severity === 'critical').length} critical`} />
        
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Category completion chart */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">
            Completion by Category
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={categoryChartData}
                margin={{
                  top: 5,
                  right: 20,
                  left: 0,
                  bottom: 5
                }}>
                
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis
                  dataKey="name"
                  tick={{
                    fontSize: 11,
                    fill: '#94a3b8'
                  }} />
                
                <YAxis
                  tick={{
                    fontSize: 11,
                    fill: '#94a3b8'
                  }}
                  domain={[0, 100]} />
                
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid #e2e8f0',
                    fontSize: '12px'
                  }}
                  formatter={(value: number) => [`${value}%`, 'Completion']} />
                
                <Bar
                  dataKey="completion"
                  fill="#3b82f6"
                  radius={[4, 4, 0, 0]} />
                
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Staff performance chart */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">
            Staff Acknowledgement Performance
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={staffChartData}
                margin={{
                  top: 5,
                  right: 20,
                  left: 0,
                  bottom: 5
                }}>
                
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis
                  dataKey="name"
                  tick={{
                    fontSize: 11,
                    fill: '#94a3b8'
                  }} />
                
                <YAxis
                  tick={{
                    fontSize: 11,
                    fill: '#94a3b8'
                  }} />
                
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid #e2e8f0',
                    fontSize: '12px'
                  }} />
                
                <Bar
                  dataKey="acknowledged"
                  fill="#10b981"
                  name="Acknowledged"
                  radius={[4, 4, 0, 0]}
                  stackId="a" />
                
                <Bar
                  dataKey="pending"
                  fill="#f59e0b"
                  name="Pending"
                  radius={[0, 0, 0, 0]}
                  stackId="a" />
                
                <Bar
                  dataKey="overdue"
                  fill="#ef4444"
                  name="Overdue"
                  radius={[4, 4, 0, 0]}
                  stackId="a" />
                
                <Legend
                  iconType="circle"
                  wrapperStyle={{
                    fontSize: '12px'
                  }} />
                
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Two column: Staff table + Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Staff performance table */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-700">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <UsersIcon className="w-4 h-4" /> Staff Performance
            </h3>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
                <th className="text-left px-5 py-2.5 font-medium text-slate-600 dark:text-slate-400">
                  Staff
                </th>
                <th className="text-center px-3 py-2.5 font-medium text-slate-600 dark:text-slate-400">
                  Ack'd
                </th>
                <th className="text-center px-3 py-2.5 font-medium text-slate-600 dark:text-slate-400">
                  Pending
                </th>
                <th className="text-center px-3 py-2.5 font-medium text-slate-600 dark:text-slate-400">
                  Overdue
                </th>
                <th className="text-center px-3 py-2.5 font-medium text-slate-600 dark:text-slate-400">
                  Avg Time
                </th>
              </tr>
            </thead>
            <tbody>
              {analytics.staffPerformance.map((sp) =>
              <tr
                key={sp.userId}
                className="border-b border-slate-100 dark:border-slate-700 last:border-0">
                
                  <td className="px-5 py-3 text-slate-900 dark:text-white font-medium">
                    {sp.name}
                    <span className="block text-xs text-slate-400 font-normal">
                      {sp.email}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-center text-green-600 dark:text-green-400 font-medium">
                    {sp.acknowledged}
                  </td>
                  <td className="px-3 py-3 text-center text-amber-600 dark:text-amber-400 font-medium">
                    {sp.pending}
                  </td>
                  <td className="px-3 py-3 text-center text-red-600 dark:text-red-400 font-medium">
                    {sp.overdue}
                  </td>
                  <td className="px-3 py-3 text-center text-slate-500 dark:text-slate-400">
                    {sp.avgResponseTimeHours}h
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Predictive Alerts */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-700">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldAlertIcon className="w-4 h-4" /> Predictive Alerts
            </h3>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-700 max-h-[400px] overflow-y-auto">
            {alerts.length === 0 ?
            <div className="px-5 py-12 text-center">
                <CheckCircle2Icon className="w-8 h-8 text-green-500 mx-auto mb-2" />
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  No alerts — all compliance metrics look healthy.
                </p>
              </div> :

            alerts.map((alert) =>
            <div key={alert.id} className="px-5 py-4">
                  <div className="flex items-start gap-3">
                    <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${alert.severity === 'critical' ? 'bg-red-100 dark:bg-red-900/30' : 'bg-amber-100 dark:bg-amber-900/30'}`}>
                  
                      {alert.relatedType === 'user' ?
                  <UserIcon
                    className={`w-4 h-4 ${alert.severity === 'critical' ? 'text-red-600 dark:text-red-400' : 'text-amber-600 dark:text-amber-400'}`} /> :


                  <FileTextIcon
                    className={`w-4 h-4 ${alert.severity === 'critical' ? 'text-red-600 dark:text-red-400' : 'text-amber-600 dark:text-amber-400'}`} />

                  }
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span
                      className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${alert.severity === 'critical' ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' : 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'}`}>
                      
                          {alert.severity}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        {alert.title}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                        {alert.description}
                      </p>
                    </div>
                  </div>
                </div>
            )
            }
          </div>
        </div>
      </div>
    </div>);

}
function MetricCard({
  icon,
  label,
  value,
  bgColor,
  subtext






}: {icon: React.ReactNode;label: string;value: string;bgColor: string;subtext: string;}) {
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-5">
      <div className="flex items-center gap-3 mb-3">
        <div
          className={`w-10 h-10 ${bgColor} rounded-lg flex items-center justify-center`}>
          
          {icon}
        </div>
      </div>
      <p className="text-2xl font-semibold text-slate-900 dark:text-white">
        {value}
      </p>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
        {label}
      </p>
      <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
        {subtext}
      </p>
    </div>);

}