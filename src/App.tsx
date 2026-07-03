import { HashRouter } from 'react-router-dom';
import CivitasApp from './remote/App';

export default function App() {
  return (
    <HashRouter>
      <CivitasApp />
    </HashRouter>
  );
}
