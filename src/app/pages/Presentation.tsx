import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card } from '../components/ui/card';
import { 
  ChevronLeft, 
  ChevronRight, 
  Home,
  BarChart3,
  Wrench,
  Activity,
  Zap,
  Shield,
  Map,
  Bell,
  Search,
  Filter,
  Plus,
  Keyboard,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Users,
  Gauge,
  Target,
  Lightbulb,
  PlayCircle,
  X,
  Settings
} from 'lucide-react';

interface Slide {
  id: number;
  title: string;
  subtitle?: string;
  content: React.ReactNode;
  type: 'cover' | 'content' | 'feature' | 'page-detail';
}

interface PresentationProps {
  onClose?: () => void;
}

export default function Presentation({ onClose }: PresentationProps = {}) {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Keyboard navigation
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(slides.length - 1);
      } else if (e.key === 'Escape' && onClose) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide, onClose]);

  const slides: Slide[] = [
    // Cover Slide
    {
      id: 1,
      title: 'IoT Sensor Dashboard',
      subtitle: 'Industrial Asset Management Platform',
      type: 'cover',
      content: (
        <div className="flex flex-col items-center justify-center h-full text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-6xl text-white mb-4">IoT Sensor Dashboard</h1>
            <p className="text-2xl text-slate-300">Industrial Asset Management Platform</p>
          </div>
          <div className="flex gap-4 mt-8">
            <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 px-4 py-2 text-lg">Real-Time Monitoring</Badge>
            <Badge className="bg-green-500/20 text-green-400 border-green-500/30 px-4 py-2 text-lg">Predictive Maintenance</Badge>
            <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30 px-4 py-2 text-lg">Operations Tracking</Badge>
          </div>
          <p className="text-slate-400 mt-12 text-lg">User Guide & Platform Overview</p>
        </div>
      )
    },

    // Platform Overview
    {
      id: 2,
      title: 'Platform Overview',
      subtitle: 'Enterprise-grade asset management for operations managers',
      type: 'content',
      content: (
        <div className="grid grid-cols-2 gap-8 h-full">
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl text-white">What is this platform?</h3>
              <p className="text-slate-300 text-lg leading-relaxed">
                A comprehensive IoT sensor dashboard designed for industrial asset management, 
                combining real-time monitoring, predictive maintenance, and operational analytics 
                into one powerful platform.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl text-white">Key Capabilities</h3>
              <ul className="space-y-3 text-slate-300 text-lg">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                  <span>Monitor 150+ assets across multiple sites in real-time</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                  <span>Predict equipment failures before they happen</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                  <span>Optimize utilization and reduce downtime</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                  <span>Track energy consumption and environmental impact</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="space-y-4">
            <Card className="bg-slate-800/50 border-slate-700 p-6">
              <h4 className="text-lg text-white mb-4">Built For</h4>
              <div className="space-y-3 text-slate-300">
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-blue-400" />
                  <span>Operations Managers</span>
                </div>
                <div className="flex items-center gap-3">
                  <Wrench className="w-5 h-5 text-orange-400" />
                  <span>Maintenance Teams</span>
                </div>
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-green-400" />
                  <span>Plant Supervisors</span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-red-400" />
                  <span>Safety Officers</span>
                </div>
              </div>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700 p-6">
              <h4 className="text-lg text-white mb-4">Design Philosophy</h4>
              <p className="text-slate-300 leading-relaxed">
                Modern, clean interface optimized for dark mode with intuitive navigation 
                and data-dense visualizations that operations managers can use daily.
              </p>
            </Card>
          </div>
        </div>
      )
    },

    // Navigation Overview
    {
      id: 3,
      title: 'Dashboard Pages',
      subtitle: '6 specialized views for comprehensive asset management',
      type: 'content',
      content: (
        <div className="grid grid-cols-3 gap-6 h-full">
          <Card className="bg-slate-800/50 border-slate-700 p-6 hover:border-blue-500/50 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <Home className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl text-white">Overview</h3>
            </div>
            <p className="text-slate-300 leading-relaxed mb-4">
              Executive dashboard with high-level KPIs, live asset map, alerts timeline, 
              and AI-powered insights.
            </p>
            <div className="space-y-2">
              <Badge variant="outline" className="text-slate-400">Asset Status</Badge>
              <Badge variant="outline" className="text-slate-400">Live Map</Badge>
              <Badge variant="outline" className="text-slate-400">AI Brief</Badge>
            </div>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 p-6 hover:border-green-500/50 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-xl text-white">Operations</h3>
            </div>
            <p className="text-slate-300 leading-relaxed mb-4">
              Fleet tracking, project assignments, fuel consumption, and real-time 
              asset status monitoring.
            </p>
            <div className="space-y-2">
              <Badge variant="outline" className="text-slate-400">Fleet Tracker</Badge>
              <Badge variant="outline" className="text-slate-400">Kanban Board</Badge>
              <Badge variant="outline" className="text-slate-400">Fuel Analysis</Badge>
            </div>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 p-6 hover:border-orange-500/50 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-orange-500/20 flex items-center justify-center">
                <Wrench className="w-6 h-6 text-orange-400" />
              </div>
              <h3 className="text-xl text-white">Maintenance</h3>
            </div>
            <p className="text-slate-300 leading-relaxed mb-4">
              Predictive maintenance, health scores, sensor trends, work order backlog, 
              and parts inventory.
            </p>
            <div className="space-y-2">
              <Badge variant="outline" className="text-slate-400">Health Scores</Badge>
              <Badge variant="outline" className="text-slate-400">Predictions</Badge>
              <Badge variant="outline" className="text-slate-400">Sensor Trends</Badge>
            </div>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 p-6 hover:border-purple-500/50 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <Activity className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-xl text-white">Utilization</h3>
            </div>
            <p className="text-slate-300 leading-relaxed mb-4">
              OEE metrics, operator performance, shift comparisons, bottleneck analysis, 
              and productivity tracking.
            </p>
            <div className="space-y-2">
              <Badge variant="outline" className="text-slate-400">OEE by Site</Badge>
              <Badge variant="outline" className="text-slate-400">Leaderboards</Badge>
              <Badge variant="outline" className="text-slate-400">Bottlenecks</Badge>
            </div>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 p-6 hover:border-yellow-500/50 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-yellow-500/20 flex items-center justify-center">
                <Zap className="w-6 h-6 text-yellow-400" />
              </div>
              <h3 className="text-xl text-white">Energy</h3>
            </div>
            <p className="text-slate-300 leading-relaxed mb-4">
              Energy consumption, generator performance, fuel theft detection, 
              idle time emissions, and intensity metrics.
            </p>
            <div className="space-y-2">
              <Badge variant="outline" className="text-slate-400">Energy Intensity</Badge>
              <Badge variant="outline" className="text-slate-400">Generator Load</Badge>
              <Badge variant="outline" className="text-slate-400">Emissions</Badge>
            </div>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 p-6 hover:border-red-500/50 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-red-500/20 flex items-center justify-center">
                <Shield className="w-6 h-6 text-red-400" />
              </div>
              <h3 className="text-xl text-white">Quality & Safety</h3>
            </div>
            <p className="text-slate-300 leading-relaxed mb-4">
              Safety violations, inspection outcomes, root cause analysis, 
              certification tracking, and what-if simulations.
            </p>
            <div className="space-y-2">
              <Badge variant="outline" className="text-slate-400">PPE Violations</Badge>
              <Badge variant="outline" className="text-slate-400">AI Root Cause</Badge>
              <Badge variant="outline" className="text-slate-400">Simulations</Badge>
            </div>
          </Card>
        </div>
      )
    },

    // Global Elements
    {
      id: 4,
      title: 'Global Elements',
      subtitle: 'Consistent navigation and controls across all pages',
      type: 'feature',
      content: (
        <div className="space-y-6 h-full">
          <div className="grid grid-cols-2 gap-6">
            <Card className="bg-slate-800/50 border-slate-700 p-6">
              <div className="flex items-center gap-3 mb-4">
                <Home className="w-6 h-6 text-blue-400" />
                <h3 className="text-xl text-white">Top Navigation</h3>
              </div>
              <p className="text-slate-300 mb-4">
                Always accessible at the top of every page with quick access to all features.
              </p>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                  Logo & Project Selector (Atlas Mining Operations)
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                  Global Search (⌘K)
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                  Notifications Center (⌘N)
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                  Help & Keyboard Shortcuts (?)
                </li>
              </ul>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-6">
              <div className="flex items-center gap-3 mb-4">
                <Filter className="w-6 h-6 text-green-400" />
                <h3 className="text-xl text-white">Filter Bar</h3>
              </div>
              <p className="text-slate-300 mb-4">
                Powerful filtering system to narrow down data across all dashboards.
              </p>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400"></div>
                  Date Range Picker (Last 30 days default)
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400"></div>
                  Site Filter (All Sites, North Mine, South Mine, etc.)
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400"></div>
                  Asset Type Filter (Excavators, Trucks, Drills, etc.)
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400"></div>
                  Status Filter (Active, Idle, Maintenance, etc.)
                </li>
              </ul>
            </Card>
          </div>

          <Card className="bg-slate-800/50 border-slate-700 p-6">
            <div className="flex items-center gap-3 mb-4">
              <Target className="w-6 h-6 text-purple-400" />
              <h3 className="text-xl text-white">Header KPIs</h3>
            </div>
            <p className="text-slate-300 mb-4">
              Critical metrics visible at a glance on every page.
            </p>
            <div className="grid grid-cols-5 gap-4">
              <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <p className="text-slate-400 text-sm mb-1">Active Assets</p>
                <p className="text-2xl text-white">142/156</p>
                <p className="text-green-400 text-sm">91.0%</p>
              </div>
              <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <p className="text-slate-400 text-sm mb-1">Utilization</p>
                <p className="text-2xl text-white">78.4%</p>
                <p className="text-green-400 text-sm">+2.3%</p>
              </div>
              <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <p className="text-slate-400 text-sm mb-1">Downtime</p>
                <p className="text-2xl text-white">127h</p>
                <p className="text-red-400 text-sm">-8.2%</p>
              </div>
              <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <p className="text-slate-400 text-sm mb-1">Work Orders</p>
                <p className="text-2xl text-white">48</p>
                <p className="text-slate-400 text-sm">23 open</p>
              </div>
              <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <p className="text-slate-400 text-sm mb-1">Alerts</p>
                <p className="text-2xl text-white">12</p>
                <p className="text-orange-400 text-sm">3 critical</p>
              </div>
            </div>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 p-6">
            <div className="flex items-center gap-3 mb-4">
              <Plus className="w-6 h-6 text-orange-400" />
              <h3 className="text-xl text-white">Quick Actions</h3>
            </div>
            <p className="text-slate-300 mb-4">
              Rapidly create work orders and manage assets without navigating away.
            </p>
            <div className="flex gap-3">
              <Button className="bg-blue-500 hover:bg-blue-600">
                <Plus className="w-4 h-4 mr-2" />
                Create Work Order
              </Button>
              <Button variant="outline" className="border-slate-600">
                <Settings className="w-4 h-4 mr-2" />
                Manage Assets
              </Button>
            </div>
          </Card>
        </div>
      )
    },

    // Overview Page Detail
    {
      id: 5,
      title: 'Overview Page',
      subtitle: 'Executive dashboard for high-level insights',
      type: 'page-detail',
      content: (
        <div className="grid grid-cols-2 gap-6 h-full">
          <div className="space-y-4">
            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="w-5 h-5 text-yellow-400" />
                <h4 className="text-white">AI-Powered Brief</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Get instant AI-generated insights about your fleet's performance, 
                highlighting critical issues and trends that need attention.
              </p>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Map className="w-5 h-5 text-blue-400" />
                <h4 className="text-white">Live Asset Map</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Interactive map showing real-time location and status of all assets. 
                Color-coded markers indicate operational status at a glance.
              </p>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Activity className="w-5 h-5 text-green-400" />
                <h4 className="text-white">Asset Status Distribution</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Donut chart visualization showing breakdown of assets by status: 
                Active, Idle, Maintenance, and Offline.
              </p>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Bell className="w-5 h-5 text-red-400" />
                <h4 className="text-white">Alerts Timeline</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Chronological view of all system alerts with severity indicators 
                and quick actions to acknowledge or resolve issues.
              </p>
            </Card>
          </div>

          <div className="space-y-4">
            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-5 h-5 text-blue-400" />
                <h4 className="text-white">Utilization Trends</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                30-day trend showing fleet utilization over time with target benchmarks 
                and performance indicators.
              </p>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Activity className="w-5 h-5 text-purple-400" />
                <h4 className="text-white">Utilization Heatmap</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Visual representation of asset utilization across different times of day 
                and days of the week to identify patterns.
              </p>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-5 h-5 text-orange-400" />
                <h4 className="text-white">Downtime by Cause</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Bar chart breaking down downtime events by root cause to help prioritize 
                maintenance and operational improvements.
              </p>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Gauge className="w-5 h-5 text-green-400" />
                <h4 className="text-white">MTBF Metrics</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Mean Time Between Failures metrics comparing current performance against 
                targets and historical baselines.
              </p>
            </Card>
          </div>
        </div>
      )
    },

    // Operations Page Detail
    {
      id: 6,
      title: 'Operations & Fleet Page',
      subtitle: 'Real-time fleet tracking and project management',
      type: 'page-detail',
      content: (
        <div className="grid grid-cols-2 gap-6 h-full">
          <div className="space-y-4">
            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Map className="w-5 h-5 text-blue-400" />
                <h4 className="text-white">Fleet Tracker Map</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                Real-time GPS tracking of all mobile assets with live status updates, 
                geofencing, and route history.
              </p>
              <div className="flex gap-2">
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Live Tracking</Badge>
                <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">Geofencing</Badge>
              </div>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <BarChart3 className="w-5 h-5 text-purple-400" />
                <h4 className="text-white">Project Assignment Kanban</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                Visual project management board showing asset assignments across different 
                projects: Pit Expansion, Road Construction, and Overburden Removal.
              </p>
              <div className="flex gap-2">
                <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">Drag & Drop</Badge>
              </div>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-5 h-5 text-orange-400" />
                <h4 className="text-white">Fuel Burn & Cost Analysis</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Track fuel consumption trends, cost per hour, and identify high-consumption 
                assets for optimization opportunities.
              </p>
            </Card>
          </div>

          <div className="space-y-4">
            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Activity className="w-5 h-5 text-green-400" />
                <h4 className="text-white">Asset Status Table</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                Comprehensive table view with real-time status, location, operator, 
                hours, and health score for every asset in the fleet.
              </p>
              <div className="space-y-2 text-sm text-slate-400">
                <div className="flex justify-between">
                  <span>• Sortable columns</span>
                  <span>• Health indicators</span>
                </div>
                <div className="flex justify-between">
                  <span>• Live status badges</span>
                  <span>• Quick actions</span>
                </div>
              </div>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-5 h-5 text-blue-400" />
                <h4 className="text-white">Idle vs Productive Time</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Stacked bar chart comparing productive time vs idle time across all 
                assets to identify efficiency opportunities.
              </p>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Target className="w-5 h-5 text-yellow-400" />
                <h4 className="text-white">Operations KPIs</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Page-specific metrics including fleet efficiency, average speed, 
                fuel efficiency, and project progress tracking.
              </p>
            </Card>
          </div>
        </div>
      )
    },

    // Maintenance Page Detail
    {
      id: 7,
      title: 'Maintenance & Health Page',
      subtitle: 'Predictive maintenance and asset health monitoring',
      type: 'page-detail',
      content: (
        <div className="grid grid-cols-2 gap-6 h-full">
          <div className="space-y-4">
            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                <h4 className="text-white">Failure Probability Predictions</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                AI-powered predictions identifying assets at risk of failure in the next 
                7, 14, and 30 days with confidence scores.
              </p>
              <div className="flex gap-2">
                <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Critical</Badge>
                <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">High Risk</Badge>
              </div>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Activity className="w-5 h-5 text-green-400" />
                <h4 className="text-white">Health Scores Grid</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Visual grid showing health scores (0-100) for all assets with color-coded 
                indicators and trending arrows.
              </p>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-5 h-5 text-blue-400" />
                <h4 className="text-white">Sensor Trends</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Multi-line chart tracking critical sensor readings over time: temperature, 
                vibration, pressure, and oil quality.
              </p>
            </Card>
          </div>

          <div className="space-y-4">
            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Wrench className="w-5 h-5 text-orange-400" />
                <h4 className="text-white">Work Orders Backlog</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                Track all maintenance work orders by priority, status, and age to ensure 
                nothing falls through the cracks.
              </p>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="bg-slate-900/50 p-2 rounded border border-slate-700">
                  <span className="text-red-400">Critical: 3</span>
                </div>
                <div className="bg-slate-900/50 p-2 rounded border border-slate-700">
                  <span className="text-orange-400">High: 12</span>
                </div>
                <div className="bg-slate-900/50 p-2 rounded border border-slate-700">
                  <span className="text-yellow-400">Medium: 18</span>
                </div>
                <div className="bg-slate-900/50 p-2 rounded border border-slate-700">
                  <span className="text-green-400">Low: 15</span>
                </div>
              </div>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Activity className="w-5 h-5 text-purple-400" />
                <h4 className="text-white">Parts Inventory Status</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Real-time tracking of critical spare parts inventory with low stock alerts 
                and reorder recommendations.
              </p>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Gauge className="w-5 h-5 text-cyan-400" />
                <h4 className="text-white">Maintenance KPIs</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Track MTTR, MTBF, preventive vs reactive maintenance ratio, and maintenance 
                costs per asset.
              </p>
            </Card>
          </div>
        </div>
      )
    },

    // Utilization Page Detail
    {
      id: 8,
      title: 'Utilization & Productivity Page',
      subtitle: 'Maximize asset efficiency and identify bottlenecks',
      type: 'page-detail',
      content: (
        <div className="grid grid-cols-2 gap-6 h-full">
          <div className="space-y-4">
            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Target className="w-5 h-5 text-green-400" />
                <h4 className="text-white">OEE by Site</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                Overall Equipment Effectiveness metrics broken down by site with 
                availability, performance, and quality components.
              </p>
              <div className="space-y-1 text-sm text-slate-400">
                <div>• North Mine: 82.4%</div>
                <div>• South Mine: 78.9%</div>
                <div>• East Quarry: 85.2%</div>
              </div>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Users className="w-5 h-5 text-blue-400" />
                <h4 className="text-white">Operator Leaderboard</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Performance rankings showing top operators based on productivity, safety, 
                and asset utilization metrics.
              </p>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-5 h-5 text-purple-400" />
                <h4 className="text-white">Shift Comparison</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Compare performance across Day, Night, and Swing shifts to identify 
                optimization opportunities.
              </p>
            </Card>
          </div>

          <div className="space-y-4">
            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-5 h-5 text-orange-400" />
                <h4 className="text-white">Bottleneck Analyzer</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                Identify process bottlenecks impacting productivity with actionable 
                recommendations for improvement.
              </p>
              <div className="flex gap-2">
                <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Critical Path</Badge>
                <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">Delays</Badge>
              </div>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <BarChart3 className="w-5 h-5 text-cyan-400" />
                <h4 className="text-white">Job Category Throughput</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Analyze throughput and cycle times across different job types: hauling, 
                excavation, drilling, and grading.
              </p>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Gauge className="w-5 h-5 text-yellow-400" />
                <h4 className="text-white">Utilization KPIs</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Track average utilization rate, peak efficiency hours, idle time percentage, 
                and productivity index.
              </p>
            </Card>
          </div>
        </div>
      )
    },

    // Energy Page Detail
    {
      id: 9,
      title: 'Energy & Environment Page',
      subtitle: 'Monitor energy consumption and environmental impact',
      type: 'page-detail',
      content: (
        <div className="grid grid-cols-2 gap-6 h-full">
          <div className="space-y-4">
            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-5 h-5 text-yellow-400" />
                <h4 className="text-white">Energy Intensity Metrics</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                Track energy consumption per unit of production with trends and 
                efficiency benchmarks.
              </p>
              <div className="bg-slate-900/50 p-3 rounded border border-slate-700 text-sm">
                <div className="text-slate-400">Current Intensity</div>
                <div className="text-2xl text-white mt-1">2.4 kWh/ton</div>
                <div className="text-green-400">-5.2% from target</div>
              </div>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Activity className="w-5 h-5 text-green-400" />
                <h4 className="text-white">Generator Load & Demand</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Real-time monitoring of generator performance, load distribution, and 
                demand patterns across the site.
              </p>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                <h4 className="text-white">Fuel Theft Detection</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                AI-powered anomaly detection identifying potential fuel theft events 
                with time, location, and asset information.
              </p>
            </Card>
          </div>

          <div className="space-y-4">
            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Activity className="w-5 h-5 text-orange-400" />
                <h4 className="text-white">Idle Time Emissions</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                Track CO2 emissions from idle assets to identify reduction opportunities 
                and improve environmental performance.
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-slate-400">
                  <span>Today's Idle Emissions:</span>
                  <span className="text-orange-400">1,247 kg CO2</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Potential Savings:</span>
                  <span className="text-green-400">$420/day</span>
                </div>
              </div>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-5 h-5 text-blue-400" />
                <h4 className="text-white">Energy Consumption Trends</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Historical trends showing daily, weekly, and monthly energy consumption 
                patterns with forecasting.
              </p>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Gauge className="w-5 h-5 text-cyan-400" />
                <h4 className="text-white">Energy KPIs</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Total consumption, cost per kWh, carbon footprint, renewable energy 
                percentage, and efficiency scores.
              </p>
            </Card>
          </div>
        </div>
      )
    },

    // Quality Page Detail
    {
      id: 10,
      title: 'Quality & Safety Page',
      subtitle: 'Safety monitoring and quality assurance',
      type: 'page-detail',
      content: (
        <div className="grid grid-cols-2 gap-6 h-full">
          <div className="space-y-4">
            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="w-5 h-5 text-red-400" />
                <h4 className="text-white">PPE Violations Tracking</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                Monitor personal protective equipment compliance with trend analysis 
                and violation breakdown by type and location.
              </p>
              <div className="flex gap-2">
                <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Hard Hat</Badge>
                <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">Safety Vest</Badge>
              </div>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
                <h4 className="text-white">Inspection Outcomes</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Track safety inspection results over time with pass/fail trends and 
                actionable insights for improvement.
              </p>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <BarChart3 className="w-5 h-5 text-purple-400" />
                <h4 className="text-white">Root Cause Pareto</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Pareto chart identifying the most common root causes of safety incidents 
                to prioritize prevention efforts.
              </p>
            </Card>
          </div>

          <div className="space-y-4">
            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="w-5 h-5 text-yellow-400" />
                <h4 className="text-white">AI Root Cause Analysis</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                AI-powered analysis of incident data to identify root causes and 
                provide recommendations for prevention.
              </p>
              <div className="bg-slate-900/50 p-3 rounded border border-slate-700 text-sm text-slate-300">
                Latest Insight: "High correlation between PPE violations and operator 
                fatigue in night shifts."
              </div>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Activity className="w-5 h-5 text-blue-400" />
                <h4 className="text-white">Certification Radar</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Track compliance across multiple certification categories with radar 
                chart visualization showing gaps.
              </p>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-5">
              <div className="flex items-center gap-2 mb-3">
                <PlayCircle className="w-5 h-5 text-cyan-400" />
                <h4 className="text-white">What-If Simulator</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Interactive simulator to model the impact of safety interventions on 
                incident rates and compliance scores.
              </p>
            </Card>
          </div>
        </div>
      )
    },

    // Keyboard Shortcuts
    {
      id: 11,
      title: 'Keyboard Shortcuts',
      subtitle: 'Power user features for faster navigation',
      type: 'feature',
      content: (
        <div className="grid grid-cols-2 gap-8 h-full">
          <div className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-700 p-6">
              <div className="flex items-center gap-3 mb-4">
                <Keyboard className="w-6 h-6 text-blue-400" />
                <h3 className="text-xl text-white">Navigation</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Overview Page</span>
                  <kbd className="px-3 py-1 bg-slate-900 border border-slate-700 rounded text-sm">1</kbd>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Operations Page</span>
                  <kbd className="px-3 py-1 bg-slate-900 border border-slate-700 rounded text-sm">2</kbd>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Maintenance Page</span>
                  <kbd className="px-3 py-1 bg-slate-900 border border-slate-700 rounded text-sm">3</kbd>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Utilization Page</span>
                  <kbd className="px-3 py-1 bg-slate-900 border border-slate-700 rounded text-sm">4</kbd>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Energy Page</span>
                  <kbd className="px-3 py-1 bg-slate-900 border border-slate-700 rounded text-sm">5</kbd>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Quality & Safety Page</span>
                  <kbd className="px-3 py-1 bg-slate-900 border border-slate-700 rounded text-sm">6</kbd>
                </div>
              </div>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-6">
              <div className="flex items-center gap-3 mb-4">
                <Search className="w-6 h-6 text-green-400" />
                <h3 className="text-xl text-white">Quick Actions</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Open Command Palette</span>
                  <kbd className="px-3 py-1 bg-slate-900 border border-slate-700 rounded text-sm">⌘K</kbd>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Search Assets</span>
                  <kbd className="px-3 py-1 bg-slate-900 border border-slate-700 rounded text-sm">⌘F</kbd>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Create Work Order</span>
                  <kbd className="px-3 py-1 bg-slate-900 border border-slate-700 rounded text-sm">⌘W</kbd>
                </div>
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-700 p-6">
              <div className="flex items-center gap-3 mb-4">
                <Bell className="w-6 h-6 text-orange-400" />
                <h3 className="text-xl text-white">System</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Open Notifications</span>
                  <kbd className="px-3 py-1 bg-slate-900 border border-slate-700 rounded text-sm">⌘N</kbd>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Show Help</span>
                  <kbd className="px-3 py-1 bg-slate-900 border border-slate-700 rounded text-sm">?</kbd>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Toggle Filters</span>
                  <kbd className="px-3 py-1 bg-slate-900 border border-slate-700 rounded text-sm">F</kbd>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Refresh Data</span>
                  <kbd className="px-3 py-1 bg-slate-900 border border-slate-700 rounded text-sm">R</kbd>
                </div>
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-blue-500/30 p-6">
              <div className="flex items-center gap-3 mb-4">
                <Lightbulb className="w-6 h-6 text-yellow-400" />
                <h3 className="text-xl text-white">Pro Tip</h3>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Press <kbd className="px-2 py-1 bg-slate-900 border border-slate-700 rounded text-sm">?</kbd> at 
                any time to see all available keyboard shortcuts for the current page. 
                Master these shortcuts to navigate the dashboard 10x faster!
              </p>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-6">
              <h4 className="text-white mb-3">Platform Availability</h4>
              <div className="space-y-2 text-slate-300 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span>Desktop: Full featured</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span>Tablet: Optimized layout</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span>Mobile: Responsive views</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )
    },

    // Best Practices
    {
      id: 12,
      title: 'Tips & Best Practices',
      subtitle: 'Get the most out of your dashboard',
      type: 'feature',
      content: (
        <div className="grid grid-cols-2 gap-6 h-full">
          <div className="space-y-4">
            <Card className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-blue-500/30 p-6">
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-6 h-6 text-blue-400" />
                <h3 className="text-lg text-white">Daily Monitoring Routine</h3>
              </div>
              <ol className="space-y-2 text-slate-300 text-sm list-decimal list-inside">
                <li>Start with Overview page for AI brief and critical alerts</li>
                <li>Check Operations page for fleet status and project updates</li>
                <li>Review Maintenance page for failure predictions</li>
                <li>Monitor Utilization page for bottlenecks and inefficiencies</li>
                <li>Address notifications and work orders as needed</li>
              </ol>
            </Card>

            <Card className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/30 p-6">
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle2 className="w-6 h-6 text-green-400" />
                <h3 className="text-lg text-white">Filter Best Practices</h3>
              </div>
              <ul className="space-y-2 text-slate-300 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1">•</span>
                  <span>Use date ranges to analyze specific periods or trends</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1">•</span>
                  <span>Filter by site to focus on specific operations</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1">•</span>
                  <span>Combine filters for detailed analysis (e.g., idle trucks at North Mine)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1">•</span>
                  <span>Save common filter combinations for quick access</span>
                </li>
              </ul>
            </Card>

            <Card className="bg-gradient-to-br from-orange-500/10 to-red-500/10 border-orange-500/30 p-6">
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle className="w-6 h-6 text-orange-400" />
                <h3 className="text-lg text-white">Alert Management</h3>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Prioritize critical alerts immediately. Use the notification center to 
                acknowledge non-critical alerts and prevent alert fatigue. Set up custom 
                alert rules for your specific operational needs.
              </p>
            </Card>
          </div>

          <div className="space-y-4">
            <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/30 p-6">
              <div className="flex items-center gap-3 mb-4">
                <Wrench className="w-6 h-6 text-purple-400" />
                <h3 className="text-lg text-white">Predictive Maintenance Tips</h3>
              </div>
              <ul className="space-y-2 text-slate-300 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span>Act on 7-day predictions immediately</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span>Schedule maintenance for 14-day predictions during downtime</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span>Monitor sensor trends for early warning signs</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span>Keep parts inventory stocked for high-risk assets</span>
                </li>
              </ul>
            </Card>

            <Card className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/30 p-6">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-6 h-6 text-yellow-400" />
                <h3 className="text-lg text-white">Performance Optimization</h3>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                Focus on improving OEE scores by addressing the three pillars: 
                availability (reduce downtime), performance (optimize speed), 
                and quality (reduce defects).
              </p>
              <div className="bg-slate-900/50 p-3 rounded border border-slate-700">
                <div className="text-slate-400 text-xs mb-1">Target OEE</div>
                <div className="text-xl text-white">≥85%</div>
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/30 p-6">
              <div className="flex items-center gap-3 mb-4">
                <Lightbulb className="w-6 h-6 text-cyan-400" />
                <h3 className="text-lg text-white">Data-Driven Decisions</h3>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Use the dashboard data to support decisions: compare shift performance 
                for staffing, analyze downtime causes for budget allocation, track 
                energy metrics for sustainability reporting.
              </p>
            </Card>
          </div>
        </div>
      )
    },

    // Getting Started
    {
      id: 13,
      title: 'Getting Started',
      subtitle: 'Quick start guide for new users',
      type: 'content',
      content: (
        <div className="space-y-8 h-full">
          <div className="grid grid-cols-3 gap-6">
            <Card className="bg-slate-800/50 border-slate-700 p-6">
              <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mb-4">
                <span className="text-2xl text-blue-400">1</span>
              </div>
              <h3 className="text-lg text-white mb-3">Explore the Overview</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Start on the Overview page to get a high-level understanding of your fleet's 
                performance, critical alerts, and AI-generated insights.
              </p>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-6">
              <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
                <span className="text-2xl text-green-400">2</span>
              </div>
              <h3 className="text-lg text-white mb-3">Apply Filters</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Use the filter bar to narrow down data by date range, site, asset type, 
                and status. This helps focus on what matters most to you.
              </p>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-6">
              <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center mb-4">
                <span className="text-2xl text-orange-400">3</span>
              </div>
              <h3 className="text-lg text-white mb-3">Navigate Pages</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Use the top navigation or keyboard shortcuts (1-6) to quickly jump between 
                different dashboard pages for detailed insights.
              </p>
            </Card>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <Card className="bg-slate-800/50 border-slate-700 p-6">
              <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mb-4">
                <span className="text-2xl text-purple-400">4</span>
              </div>
              <h3 className="text-lg text-white mb-3">Act on Insights</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Use Quick Actions to create work orders for predicted failures or address 
                alerts from the notification center.
              </p>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-6">
              <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center mb-4">
                <span className="text-2xl text-yellow-400">5</span>
              </div>
              <h3 className="text-lg text-white mb-3">Learn Shortcuts</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Press ? to view keyboard shortcuts. Learning these will dramatically 
                speed up your workflow and make you more efficient.
              </p>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-6">
              <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center mb-4">
                <span className="text-2xl text-red-400">6</span>
              </div>
              <h3 className="text-lg text-white mb-3">Monitor Daily</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Make the dashboard part of your daily routine. Check critical metrics 
                each morning and address issues proactively.
              </p>
            </Card>
          </div>

          <Card className="bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 border-blue-500/30 p-8">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <Lightbulb className="w-8 h-8 text-blue-400" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl text-white mb-3">Need Help?</h3>
                <p className="text-slate-300 text-lg leading-relaxed mb-4">
                  The help dialog is always available by clicking the help icon in the top 
                  navigation or pressing <kbd className="px-2 py-1 bg-slate-900 border border-slate-700 rounded">?</kbd> on 
                  your keyboard. You'll find detailed information about the current page and 
                  available actions.
                </p>
                <div className="flex gap-3">
                  <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 px-3 py-1">Live Updates</Badge>
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30 px-3 py-1">Real-time Data</Badge>
                  <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30 px-3 py-1">AI-Powered</Badge>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )
    },

    // Final Slide
    {
      id: 14,
      title: 'Thank You',
      subtitle: 'Ready to optimize your operations',
      type: 'cover',
      content: (
        <div className="flex flex-col items-center justify-center h-full text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl text-white mb-4">You're All Set!</h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              You now have a comprehensive understanding of the IoT Sensor Dashboard. 
              Start exploring your data and make data-driven decisions to optimize 
              your industrial operations.
            </p>
          </div>
          
          <div className="grid grid-cols-4 gap-4 mt-8">
            <div className="text-center">
              <div className="text-4xl text-blue-400 mb-2">6</div>
              <div className="text-slate-400">Dashboard Pages</div>
            </div>
            <div className="text-center">
              <div className="text-4xl text-green-400 mb-2">150+</div>
              <div className="text-slate-400">Monitored Assets</div>
            </div>
            <div className="text-center">
              <div className="text-4xl text-orange-400 mb-2">24/7</div>
              <div className="text-slate-400">Real-time Monitoring</div>
            </div>
            <div className="text-center">
              <div className="text-4xl text-purple-400 mb-2">AI</div>
              <div className="text-slate-400">Powered Insights</div>
            </div>
          </div>

          <div className="mt-12 space-y-3">
            <p className="text-slate-400 text-lg">Questions or feedback?</p>
            <p className="text-blue-400">Press ? for help anytime</p>
          </div>
        </div>
      )
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const currentSlideData = slides[currentSlide];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex flex-col">
      {/* Header */}
      <div className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                <Home className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg text-white">IoT Sensor Dashboard</h1>
                <p className="text-sm text-slate-400">User Guide & Platform Overview</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="text-slate-400">
                Slide {currentSlide + 1} of {slides.length}
              </Badge>
              {onClose && (
                <Button
                  onClick={onClose}
                  variant="outline"
                  size="sm"
                  className="border-slate-700"
                >
                  <X className="w-4 h-4 mr-2" />
                  Exit Guide
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 container mx-auto px-6 py-8">
        <div className="h-full flex flex-col">
          {/* Slide Header */}
          {currentSlideData.type !== 'cover' && (
            <div className="mb-6">
              <h2 className="text-4xl text-white mb-2">{currentSlideData.title}</h2>
              {currentSlideData.subtitle && (
                <p className="text-xl text-slate-400">{currentSlideData.subtitle}</p>
              )}
            </div>
          )}

          {/* Slide Content */}
          <div className="flex-1 overflow-auto">
            {currentSlideData.content}
          </div>
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="border-t border-slate-800 bg-slate-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                onClick={prevSlide}
                disabled={currentSlide === 0}
                variant="outline"
                className="border-slate-700"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
              <div className="text-xs text-slate-500 hidden md:block">
                Use ← → or Space to navigate
              </div>
            </div>

            {/* Slide Dots */}
            <div className="flex items-center gap-2">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  onClick={() => goToSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentSlide
                      ? 'bg-blue-500 w-8'
                      : 'bg-slate-700 hover:bg-slate-600'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-4">
              <div className="text-xs text-slate-500 hidden md:block">
                Press ESC to exit
              </div>
              <Button
                onClick={nextSlide}
                disabled={currentSlide === slides.length - 1}
                className="bg-blue-500 hover:bg-blue-600"
              >
                Next
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
