import './App.css'

import Header from './Header.tsx'
import BodyMain from './BodyMain.tsx';

function App() {
  return (
    <div className="grid grid-cols-4 gap-4 border-2 border-yellow-500">
      <Header />
      <BodyMain />
    </div>
  );
}

export default App;