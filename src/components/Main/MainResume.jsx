const MainResume = () => {
    return (
        <div className="main__resume">
            <div className="resume__content">
                <h2>
                    Resume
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
                <div className="resume__teach">
                    <div className="teach__education">
                        <div className="education__title">
                            <svg width="27" height="21" viewBox="0 0 27 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M1.15625 6.68213L13.304 1.82812L25.4517 6.68213L13.304 11.5361L1.15625 6.68213Z" stroke="url(#paint0_linear_157_652)" stroke-width="2.31143" stroke-linejoin="round" />
                                <path d="M25.4492 6.74609V12.0757M6.67578 9.23955V16.4293C6.67578 16.4293 9.45528 19.1643 13.3015 19.1643C17.1483 19.1643 19.9278 16.4293 19.9278 16.4293V9.23955" stroke="url(#paint1_linear_157_652)" stroke-width="2.31143" stroke-linecap="round" stroke-linejoin="round" />
                                <defs>
                                    <linearGradient id="paint0_linear_157_652" x1="13.304" y1="1.82812" x2="13.304" y2="11.5361" gradientUnits="userSpaceOnUse">
                                        <stop stop-color="#FF9C1B" />
                                        <stop offset="1" stop-color="#EC1B09" />
                                    </linearGradient>
                                    <linearGradient id="paint1_linear_157_652" x1="16.0625" y1="6.74609" x2="16.0625" y2="19.1643" gradientUnits="userSpaceOnUse">
                                        <stop stop-color="#FF9C1B" />
                                        <stop offset="1" stop-color="#EC1B09" />
                                    </linearGradient>
                                </defs>
                            </svg>
                            Education
                        </div>
                        <div className="education__descr">
                            <div className="descr__top">
                                <span>2022-2023</span>
                                C++ - базовый знание
                                <p>TUIT-университет</p>
                            </div>
                            <div className="descr__top">
                                <span>2024</span>
                                Front-End разработка
                                <p>Astrum-IT academy</p>
                            </div>
                            <div className="descr__top">
                                <span>2024-2024</span>
                                Front-End разработка
                                <p>PROWEB</p>
                            </div>
                        </div>
                    </div>

                </div>
                <div className="resume__skills">
                    <div className="skill">
                        <h2>Work Skills</h2>
                        <div className="skill__box">
                            <div className="skill__box-list">React.js</div>
                            <div className="skill__box-list">HTML 5</div>
                            <div className="skill__box-list">CSS 3</div>
                            <div className="skill__box-list">Figma </div>
                            <div className="skill__box-list">JavaScript</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default MainResume