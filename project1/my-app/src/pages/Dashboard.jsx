import React, {useState,useMemo} from "react";
import {Link} from "react-router";
import { FaCalendarAlt, FaFileAlt, FaSync, FaSyncAlt } from "react-icons/fa";

const Dashboard = ()=>{
    const [lastUpdated, setLastUpdated] = useState(new Date());
    const [period, setPeriod] = useState("week");
    const [refreshing, setRefreshing] = useState(false);

    const greeting = useMemo(()=>{
        const hour = new Date().getHours();

        if(hour < 12) return "Good morning";
        if(hour < 18) return "Good afternoon";
        return "Good evening";
    },[]);

    const refreshHandler = ()=>{
        setRefreshing(true);
        window.setTimeout(()=>{
            setLastUpdated(new Date());
            setRefreshing(false);
        },800)
    };

    const statsData = [
        {
            title: "Total Users",
            value: "2,350",
            change: '+12.5%',
            isPositive: true,
            icon: '',
            color: 'primary'
        },
        {
            title: "Revenue",
            value: "$24,580",
            change: '+8.2%',
            isPositive: true,
            icon: '',
            color: 'success'
        },
        {
            title: "Orders",
            value: "1,254",
            change: '-3.4%',
            isPositive: false,
            icon: '',
            color: 'warning'
        },
        {
            title: "Conversion Rate",
            value: "4.7%",
            change: '+2.1%',
            isPositive: true,
            icon: '',
            color: 'info'
        },
    ];

    return (
        <div className="main-dashboard">

            <style>{
            `
            .main-dashboard .command-card{
                border: 0;
                border-radius: 16px;
                box-shadow: 0 5px 18px rgba(0,0,0,.07);

                background: linear-gradient(130deg, #0b03fc, #fc03f8);
                color: #fff;
            }

            .main-dashboard .circle-pattern{
                opacity: .18;
                overflow: hidden;
            }

            .main-dashboard .circle-pattern::before, .main-dashboard .circle-pattern::after{
                content: "";
                border: 35px solid #fff;
                border-radius: 50%;

                position: absolute;
            }

            .main-dashboard .circle-pattern::before{
                width: 220px;
                height: 220px;

                right: -60px;
                top: -90px;
            }

            .main-dashboard .circle-pattern::after{
                width: 140px;
                height: 140px;

                right: 150px;
                bottom: -100px;
            }

            .main-dashboard .refresh-spin{
                animation: dashboard-spin .8s linear infinite;
            }
            
            @keyframes dashboard-spin{
                to{
                    transform: rotate(360deg);
                }
            }
            `    
            }</style>

            <div className="card command-card position-relative overflow-hidden mb-4">
                <div className="circle-pattern"></div>
                <div className="card-body p-4">
                    <div className="row">
                        <div className="col-lg-7">
                            <p className="opacity-75 mb-2">Thursday, 16 July 2026</p>
                            <h3 className="fw-bold mb-2">{greeting}, Kyaw Kyaw 👋</h3>
                            <p className="opacity-75 mb-4">Here is what is happening with your business today.</p>
                            <div className="d-flex flex-wrap gap-2">
                                <Link to="/reports" className="btn btn-light text-primary fw-semibold"> <FaFileAlt className="me-2"/> View Reports</Link>
                                <Link to="/calendar" className="btn btn-outline-light"> <FaCalendarAlt className="me-2"/> Open Calendar</Link>
                            </div>
                        </div>
                        <div className="col-md-5">
                            <div className="bg-white bg-opacity-10 rounded-4 p-4">
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <span>Today's target</span>
                                    <strong>78%</strong>
                                </div>
                                <div className="progress bg-white bg-opacity-25 mb-3" style={{height:8}}>
                                    <div className="progress-bar bg-white" style={{width: "78%"}}></div>
                                </div>
                                <small className="opacity-75">$4,280 of the $5,500 daily revenue goal</small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
                <div>
                    <h5 className="fw-bold mb-1">Business Overview</h5>
                    <small className="text-muted">Last updated at {lastUpdated.toLocaleTimeString('en-US',{hour: "numeric", minute: '2-digit'})}</small>
                </div>

                <div className="d-flex gap-2">
                    <select name="" id="" className="form-select" value={period} onChange={(event)=>setPeriod(event.target.value)}>
                        <option value="today">Today</option>
                        <option value="week">This Week</option>
                        <option value="month">This Month</option>
                        <option value="year">Today</option>
                    </select>

                    <button className="btn btn-outline-primary" onClick={refreshHandler} disabled={refreshing}>
                        <FaSyncAlt className={refreshing ? "refresh-spin" : ""} />
                    </button>
                </div>
            </div>

            <div className="row g-4 mb-4">
                <div className="col-lg-3 col-md-6">

                </div>
            </div>

            <h6 className="mb-4">Dashboard Overview</h6>

            {/* Stats Cards */}
            <div className="row g-4 mb-3">
                <div className="col-md-3 col-sm-6">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h6>Revenue Analytics</h6>
                        <div>
                            <button className="btn btn-outline-primary btn-sm me-2">Monthly</button>
                            <button className="btn btn-outline-secondary btn-sm me-2">Yearly</button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Chars and Activitys */}
            <div className="row g-4 mb-3">
                <div className="col-md-8">
                    <div className="card dashboard-card">
                        <div className="card-body">
                

                            
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card dashboard-card">
                        <div className="card-body">
                            <h6>Recent Activity</h6>
                        </div>
                    </div>
                </div>
            </div>

            {/* Additional Metrics */}
            <div className="row g-4 mb-3">
                <div className="col-md-4">
                    <div className="card dashboard-card">
                        <div className="card-body">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <h6 className="text-muted mb-1">Avg. Session</h6>
                                    <h5 className="mb-0">4m 32s</h5>
                                </div>
                                <div className="bg-success bg-opacity-10 text-success rounded-circle p-3">
                                    <i>icon</i>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card dashboard-card">
                        <div className="card-body">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <h6 className="text-muted mb-1">Bounce Rate</h6>
                                    <h5 className="mb-0">42.5%</h5>
                                </div>
                                <div className="bg-danger bg-opacity-10 text-danger rounded-circle p-3">
                                    <i>icon</i>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card dashboard-card">
                        <div className="card-body">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <h6 className="text-muted mb-1">Growth</h6>
                                    <h5 className="mb-0">4m 32s</h5>
                                </div>
                                <div className="bg-primary bg-opacity-10 text-primary rounded-circle p-3">
                                    <i>icon</i>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard;