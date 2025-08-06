import './Aside.css'
import profilePicture from '../../assets/images/profilepicture.jpg'
import facebook from '../../assets/icons/facebook.svg'
import instagram from '../../assets/icons/instagram.svg'
import telegram from '../../assets/icons/telegram.svg'
import github from '../../assets/icons/github.svg'
const Aside = () => {
    return (
        <aside>
            <div className="aside__content">
                <div className="aside__content-t1">
                    <div className="aside__profile">
                        <img src={profilePicture} alt="" />
                        <div className="profile__title">
                            <h1>𝓝𝓾𝓻𝓵𝓪𝓷 <span>𝓣𝓾𝓻𝓰𝓪𝓷𝓪𝓵𝓲𝓮𝓿</span></h1>
                            <p>Front-End Developer</p>
                        </div>
                    </div>
                    <ul className="aside__list">
                        <li className="aside__list-link">
                            <a href="https://www.facebook.com/share/19sHRxndN3/" target="_blank" rel="noopener noreferrer"><img src={facebook} alt="" /></a>
                        </li>
                        <li className="aside__list-link">
                            <a href="https://www.instagram.com/nurlan__turganaliev?igsh=M3BscGd6eWVydmpn" target="_blank" rel="noopener noreferrer"><img src={instagram} alt="" /></a>
                        </li>
                        <li className="aside__list-link">
                            <a href="https://t.me/+998909191735" target="_blank" rel="noopener noreferrer"><img src={telegram} alt="" /></a>
                        </li>
                        <li className="aside__list-link">
                            <a href="https://github.com/turganaliyev" target="_blank" rel="noopener noreferrer"><img src={github} alt="" /></a>
                        </li>
                    </ul>
                </div>
                <div className="aside__resume">
                    <ul className="resume__list">
                        <li className='resume__list-link'>
                            <svg width="12" height="21" viewBox="0 0 12 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10 0.5H2C1.46957 0.5 0.960859 0.710714 0.585786 1.08579C0.210714 1.46086 0 1.96957 0 2.5V18.5C0 19.0304 0.210714 19.5391 0.585786 19.9142C0.960859 20.2893 1.46957 20.5 2 20.5H10C10.5304 20.5 11.0391 20.2893 11.4142 19.9142C11.7893 19.5391 12 19.0304 12 18.5V2.5C12 1.96957 11.7893 1.46086 11.4142 1.08579C11.0391 0.710714 10.5304 0.5 10 0.5ZM7 19.5H5V18.5H7V19.5ZM10 17.5H2V3.5H10V17.5Z" fill="url(#paint0_linear_310_18)" />
                                <defs>
                                    <linearGradient id="paint0_linear_310_18" x1="6" y1="0.5" x2="6" y2="20.5" gradientUnits="userSpaceOnUse">
                                        <stop stop-color="#FF9A1A" />
                                        <stop offset="1" stop-color="#EC1C09" />
                                    </linearGradient>
                                </defs>
                            </svg>
                            <div className="resume__list-link-descr">
                                Phone
                                <span>+998909191735</span>
                            </div>
                        </li>
                        <li className='resume__list-link'>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0.969999 5.65L10 0L19.03 5.65C19.61 6 20 6.63 20 7.36V17.36C20 18.46 19.1 19.36 18 19.36H2C0.9 19.36 0 18.46 0 17.36V7.36C0 6.63 0.389999 6 0.969999 5.65ZM2 17.36H18V9.36L10 14.36L2 9.36V17.36ZM10 12.36L18 7.36L10 2.36L2 7.36L10 12.36Z" fill="#FF9C1B" />
                            </svg>
                            <div className="resume__list-link-descr">
                                Email
                                <span>turganaliyev07@gmial.com</span>
                            </div>
                        </li>
                        <li className='resume__list-link'>
                            <svg width="16" height="22" viewBox="0 0 16 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M8.25 1C11.9766 1 15 3.87766 15 7.42188C15 11.5 10.5 17.9627 8.84766 20.1948C8.77907 20.2891 8.68917 20.3657 8.58531 20.4186C8.48144 20.4715 8.36655 20.499 8.25 20.499C8.13345 20.499 8.01856 20.4715 7.91469 20.4186C7.81083 20.3657 7.72093 20.2891 7.65234 20.1948C6 17.9636 1.5 11.5033 1.5 7.42188C1.5 3.87766 4.52344 1 8.25 1Z" stroke="#E80505" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                            <div className="resume__list-link-descr">
                                Location
                                <span>Uzbekistan, Tashkent</span>
                            </div>
                        </li>
                    </ul>

                    <a className='download' href="resume_nurlan_turganaliev.pdf" download>
                        <div className="download__content">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M8 12L3 7L4.4 5.55L7 8.15V0H9V8.15L11.6 5.55L13 7L8 12ZM2 16C1.45 16 0.979002 15.804 0.587002 15.412C0.195002 15.02 -0.000664969 14.5493 1.69779e-06 14V11H2V14H14V11H16V14C16 14.55 15.804 15.021 15.412 15.413C15.02 15.805 14.5493 16.0007 14 16H2Z" fill="#F2F7FC" />
                            </svg>
                            Download  Resume
                        </div>
                    </a>
                </div>
            </div>
        </aside>
    )
}
export default Aside;