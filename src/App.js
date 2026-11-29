import { Route, BrowserRouter as Router, Switch } from 'react-router-dom/cjs/react-router-dom';
import './App.css';
import { Redirect } from "react-router-dom/cjs/react-router-dom";
import Header from './pages/header/header';
import Home from './pages/home/home';
import About from './pages/about/about';
import Footer from './pages/footer/footer';
import Contact from './pages/contact/contact';
import ScrollToTop from './scrollToTop';
import Services from './pages/services/services';
import ContractDrafting from './pages/contractDrafting/contractDrafting';

function App() {
  return (
    <>
    <Router>
      <ScrollToTop/>
      <Header></Header>
      <Switch>
        <Route exact path="/"><Redirect to="/home" /></Route>
        <Route path="/home" exact component={Home}></Route>
        <Route path="/about" exact component={About}></Route>
        <Route path="/services" exact component={Services}></Route>
        <Route path="/contract-drafting" exact component={ContractDrafting}></Route>
        <Route path="/contact" exact component={Contact}></Route>
      </Switch>
      <Footer></Footer>
    </Router>
    </>
  );
}

export default App;
