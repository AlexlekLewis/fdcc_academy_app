import { AppRouter } from './router';
import { QueryProvider } from '@/lib/query-provider';
import './App.css'

function App() {
  return (
    <QueryProvider>
      <AppRouter />
    </QueryProvider>
  );
}

export default App
