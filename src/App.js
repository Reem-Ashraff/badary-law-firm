import { Route, BrowserRouter as Router, Switch, useLocation } from 'react-router-dom/cjs/react-router-dom';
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
import Login from './pages/login/login';

function AppContent() {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith("/admin");
  return (
    <>
      <ScrollToTop/>
      {!isAdminPage &&<Header></Header>}
      <Switch>
        <Route exact path="/"><Redirect to="/home" /></Route>
        <Route path="/home" exact component={Home}></Route>
        <Route path="/about" exact component={About}></Route>
        <Route path="/services" exact component={Services}></Route>
        <Route path="/contract-drafting" exact component={ContractDrafting}></Route>
        <Route path="/contact" exact component={Contact}></Route>
        <Route path="/admin/login" exact component={Login}></Route>
      </Switch>
      {!isAdminPage && <Footer></Footer>}
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
export default App;
