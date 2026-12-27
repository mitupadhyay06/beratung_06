import logo from './logo.svg';
import './App.css';
import HeaderSection from './component/header';
import HomeSection from './routes/home';
import FooterSection from './component/footer';

function App() {
  return (
    <div className="App">
      <HeaderSection/>
      <HomeSection/>
      <FooterSection/>
    </div>
  );
}

export default App;
