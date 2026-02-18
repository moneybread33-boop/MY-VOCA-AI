
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './views/Dashboard';
import CaptureView from './views/CaptureView';
import SetDetailView from './views/SetDetailView';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/capture" element={<CaptureView />} />
          <Route path="/set/:id" element={<SetDetailView />} />
          {/* Placeholder for stats */}
          <Route path="/stats" element={
            <div className="p-8 text-center text-slate-400">
              <i className="fas fa-tools text-4xl mb-4"></i>
              <p>학습 통계 기능은 준비 중입니다!</p>
            </div>
          } />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
