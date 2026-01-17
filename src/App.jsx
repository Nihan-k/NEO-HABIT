import { SoundProvider } from './context/SoundContext';
import { HabitProvider } from './context/HabitContext';
import Layout from './components/layout/Layout';
import Dashboard from './components/dashboard/Dashboard';

function App() {
  return (
    <SoundProvider>
      <HabitProvider>
        <Layout>
          <Dashboard />
        </Layout>
      </HabitProvider>
    </SoundProvider>
  );
}

export default App;
