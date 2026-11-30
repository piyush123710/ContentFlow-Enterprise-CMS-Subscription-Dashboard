/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { DashboardView } from './components/DashboardView';
import { ContentHubView } from './components/ContentHubView';
import { WorkflowKanbanView } from './components/WorkflowKanbanView';
import { SubscribersView } from './components/SubscribersView';
import { AiStudioView } from './components/AiStudioView';
import { ApiExplorerView } from './components/ApiExplorerView';
import { ComponentLibraryView } from './components/ComponentLibraryView';
import { ContentModal } from './components/ContentModal';
import { ContentItem, UserRole, AnalyticsData } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [currentUserRole, setCurrentUserRole] = useState('Admin');
  const [users, setUsers] = useState<UserRole[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [content, setContent] = useState<ContentItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Modal state
  const [editingContent, setEditingContent] = useState<ContentItem | null>(null);
  const [showContentModal, setShowContentModal] = useState(false);

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      const [usersRes, analyticsRes, contentRes] = await Promise.all([
        fetch('/api/v1/users'),
        fetch('/api/v1/analytics'),
        fetch('/api/v1/content?limit=50'),
      ]);

      const usersJson = await usersRes.json();
      const analyticsJson = await analyticsRes.json();
      const contentJson = await contentRes.json();

      if (usersJson.success) setUsers(usersJson.data);
      if (analyticsJson.success) setAnalytics(analyticsJson.data);
      if (contentJson.success) setContent(contentJson.data);
    } catch (err) {
      console.error('Failed to initialize ContentFlow data', err);
    }
  };

  const handleSaveContent = () => {
    fetchInitialData();
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 font-sans overflow-hidden selection:bg-indigo-500 selection:text-white">
      {/* Sidebar */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        currentUserRole={currentUserRole} 
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar 
          currentUserRole={currentUserRole}
          setCurrentUserRole={setCurrentUserRole}
          users={users}
          onOpenAiModal={() => setActiveTab('ai-studio')}
          onOpenNewContent={() => {
            setEditingContent(null);
            setShowContentModal(true);
          }}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        <main className="flex-1 overflow-y-auto">
          {activeTab === 'dashboard' && (
            <DashboardView 
              analytics={analytics} 
              content={content} 
              onNavigateTab={setActiveTab} 
            />
          )}

          {activeTab === 'content' && (
            <ContentHubView 
              searchQuery={searchQuery}
              onEditContent={(item) => {
                setEditingContent(item);
                setShowContentModal(true);
              }}
              onNewContent={() => {
                setEditingContent(null);
                setShowContentModal(true);
              }}
            />
          )}

          {activeTab === 'workflow' && (
            <WorkflowKanbanView 
              onEditContent={(item) => {
                setEditingContent(item);
                setShowContentModal(true);
              }}
            />
          )}

          {activeTab === 'subscribers' && <SubscribersView />}

          {activeTab === 'ai-studio' && <AiStudioView />}

          {activeTab === 'api-explorer' && <ApiExplorerView />}

          {activeTab === 'components' && <ComponentLibraryView />}
        </main>
      </div>

      {/* Create / Edit Content Modal */}
      {showContentModal && (
        <ContentModal 
          item={editingContent}
          onClose={() => setShowContentModal(false)}
          onSave={handleSaveContent}
        />
      )}
    </div>
  );
}
