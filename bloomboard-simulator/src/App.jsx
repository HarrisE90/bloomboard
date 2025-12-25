import { Routes, Route, Navigate } from 'react-router-dom';
import AppShell from './components/layout/AppShell';
import { Landing } from './components/layout/Landing';
import DJMode from './components/dj/DJMode';
import JournalMode from './components/journal/JournalMode';
import Settings from './components/settings/Settings';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route element={<AppShell />}>
        <Route path="/dj" element={<DJMode />} />
        <Route path="/journal" element={<JournalMode />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
