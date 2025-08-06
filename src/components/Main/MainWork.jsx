import grayson from '../../assets/images/grayson.png'
import clock from '../../assets/images/clock.png'
import заметка from '../../assets/images/заметка.png'
import чат from '../../assets/images/чат.png'
import aboutme from '../../assets/images/about-me.png'
import airpods from '../../assets/images/airpods.png'
import cinema from '../../assets/images/cinema.png'
import dburger from '../../assets/images/dburger.png'
import nike from '../../assets/images/nike.png'
import totembo from '../../assets/images/totembo.png'
const MainWork = () => {
    return (
        <div className="main__work">
            <div className="work__content">
                <h2>
                    Portfolio
                    <svg width="354" height="8" viewBox="0 0 254 4" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 1L253 3" stroke="url(#paint0_linear_33_72)" stroke-width="2" stroke-linecap="round" />
                        <defs>
                            <linearGradient id="paint0_linear_33_72" x1="127" y1="1" x2="127" y2="3" gradientUnits="userSpaceOnUse">
                                <stop stop-color="#FE9119" />
                                <stop offset="1" stop-color="#ED250A" />
                            </linearGradient>
                        </defs>
                    </svg>
                </h2>
                <div className="projects">
                    <a href="http://grayson-rho.vercel.app" target="_blank" rel="noopener noreferrer" className="project__card">
                        <img src={grayson} alt="" />
                        <p>
                            <span>HTML5/CSS3 Адаптация сайта</span>
                            Grayson
                        </p>
                    </a>
                    <a href="http://clock-topaz-one.vercel.app" target="_blank" rel="noopener noreferrer" className="project__card">
                        <img src={clock} alt="" />
                        <p>
                            <span>JAVA SCRIPT</span>
                            Clock
                        </p>
                    </a>
                    <a className="project__card" href="http://cinema-seven-theta.vercel.app" target="_blank" rel="noopener noreferrer">
                        <img src={cinema} alt="" />
                        <p>
                            <span>HTML5/CSS3 Адаптация сайта</span>
                            Cinema
                        </p>
                    </a>
                    <a className="project__card" href="http://burger-delta-dusky.vercel.app" target="_blank" rel="noopener noreferrer">
                        <img src={dburger} alt="" />
                        <p>
                            <span>JAVA SCRIPT</span>
                            D-Burger
                        </p>
                    </a>
                    <a className="project__card" href="http://airpods-ashy.vercel.app" target="_blank" rel="noopener noreferrer">
                        <img src={airpods} alt="" />
                        <p>
                            <span>HTML5/CSS3</span>
                            Airpods
                        </p>
                    </a>
                    <a className="project__card" href="http://nike-delta-nine.vercel.app
" target="_blank" rel="noopener noreferrer">
                        <img src={nike} alt="" />
                        <p>
                            <span>HTML5/CSS3 Адаптация сайта</span>
                            Nike Sneaker
                        </p>
                    </a>
                    <a className="project__card" href="http://totembo-three.vercel.app
" target="_blank" rel="noopener noreferrer">
                        <img src={totembo} alt="" />
                        <p>
                            <span>HTML5/CSS3</span>
                            Wristwatch
                        </p>
                    </a>
                    <a className="project__card" href="http://about-me-rouge-eight.vercel.app" target="_blank" rel="noopener noreferrer">
                        <img src={aboutme} alt="" />
                        <p>
                            <span>HTML5/CSS3 Адаптация сайта</span>
                            Pro-Web
                        </p>
                    </a>
                    <a className="project__card" href="http://note-app-lac-gamma.vercel.app
" target="_blank" rel="noopener noreferrer">
                        <img src={заметка} alt="" />
                        <p>
                            <span>REACT.JS</span>
                            App-note
                        </p>
                    </a>
                    <a className="project__card" href="http://chat-mauve-nine.vercel.app
" target="_blank" rel="noopener noreferrer">
                        <img src={чат} alt="" />
                        <p>
                            <span>REACT.JS</span>
                            Chat
                        </p>
                    </a>
                </div>
            </div>
        </div>
    )
}
export default MainWork