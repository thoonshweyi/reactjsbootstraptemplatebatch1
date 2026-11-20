import React, { useState, useEffect } from "react";
import { FaCheckCircle, FaClock, FaDesktop, FaExclamationTriangle, FaGlobeAsia, FaKey, FaLaptop, FaLock, FaMapMarkerAlt, FaMobileAlt, FaShieldAlt, FaSignOutAlt, FaSpinner, FaUserShield } from "react-icons/fa";
import {useNavigate} from "react-router";

const ACTIVE_SESSIONS = [
    {
        id: 1,
        device: "Ubuntu Desktop",
        activity: "Active Now",
        icon: FaDesktop
    },
    {
        id: 2,
        device: "iPhone",
        activity: "2 hours ago",
        icon: FaMobileAlt
    },
    {
        id: 3,
        device: "Window Laptop",
        activity: "3 days ago",
        icon: FaLaptop
    },
];

const LOGIN_PATH = "/"; // /login

const Logout = ()=>{
    const navigate = useNavigate();

    const [logoutAllDevices, setLogoutAllDevices] = useState(false);
    const [stage, setStage] = useState("confirm"); // confirm processing success
    const [countdown, setCountdown] = useState(3);
    const [error, setError] = useState("");


    const goToDashboard = ()=>navigate("/dashboard",{replace:true});
    const goToLoginNow = ()=>navigate(LOGIN_PATH,{replace:true});

    useEffect(()=>{
        if(stage !== 'processing') return;

        const logoutTimer = window.setTimeout(()=>{
            try{
                // Remove only authentication data.
                // eg: auth_token
                // eg. refresh_token
                // eg. current_user

                setStage('success');
            }catch{
                setError("Logout could not be completed. Please try agin.");
                setStage('confirm');
            }
        },1200); // 1.2s

        return ()=>window.clearTimeout(logoutTimer);
    },[stage]);

    useEffect(()=>{
        if(stage !== 'success') return;

        if(countdown === 0){
            navigate(LOGIN_PATH,{replace:true});
            true;
        }

        const countdownTimer = window.setTimeout(()=>{
            setCountdown(value=>value -1);
        },1000); // 1s

        return ()=>window.clearTimeout(countdownTimer); // ****
    },[stage, countdown, navigate]);

    const logoutHandler = ()=>{
        setError("");
        setStage('processing');
    };


    return (
        <div className="logout-page py-4">
            <style>{`
                .logout-page{
                    min-height: calc(100vh - 120px);

                    display:grid;
                    place-items:center;
                }

                .logout-page .logout-wrapper{
                    width: min(950px,100%);
                }

                .logout-page .logout-card{
                    border:0;
                    box-shadow: 0 5px 30px rgba(0,0,0,0.1);
                    border-radius: 30px;
                    overflow:hidden;
                }

                /* left side */

                .logout-page .security-panel{
                    height: 100%;
                    background: linear-gradient(145deg,#3c43ab,#424ee3);
                    color: #ffffff;
                }

                .logout-page .security-icon{
                    width: 75px;
                    height: 75px;
                    background: rgba(255,255,255,.12);
                    font-size: 30px;
                    border-radius: 15px;

                    display: inline-flex;
                    justify-content:center;
                    align-items:center;
                }

                .logout-page .feature-icon{
                    width: 35px;
                    height: 35px;
                    background: rgba(255,255,255,.12);
                    border-radius: 8px;

                    display: inline-flex;
                    justify-content:center;
                    align-items:center;
                    flex: 0 0 auto; /* flex-grow, flex-shrink, flex-basis */
                }

                /* right side first page */
                .logout-page .user-avatar{
                    width: 65px;
                    height: 65px;
                    background: rgba(32,24,24,0.12);
                    color:blue;
                    font-size: 18px;
                    font-weight: 700;
                    border-radius: 50%;

                    display: inline-flex;
                    justify-content:center;
                    align-items:center;
                    flex: 0 0 auto;
                }

                .logout-page .session-item{
                    border: 1px solid #f4f4f4;
                    border-radius: 15px;
                }

                .logout-page .session-icon{
                    width: 40px;
                    height: 40px;
                    background: #f4f4f4;
                    color: #777;
                    border-radius: 12px;

                    display: inline-flex;
                    justify-content:center;
                    align-items:center;
                    flex: 0 0 auto;
                }

                .logout-page .logout-option{
                    border: 1px solid #f4f4f4;
                    border-radius: 15px;
                    cursor:pointer;

                    transition: .2 ease;
                }

                .logout-page .logout-option.active{
                    background: rgba(0,0,0,0.04);
                    border-color:red;
                }


                /* right side, seciond page */
                .logout-page .processing-icon{
                    width: 90px;
                    height: 90px;
                    background: #898dd9;
                    color: blue;
                    border-radius: 12px;
                    font-size: 35px;
                    border-radius: 50%;

                    display: inline-flex;
                    justify-content:center;
                    align-items:center;
                    flex: 0 0 auto;
                }

                .logout-page .spinning{
                    animation: logout-spin 0.85s linear infinite
                }

                @keyframes logout-spin{
                    to{
                        transform: rotate(360deg);
                    }
                }

                /* right side, third page */
                .logout-page .success-icon{
                    width: 90px;
                    height: 90px;
                    background: #898dd9;
                    color: blue;
                    border-radius: 12px;
                    font-size: 35px;
                    border-radius: 50%;

                    display: inline-flex;
                    justify-content:center;
                    align-items:center;
                    flex: 0 0 auto;
                }

            `}</style>
            <div className="logout-wrapper">
                <div className="card logout-card">
                    <div className="row g-0">
                        <div className="col-lg-5 d-none d-lg-block">
                            <div className="security-panel p-5">
                                <span className="security-icon"><FaShieldAlt /></span>
                                <h3 className="fw-bold mb-3">Secure Sign Out</h3>
                                <p className="opacity-75 mb-5">End your administrator session safety and protect sensitive dashboard data.</p>

                                <div className="d-flex gap-3 mb-4">
                                    <span className="d-flex gap-3 feature-icon"><FaKey/></span>
                                    <div>
                                        <h6 className="fw-semibold mb-1">Token Revocation</h6>
                                        <small className="opacity-75">Your authentication token should be revoded by the API.</small>
                                    </div>
                                </div>

                                <div className="d-flex gap-3 mb-4">
                                    <span className="d-flex gap-3 feature-icon"><FaLock/></span>
                                    <div>
                                        <h6 className="fw-semibold mb-1">Protected Session</h6>
                                        <small className="opacity-75">Use sign out whenever you finnish on a shared computer.</small>
                                    </div>
                                </div>

                                <div className="d-flex gap-3 mb-4">
                                    <span className="d-flex gap-3 feature-icon"><FaGlobeAsia/></span>
                                    <div>
                                        <h6 className="fw-semibold mb-1">Device Control</h6>
                                        <small className="opacity-75">You can close the session on you other devices too.</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-7">

                            {
                                stage === 'confirm' &&
                                <div className="p-4">
                                    <div className="text-center mb-4">
                                        <span className="user-avatar mb-3">KK</span>
                                        <h4 className="fw-bold mb-1">Ready to leave?</h4>
                                        <p className="text-muted mb-0">You are signed in as Kyaw Kyaw.</p>
                                        <small className="text-muted">kyawkyaw@example.com</small>
                                    </div>

                                    {
                                        error && (
                                            <div className="alert alert-danger border-0 rounded-4">
                                                <FaExclamationTriangle className="me-2" />
                                            </div>
                                        )
                                    }

                                    <div className="session-item p-3 mb-3">
                                        <div className="d-flex align-items-center gap-3">
                                            <span className="session-icon"><FaDesktop/></span>

                                            <div className="flex-grow-1">
                                                <div className="d-flex justify-content-between align-items-center gap-2">
                                                    <h6 className="small fw-semibold mb-1">Ubuntu Desktip - Chrome</h6>
                                                    <span className="badge bg-success bg-opacity-10 text-success">Current</span>
                                                </div>

                                                <div className="small text-muted mb-0">
                                                    <FaMapMarkerAlt className="me-1" /> Yangon, Myanmar
                                                    <span className="mx-2"></span>
                                                    <FaClock className="me-1" /> Active Now
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <label className={`d-flex align-items-start gap-3 p-3 mb-3 logout-option ${logoutAllDevices ? 'active' : ''}`}>
                                        <input type="checkbox" className="form-check-input mb-1" checked={logoutAllDevices} onChange={(event)=> setLogoutAllDevices(event.target.checked)}/>
                                        <span>
                                            <strong className="d-block small mb-1">Log out from all devices.</strong>
                                            <small className="text-muted">End {ACTIVE_SESSIONS.length} active sessions, including phones and other computers.</small>
                                        </span>
                                    </label>

                                    {
                                        logoutAllDevices && (
                                            <div className="bg-light rounded-4 p-3 mb-4">
                                                {
                                                    ACTIVE_SESSIONS.map(session=>{
                                                        const DeviceIcon = session.icon;
                                                        return (
                                                            <div className="d-flex align-items-center gap-2 py-2" key={session.id}>
                                                                <DeviceIcon className="text-secondary" />
                                                                <span className="small flex-grow-1">{session.device}</span>
                                                                <small className="text-muted">{session.activity}</small>
                                                            </div>
                                                        )
                                                    })
                                                }
                                            </div>
                                        )
                                    }

                                    <div className="alert alert-warning border-0 rounded-4 small">
                                        <FaExclamationTriangle className="me-2" /> Unsaved forms or drafts in this session may be lost.
                                    </div>

                                    <div className="d-grid gap-2">
                                        <button className="btn btn-danger btn-lg" onClick={logoutHandler}>
                                            <FaSignOutAlt className="mb-2" /> {logoutAllDevices ? 'Log Out All Devices' : 'Yes, Log Me Out.'}
                                        </button>

                                        <button className="btn btn-light" onClick={goToDashboard}>
                                            <FaSignOutAlt className="mb-2" /> Return to Dashboard
                                        </button>
                                    </div>
                                
                                </div>
                            }


                            {
                                stage === 'processing' && (
                                <div className="d-flex flex-column justify-content-center align-items-center p-5" style={{minHeight: 500}}>
                                    <span className="processing-icon mb-4"><FaSpinner className="spinning" /></span>
                                    <h4 className="fw-bold mb-2">Signing you out....</h4>
                                    <p className="text-muted mb-4">{logoutAllDevices ? 'Closing your session across all devices.' : 'Securely ending you current session.'}</p>

                                    <div className="w-75 progress" style={{height: 7}}>
                                        <div className="w-100 progress-bar progress-bar-striped grobress-bar-animated"></div>
                                    </div>

                                    <small className="text-muted mt-3">Please do not close this page.</small>
                                </div>
                                )
                            }

                            {
                                stage === 'success' && (
                                <div className="d-flex flex-column justify-content-center align-items-center p-5" style={{minHeight: 500}}>
                                    <span className="success-icon mb-4"><FaCheckCircle /></span>
                                    <h4 className="fw-bold mb-2">Logged out successfully.</h4>
                                    <p className="text-muted mb-4">Your current administrator session has been closed.</p>

                                    <p className="small text-muted mb-4">
                                        Redirecting to the login page in <strong className="text-primary">{countdown}</strong> second{countdown ===1 ? "" : ''}.
                                    </p>

                                    <button className="btn btn-primary px-4" onClick={goToLoginNow}>
                                        <FaUserShield className="me-2" /> Go to Login Now
                                    </button>

                                    
                                    <div className="w-100 bg-light rounded-4 mt-4">
                                        <small className="text-mute">For extra safety on a shared device close browser after signout.</small>
                                    </div>

                                </div>
                                )
                            }

                           
                        </div>
                    </div>
                </div>

                <p className="text-center text-muted small mt-4 mb-0">Need help? Contact your system administrator.</p>
            </div>

        </div>
    )
}

export default Logout;