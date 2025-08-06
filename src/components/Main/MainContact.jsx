import React from 'react';
import { useForm, ValidationError } from '@formspree/react';

function ContactForm() {
    const [state, handleSubmit] = useForm("mkgzqere");
    if (state.succeeded) {
        return <div class="thank-you-message"><h2>Спасибо!🎉</h2><p>Я получил ваше сообщение и скоро с вами свяжусь.</p></div>
    }
    return (
        <form onSubmit={handleSubmit} className='contact__form'>
            <div className="contact__form-descr">
                Я всегда открыт для обсуждения <span>новых проектов, возможностей в мире технологий, партнерств</span> и, что еще важнее,  <span>наставничества</span>.
            </div>
            <label htmlFor="email" className="contact__form-input">
                Phone or Email:
                <input id="email" type="email" name="email" />
            </label>
            <ValidationError prefix="Email" field="Email" errors={state.errors} />
            <label htmlFor="Name:" className="contact__form-input">
                Name:
                <input id="message" name="message" />
            </label>
            <ValidationError prefix="Name" field="Name" errors={state.errors} />
            <label htmlFor="message:" className="contact__form-input">
                Message:
                <input id="message" name="message" />
            </label>
            <ValidationError prefix="Message" field="Message" errors={state.errors} />
            <button disabled={state.submitting} className="submit">
                Submit
            </button>
        </form>
    );
}
const MainContact = () => {
    return (
        <div className="main__contact">
            <div className="contact__content">
                <h2>
                    Contact
                    <svg width="354" height="8" viewBox="0 0 254 4" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 1L253 3" stroke="url(#paint0_linear_104_465)" stroke-width="2" stroke-linecap="round" />
                        <defs>
                            <linearGradient id="paint0_linear_104_465" x1="127" y1="1" x2="127" y2="3" gradientUnits="userSpaceOnUse">
                                <stop stop-color="#FE9119" />
                                <stop offset="1" stop-color="#ED250A" />
                            </linearGradient>
                        </defs>
                    </svg>
                </h2>
                <div className="contact__info">
                    <a href="tel:+998909191735" className="contact__info-card">
                        <div className="info-card-title">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M20 10C19.9995 7.348 18.9457 4.80477 17.0705 2.92952C15.1952 1.05427 12.652 0.000530241 10 0V2C11.5821 2.00036 13.1286 2.46964 14.4441 3.34854C15.7596 4.22744 16.7851 5.47653 17.391 6.938C17.7931 7.90877 18.0001 8.94924 18 10H20ZM0 8V3C0 2.73478 0.105357 2.48043 0.292893 2.29289C0.48043 2.10536 0.734784 2 1 2H6C6.26522 2 6.51957 2.10536 6.70711 2.29289C6.89464 2.48043 7 2.73478 7 3V7C7 7.26522 6.89464 7.51957 6.70711 7.70711C6.51957 7.89464 6.26522 8 6 8H4C4 10.1217 4.84285 12.1566 6.34315 13.6569C7.84344 15.1571 9.87827 16 12 16V14C12 13.7348 12.1054 13.4804 12.2929 13.2929C12.4804 13.1054 12.7348 13 13 13H17C17.2652 13 17.5196 13.1054 17.7071 13.2929C17.8946 13.4804 18 13.7348 18 14V19C18 19.2652 17.8946 19.5196 17.7071 19.7071C17.5196 19.8946 17.2652 20 17 20H12C5.373 20 0 14.627 0 8Z" fill="url(#paint0_linear_108_561)" />
                                <path d="M15.543 7.704C15.8449 8.43183 16.0002 9.21206 16 10H14.2C14.2001 9.44841 14.0916 8.9022 13.8806 8.39257C13.6695 7.88295 13.3602 7.41989 12.9701 7.02986C12.5801 6.63983 12.1171 6.33046 11.6074 6.11944C11.0978 5.90841 10.5516 5.79987 10 5.8V4C11.1867 4.00006 12.3466 4.352 13.3333 5.0113C14.3199 5.6706 15.0889 6.60767 15.543 7.704Z" fill="url(#paint1_linear_108_561)" />
                                <defs>
                                    <linearGradient id="paint0_linear_108_561" x1="10" y1="0" x2="10" y2="20" gradientUnits="userSpaceOnUse">
                                        <stop stop-color="#FF9A1A" />
                                        <stop offset="1" stop-color="#E80505" />
                                    </linearGradient>
                                    <linearGradient id="paint1_linear_108_561" x1="13" y1="4" x2="13" y2="10" gradientUnits="userSpaceOnUse">
                                        <stop stop-color="#FF9A1A" />
                                        <stop offset="1" stop-color="#E80505" />
                                    </linearGradient>
                                </defs>
                            </svg>Phone:
                        </div>
                        <p>
                            +998909191735
                        </p>
                    </a>
                    <a href="mailto:turganaliyev07@gmail.com" className="contact__info-card">
                        <div className="info-card-title">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M11.7078 13.0953C11.0478 13.0953 10.5078 12.5553 10.5078 11.8953C10.5078 11.2353 11.0478 10.6953 11.7078 10.6953C12.3678 10.6953 12.9078 11.2353 12.9078 11.8953C12.9078 12.5553 12.3678 13.0953 11.7078 13.0953Z" fill="url(#paint0_linear_108_564)" />
                                <path d="M12 17.25C13.3924 17.25 14.7277 16.6969 15.7123 15.7123C16.6969 14.7277 17.25 13.3924 17.25 12C17.25 10.6076 16.6969 9.27226 15.7123 8.28769C14.7277 7.30312 13.3924 6.75 12 6.75C10.6076 6.75 9.27226 7.30312 8.28769 8.28769C7.30312 9.27226 6.75 10.6076 6.75 12C6.75 13.3924 7.30312 14.7277 8.28769 15.7123C9.27226 16.6969 10.6076 17.25 12 17.25ZM12 8.625C13.8375 8.6475 15.33 10.185 15.33 12.0375V12.645C15.33 13.3125 14.7825 13.86 14.115 13.86C13.6575 13.86 13.26 13.605 13.05 13.23C12.705 13.575 12.225 13.7925 11.7 13.7925C10.65 13.7925 9.795 12.9375 9.795 11.8875C9.795 10.8375 10.65 9.9825 11.7 9.9825C12.1575 9.9825 12.57 10.1475 12.9 10.41V10.3425C12.9 10.1475 13.0725 9.99 13.2675 9.99C13.4625 9.99 13.62 10.1475 13.62 10.3425V12.6525C13.62 12.7858 13.6729 12.9136 13.7672 13.0078C13.8614 13.1021 13.9892 13.155 14.1225 13.155C14.2558 13.155 14.3836 13.1021 14.4778 13.0078C14.5721 12.9136 14.625 12.7858 14.625 12.6525V12.045C14.625 10.5675 13.44 9.3525 11.9925 9.33C11.2725 9.33 10.59 9.6 10.08 10.1025C9.57 10.605 9.285 11.28 9.285 12C9.285 13.47 10.485 14.67 11.955 14.67C12.0485 14.67 12.1381 14.7071 12.2043 14.7732C12.2704 14.8394 12.3075 14.929 12.3075 15.0225C12.3075 15.116 12.2704 15.2056 12.2043 15.2718C12.1381 15.3379 12.0485 15.375 11.955 15.375C10.095 15.375 8.58 13.86 8.58 12C8.58 11.0925 8.9325 10.2375 9.585 9.6C10.23 8.955 11.0925 8.61 12 8.625Z" fill="url(#paint1_linear_108_564)" />
                                <path d="M0.750002 5.2575C0.750002 4.4235 1.4235 3.75 2.2575 3.75H21.75C22.5818 3.75 23.25 4.428 23.25 5.2575V18.75C23.25 19.5817 22.572 20.25 21.7425 20.25H2.2575C2.05945 20.2503 1.86329 20.2115 1.68026 20.1359C1.49722 20.0602 1.33092 19.9492 1.19088 19.8091C1.05083 19.6691 0.939804 19.5028 0.86415 19.3197C0.788496 19.1367 0.749705 18.9406 0.750002 18.7425V5.2575ZM2.25 5.25375V5.6265L7.0125 8.661C6.73101 9.07989 6.5037 9.53274 6.336 10.0087L2.25 7.40475V17.01L6.465 14.3243C6.65955 14.7872 6.91153 15.2239 7.215 15.624L2.31 18.75H21.7013L16.7835 15.6202C17.0871 15.2197 17.3391 14.7825 17.5335 14.319L21.75 17.0033V7.41L17.661 10.0125C17.4938 9.53632 17.267 9.08322 16.986 8.664L21.75 5.63325V5.25225L21.747 5.25H2.25375L2.2515 5.2515L2.25075 5.253L2.25 5.25375Z" fill="url(#paint2_linear_108_564)" />
                                <defs>
                                    <linearGradient id="paint0_linear_108_564" x1="11.7078" y1="10.6953" x2="11.7078" y2="13.0953" gradientUnits="userSpaceOnUse">
                                        <stop stop-color="#FF961A" />
                                        <stop offset="1" stop-color="#EC1908" />
                                    </linearGradient>
                                    <linearGradient id="paint1_linear_108_564" x1="12" y1="6.75" x2="12" y2="17.25" gradientUnits="userSpaceOnUse">
                                        <stop stop-color="#FF961A" />
                                        <stop offset="1" stop-color="#EC1908" />
                                    </linearGradient>
                                    <linearGradient id="paint2_linear_108_564" x1="12" y1="3.75" x2="12" y2="20.25" gradientUnits="userSpaceOnUse">
                                        <stop stop-color="#FF961A" />
                                        <stop offset="1" stop-color="#EC1908" />
                                    </linearGradient>
                                </defs>
                            </svg>Email:
                        </div>
                        <p>
                            turganaliyev07@gmail.com
                        </p>
                    </a>
                </div>
                <ContactForm />
            </div>
        </div>
    )
}
export default MainContact;