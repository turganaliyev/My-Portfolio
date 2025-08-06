import './Main.css';
import MainList from './MainList';
import MainHome from './MainHome';
import MainResume from './MainResume';
import MainWork from './MainWork';
import MainContact from './MainContact';
import { Route, Routes } from 'react-router-dom';
const Main = () => {
    return (
        <main>
            <MainList />
            <Routes>
                <Route path='/' element={<MainHome />} />
                <Route path='/resume' element={<MainResume />} />
                <Route path='/projects' element={<MainWork />} />
                <Route path='/contact' element={<MainContact />} />
            </Routes>
        </main>
    )
}
export default Main;