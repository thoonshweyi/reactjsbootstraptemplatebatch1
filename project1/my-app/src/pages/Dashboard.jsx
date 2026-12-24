import React, {useState,useMemo} from "react";
import {Link} from "react-router";
import { FaArrowDown, FaArrowRight, FaArrowUp, FaBell, FaBoxOpen, FaCalendarAlt, FaChartLine, FaCheckCircle, FaClock, FaDatabase, FaDollarSign, FaExclamation, FaEye, FaFileAlt, FaPlus, FaServer, FaShieldAlt, FaShoppingBag, FaSync, FaSyncAlt, FaUserPlus, FaUsers, FaWallet } from "react-icons/fa";

const DASHBOARDDATAS = {
    today: {
        metrics:{
            revenue: 4280,
            orders: 138,
            customers: 46,
            conversion: 5.8
        },
        changes: {
            revenue: 12.4,
            orders: 8.2,
            customers: 6.7,
            conversion: -1.3
        },
        chart: [
            {label: "8 AM", revenue: 280, orders: 9},
            {label: "10 AM", revenue: 520, orders: 17},
            {label: "12 AM", revenue: 740, orders: 14},
            {label: "2 PM", revenue: 680, orders: 21},
            {label: "4 PM", revenue: 960, orders: 31},
            {label: "6 PM", revenue: 1100, orders: 36},
        ]
    },
    week: {
        metrics:{
            revenue: 28450,
            orders: 824,
            customers: 286,
            conversion: 6.4
        },
        changes: {
            revenue: 15.8,
            orders: 10.6,
            customers: 9.2,
            conversion: 2.1
        },
        chart: [
            {label: "Mon", revenue: 3200, orders: 96},
            {label: "Tue", revenue: 3850, orders: 112},
            {label: "Web", revenue: 3540, orders: 105},
            {label: "Thu", revenue: 4210, orders: 121},
            {label: "Fri", revenue: 4680, orders: 138},
            {label: "Sat", revenue: 4050, orders: 116},
            {label: "Sun", revenue: 4920, orders: 136},
        ]
    },
    month: {
        metrics:{
            revenue: 118600,
            orders: 3450,
            customers: 1248,
            conversion: 6.9
        },
        changes: {
            revenue: 18.7,
            orders: 12.3,
            customers: 11.5,
            conversion: 3.2
        },
        chart: [
            {label: "Week 1", revenue: 24800, orders: 710},
            {label: "Week 2", revenue: 27600, orders: 805},
            {label: "Week 3", revenue: 30200, orders: 886},
            {label: "Week 4", revenue: 36000, orders: 1049},
        ]
    },
    year: {
        metrics:{
            revenue: 1248500,
            orders: 36820,
            customers: 13740,
            conversion: 7.2
        },
        changes: {
            revenue: 24.5,
            orders: 19.8,
            customers: 16.4,
            conversion: 4.6
        },
        chart: [
            {label: "Jan", revenue: 74000, orders: 2210},
            {label: "Feb", revenue: 81000, orders: 2390},
            {label: "Mar", revenue: 89500, orders: 2580},
            {label: "Apr", revenue: 948000, orders: 2790},
            {label: "May", revenue: 102400, orders: 3010},
            {label: "Jun", revenue: 108600, orders: 3180},
            {label: "Jul", revenue: 116900, orders: 3420},
            {label: "Aug", revenue: 110200, orders: 3260},
            {label: "Sep", revenue: 119800, orders: 3510},
            {label: "Oct", revenue: 124500, orders: 3680},
            {label: "Nov", revenue: 133400, orders: 3920},
            {label: "Dec", revenue: 145800, orders: 4270},
        ]
    }
}

const currency = new Intl.NumberFormat("en-US",{
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
});

const number = new Intl.NumberFormat('en-US');

const RECENT_ORDERS = [
    {id:"ORD-1024", customer: "Kyaw Kyaw", initials: "KK", product: "MaceBook Pro 14", amount: "2199", status: "Completed", time: "2 min ago"},
    {id:"ORD-1023", customer: "Su Su", initials: "SS", product: "Office Chair", amount: "488", status: "Pending", time: "12 min ago"},
    {id:"ORD-1022", customer: "Aung Aung", initials: "AA", product: "iPhone 17 Pro", amount: "6357", status: "Completed", time: "24 min ago"},
    {id:"ORD-1021", customer: "Mya Mya", initials: "MM", product: "Running Shoes", amount: "312", status: "Processing", time: "48 min ago"},
    {id:"ORD-1020", customer: "Zaw Zaw", initials: "ZZ", product: "Headphones", amount: "520", status: "Cancelled", time: "1h ago"},
];

const  STATUS_CLASS = {
    Completed: "success",
    Pending: "warning",
    Processing: "primary",
    Cancelled: "danger"
};

const ACTIVITIES = [
    {id:1, title: "New customer registered", detail: "Thiri created a customer account", time: "3 min ago", icon: FaUserPlus, color: "primary"},
    {id:2, title: "Payment received", detail: "Order ORD_1024 was paid successfully", time: "8 min ago", icon: FaWallet, color: "success"},
    {id:3, title: "Low stock warning", detail: "Wireless Mouse has only 4 unit left.", time: "32 min ago", icon: FaExclamation, color: "warning"},
    {id:4, title: "Report generated", detail: "Monthly sales report is ready.", time: "2hr ago", icon: FaFileAlt, color: "info"},
    {id:5, title: "Database backup", detail: "Automatic backup completed", time: "3hr ago", icon: FaDatabase, color: "seondary"},
];

const STOCK_ALERTS = [
    {id:1, product: "Wireless Mouse", sku: "WM-1004", stock: 4, alert: 10},
    {id:1, product: "USB-C Hub", sku: "UH-2012", stock: 6, alert: 12},
    {id:1, product: "Office Chair", sku: "OC-1018", stock: 3, alert: 8},
    {id:1, product: "Mechanical Keyboard", sku: "MK-4025", stock: 7, alert: 15},
];

const MetricCard = ({title,description,value,change,color,icon:Icon})=>{
    const positive = change >= 0;

    return (
        <div className="h-100 card command-card">
            <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-start mb-3">
                    <span className={`bg-${color} bg-opacity-10 text-${color} metric-icon`}>
                        <Icon />
                    </span>

                    <span className={`small fw-semibold ${positive ? 'text-success' : 'text-danger'}`}>
                        {positive ? <FaArrowUp/> : <FaArrowDown/>} {Math.abs(change)}%
                    </span>
                </div>
                <h4 className="fw-bold mb-1">{value}</h4>
                <p className="small fw-semibold mb-1">{title}</p>
                <small className="text-muted">{description}</small>
            </div>
        </div>
    )
};

const Dashboard = ()=>{
    const [lastUpdated, setLastUpdated] = useState(new Date());
    const [period, setPeriod] = useState("week");
    const [chart,setChart] = useState("revenue");
    const [refreshing, setRefreshing] = useState(false);

    const perioddata = DASHBOARDDATAS[period];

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
            .main-dashboard .welcome-card{
                background: linear-gradient(130deg, #0b03fc, #fc03f8);
                color: #fff;
            }

            .main-dashboard .command-card{
                border: 0;
                border-radius: 16px;
                box-shadow: 0 5px 18px rgba(0,0,0,.07);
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

            .main-dashboard .metric-icon{
                width: 46px;
                height: 46px;
                font-size: 17px;
                border-radius: 12px;

                display: inline-flex;
                justify-content: center;
                align-items: center;
            }
            
            .main-dashboard .quick-action{
                height: 100%;
                text-decoration: none;
                color: #444;
                border: 1px solid #eee;
                border-radius: 15px;

                transition: .2s ease;
            }
            
            .main-dashboard .quick-action:hover{
                border-color: blue;
                color:blue;
                transform: translateY(-2px);
            }

            .main-dashboard .quick-icon{
                width: 38px;
                height: 38px;
                border-radius: 8px;

                display: inline-flex;
                justify-content:center;
                align-items:center;
            }
            `    
            }</style>

            <div className="card welcome-card command-card position-relative overflow-hidden mb-4">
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
                        <option value="year">This Year</option>
                    </select>

                    <button className="btn btn-outline-primary" onClick={refreshHandler} disabled={refreshing}>
                        <FaSyncAlt className={refreshing ? "refresh-spin" : ""} />
                    </button>
                </div>
            </div>

            <div className="row g-4 mb-4">
                <div className="col-lg-3 col-md-6">
                    <MetricCard title="Total Revenue" description="Completed order revenue" value={currency.format(perioddata.metrics.revenue)} change={perioddata.changes.revenue} color="success" icon={FaDollarSign} />
                </div>
                <div className="col-lg-3 col-md-6">
                    <MetricCard title="Total Orders" description="All customer orders" value={number.format(perioddata.metrics.orders)} change={perioddata.changes.orders} color="primary" icon={FaShoppingBag} />
                </div>
                <div className="col-lg-3 col-md-6">
                    <MetricCard title="New Customers" description="Newly registered users" value={number.format(perioddata.metrics.customers)} change={perioddata.changes.customers} color="info" icon={FaUsers} />
                </div>
                <div className="col-lg-3 col-md-6">
                    <MetricCard title="Coversion Rate" description="Visitors who purchased" value={`${perioddata.metrics.conversion}%`} change={perioddata.changes.conversion} color="warning" icon={FaChartLine} />
                </div>
            </div>

            <div className="card command-card mb-4">
                <div className="card-body">
                    <div>
                        <h6>Quick Actions</h6>
                        <small>Jump directly to common administrator tasks.</small>
                    </div>

                    <div className="row g-3">
                        {
                            [
                                {to: "/users", label: "Add User", description: "Create an account", icon: FaUserPlus, color: "primary"},
                                {to: "/products", label: "Add Product", description: "Update inventory", icon: FaPlus, color: "success"},
                                {to: "/reports", label: "Sale Report", description: "Review performance", icon: FaFileAlt, color: "warning"},
                                {to: "/calendar", label: "New Event", description: "Schedule activity", icon: FaCalendarAlt, color: "info"},
                            ].map(action=>{
                                const ActionIcon = action.icon;
                                return (
                                    <div className="col-md-3 col-sm-6" key={action.label}>
                                        <Link to={action.to} className="d-flex align-items-center gap-3 p-3 quick-action">
                                            <span className={`bg-${action.color} bg-opacity-10 text-${action.color} quick-icon`}>
                                                <ActionIcon />
                                            </span>
                                            <span className="flex-grow-1">
                                                <strong className="d-block small">{action.label}</strong>
                                                <small className="text-muted">{action.description}</small>
                                            </span>
                                            <FaArrowRight size={12}/>
                                        </Link>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
            </div>

            <div className="row g-4 mb-4">
                <div className="col-md-8">
                    <div className="card h-100 command-card">
                        <div className="card-header bg-white border-0 p-4 pb-8">
                            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
                                <div>
                                    <h6 className="fw-bold mb-1">Performance Overview</h6>
                                    <small className="text-muted">Revenue and order volume for the selected period.</small>
                                </div>
                                <div className="btn-group btn-group-sm">
                                    <button className={`btn ${chart == "revenue" ? "btn-primary" : "btn-outline-primary"}`} onClick={()=>setChart("revenue")}>Revenue</button>
                                    <button className={`btn ${chart == "orders" ? "btn-primary" : "btn-outline-primary"}`} onClick={()=>setChart("orders")}>Orders</button>
                                </div>
                            </div>
                        </div>

                        <div className="card-body p-4">
                            <div className="chart-container">

                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card h-100 command-card">
                        <div className="card-header bg-white border-0 p-4 pb-0">
                            <h6 className="fw-bold mb-1">Order Status</h6>
                            <small className="text-muted">Distribution of current orders</small>
                        </div>
                        <div className="card-body p-4">
                            <div>

                            </div>
                            <div className="row g-3">
                                <div className="col-6">
                                    <div className="d-flex align-items-center gap-2">
                                        <span className="health-dot"></span>
                                        <small className="text-muted"></small>
                                        <strong className="small"></strong>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row g-4 mb-4">
                <div className="col-md-8">
                    <div className="card h-100 command-card">
                        <div className="card-header bg-white border-0 p-4 pb-8">
                            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
                                <div>
                                    <h6 className="fw-bold mb-1">Recent Orders</h6>
                                    <small className="text-muted">Latest customer transactions</small>
                                </div>
                                <div className="btn-group btn-group-sm">
                                    <Link  to="report" className="btn btn-link btn-sm text-decoration-none">View all <FaArrowRight/> </Link>
                                </div>
                            </div>
                        </div>

                        <div className="card-body p-0">
                            <div className="table-responsive">
                                <table className="table table-hover mb-0">
                                    <thead className="table-light">
                                        <tr>
                                            <th className="ps-4">Order</th>
                                            <th>Customer</th>
                                            <th>Product</th>
                                            <th>Amount</th>
                                            <th>Status</th>
                                            <th>View</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            RECENT_ORDERS.map(order=>(
                                                <tr key={order.id}>
                                                    <td className="ps-4">
                                                        <strong className="small text-primary d-block">{order.id}</strong>
                                                        <small className="text-muted">{order.time}</small>
                                                    </td>
                                                    <td>
                                                        <div className="d-flex align-items-ceter gap-2">
                                                            <span className="customer-avatar">{order.initials}</span>
                                                            <span className="small fw-semibold">{order.customer}</span>
                                                        </div>
                                                    </td>
                                                    <td className="small">{order.product}</td>
                                                    <td className="fw-semibold">{currency.format(order.amount)}</td>
                                                    <td>
                                                        <span className={`badge bg-${STATUS_CLASS[order.status]} bg-opacity-10 text-${STATUS_CLASS[order.status]} px-3 py-2`}>{order.status}</span>
                                                    </td>
                                                    <td className="text-end pe-4"><Link to="/reports" className="btn btn-light btn-sm text-primary"><FaEye /></Link></td>
                                                </tr>
                                            ))
                                        }
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card h-100 command-card">
                        <div className="card-header bg-white border-0 p-4 pb-0">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <h6 className="fw-bold mb-1">Recent Activity</h6>
                                    <small className="text-muted">Later administrator events</small>
                                </div>
                                <FaBell className="text-primary" />
                            </div>
                        </div>

                        <div className="card-body p-4">
                           {
                            ACTIVITIES.map(activity=>{
                                const ActivityIcon = activity.icon;
                                return (
                                    <div className="d-flex gap-3 activity-item" key={activity.id}>
                                        <span className={`bg-${activity.color} bg-opacity-10 text-${activity.color} activity-icon`}><ActivityIcon /></span>
                                        <div className="">
                                            <h6 className="small fw-semibold mb-1">{activity.title}</h6>
                                            <p className="small text-muted mb-1">{activity.detail}</p>
                                            <small className="text-muted"><FaClock/> {activity.time}</small>
                                        </div>
                                    </div>
                                )
                            })
                           }
                        </div>
                    </div>
                </div>
            </div>

            <div className="row g-4 mb-4">
                <div className="col-md-7">
                    <div className="card h-100 command-card">
                        <div className="card-header bg-white border-0 p-4 pb-8">
                            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
                                <div>
                                    <h6 className="fw-bold mb-1">Low Stock Akerts</h6>
                                    <small className="text-muted">Products requiring inventory attention.</small>
                                </div>
                                <span className="badge bg-danger bg-opacity-10 text-danger px-3 py-2">4 alerts</span>
                            </div>
                        </div>

                        <div className="card-body p-0">
                           <div>
                                <span  className="bg-danger bg-opacity-10 text-danger activity-icon"><FaBoxOpen/></span>
                                <div>
                                    <div className="progress">
                                        <div className="progress-bar bg-danger"></div>
                                    </div>
                                </div>
                                <Link to="/products" className="btn btn-light btn-sm text-primary"><FaArrowRight /></Link>
                           </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-5">
                    <div className="card h-100 command-card">
                        <div className="card-header bg-white border-0 p-4 pb-0">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <h6 className="fw-bold mb-1">System Health</h6>
                                    <small className="text-muted">Live service avaibility</small>
                                </div>
                                <FaServer className="text-primary" />
                            </div>
                        </div>

                        <div className="card-body p-4">
                           {
                            [
                                ["API Server", "Operational", "99.99% uptime", FaServer],
                                ["Database", "Operational", "18 ms response", FaDatabase],
                                ["Authentication", "Operational", "All checks passed", FaShieldAlt],
                                ["Backgroud Jobs", "Operational", "0 failed jobs", FaCheckCircle],

                            ].map(([service, status, detail, Icon])=>{
                                return (
                                    <div className="d-flex align-items-center border-bottom py-3 gap-3" key={service}>
                                        <span className="bg-success bg-opacity-10 text-success activity-icon"><Icon /></span>
                                        <div className="flex-grow-1">
                                            <h6 className="small fw-semibold mb-1">{service}</h6>
                                            <small className="text-muted">{detail}</small>
                                        </div>
                                        <span className="small text-success"><span className="bg-success me-1 health-dot"></span>{status}</span>
                                    </div>
                                )
                            })
                           }

                           <div className="alert alert-success small border-0 rounded-4 mt-4 mb-0"><FaCheckCircle className="me-2"/> All system are operating normally.</div>
                        </div>
                    </div>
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