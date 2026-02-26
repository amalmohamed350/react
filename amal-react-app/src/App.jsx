
import './App.css'
import Greetings from './components/Greetings';
import Header from './components/Header'
import { Tiriye } from './components/Counter';
import { ThemeToggle } from './components/ThemeSwitcher';
import Clicker from './components/Clicker';
import Inputter from './components/Inputter';
import WelcomeBack from './components/WelcomeMassage'; 
import Dashboard from './components/Dashboard';
import Notification from './components/Notification';
import UserList from './components/ListOfNames';
import NameForm from './components/NameForm';
import UncontrolledInput from './components/UncontrolledInput';
function App() {
  return (
    <>
      <UncontrolledInput />
      <NameForm />
      <UserList />
      <Dashboard />
      <WelcomeBack />
      <ThemeToggle />
      <Header />
      <Greetings name="Amal" surname="Mohamed" />
      <Tiriye />
      <Clicker />
      <Inputter />
      <Notification isAdmin={true} />
    </>
  );
}

export default App
