import './App.css'

import Header from './Header.tsx'
import Body from './Body.tsx';
import HeaderNav from './HeaderNav.tsx';

function App() {
  return (
    <div className="flex flex-col gap-3 border-2 w-full max-w-7/10 mx-auto h-screen border-yellow-500">
      <Header />
      <HeaderNav />
      <Body />
    </div>
  );
}

export default App;