import React, { useEffect,useState,useMemo } from "react";
import {FaBell, FaCalendar, FaCalendarAlt, FaCalendarCheck, FaCalendarDay, FaCheck, FaCheckCircle, FaChevronLeft, FaChevronRight, FaClock, FaEdit, FaListUl,FaMapMarkerAlt,FaPlus, FaRegCheckCircle, FaSearch, FaTrashAlt, FaUsers, FaVideo} from "react-icons/fa"

const eventtypes = {
    Meeting:{
        color: "primary",
        icon: FaUsers,
    },
    Task:{
        color: "success",
        icon: FaCheckCircle,
    },
    Reminder:{
        color: "warning",
        icon: FaBell,
    },
    Personal:{
        color: "danger",
        icon: FaCalendar,
    },
}

const getEventType = (type)=>{
    return eventtypes[type] ?? eventtypes.Meeting;
}

const emptyForm = {
    title: "",
    date: "",
    type: "Meeting",
    startTime: "09:00",
    endTime: "10:00",
    location: "",
    description: ""
};

// Start Date Helper Function
    const dateFormat = (date)=>{
        if(!date) return "";

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2,"0");
        const day = String(date.getDate()).padStart(2,"0");

        return `${year}-${month}-${day}`;
    }

    const dateFormatToOriginal = (dateformat)=>{
        // 2026-09(-1)-27 = 2026-7-20

        // dateformat.split("-").map(num => Number); // [2026,7,20]
        const [year, month, day] = dateformat.split("-").map(num => Number(num)); // [2026,8,20]
        return new Date(year,month - 1,day);
    };

    const timeFormatToOriginal = (time)=>{
        // 14:30
        if(!time) return;

        const [hour,minute] = time.split(":").map(Number); // [14,30]
    
        return new Intl.DateTimeFormat("en-US",{
            hour: "numeric", // 14 to 2 PM
            minute: "2-digit" // 05
        }).format(new Date(2000, 0, 1, hour, minute));
    };  


    const addDays = (date, amount)=>{
        const result = new Date(date);
        result.setDate(result.getDate() + amount);

        return result;
    }
// End Date Helper Function


// Sample Events
const initialEvents = ()=>{
    const today = new Date();
    return [
        {
            id: 1,
            title: "Weekly team meeting",
            date: dateFormat(today),
            type: "Meeting",
            startTime: "09:30",
            endTime: "10:30",
            location: "Meeting Room A",
            description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
        },
        {
            id: 2,
            title: "Submit sales report",
            date: dateFormat(addDays(today,1)),
            type: "Task",
            startTime: "14:00",
            endTime: "15:00",
            location: "Admin Office",
            description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
        },
        {
            id: 3,
            title: "Client Video call",
            date: dateFormat(addDays(today,3)),
            type: "Meeting",
            startTime: "11:00",
            endTime: "12:00",
            location: "Google Meet",
            description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
        },
        {
            id: 4,
            title: "Renew hosting plan",
            date: dateFormat(addDays(today,5)),
            type: "Reminder",
            startTime: "08:30",
            endTime: "09:30",
            location: "Online",
            description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
        },
        {
            id: 5,
            title: "Clean Desk",
            date: dateFormat(addDays(today,6)),
            type: "Task",
            startTime: "15:30",
            endTime: "16:30",
            location: "IT Room",
            description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
        }
    ]
}

// Load Local Storage
const loadInitialEvents = ()=>{
    try{
        const savedEvents = localStorage.getItem('calendar-events');

        if(!savedEvents){
            return initialEvents();
        }

        const parsedEvents = JSON.parse(savedEvents);

        return Array.isArray(parsedEvents) ? parsedEvents : initialEvents();

    }catch(error){
        console.error("Cannot loat calendar events: ",error);
    }
};

const Calendar = ()=>{
    const getToday = dateFormat(new Date());

    const [events,setEvents] = useState(loadInitialEvents);
    const [selectedDate, setSelectedDate] = useState(getToday); // 2026-08-20
    const [currentDate, setCurrentDate] = useState(new Date()); // Sun Sep 27 2026 18:06:48 GMT+0630 (Myanmar Time)

    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [formData,setFormData] = useState({
        ...emptyForm,
        date: getToday
    });
    const [formError, setFormError] = useState("");

    const [search,setSearch] = useState("");
    const [typeFilter, setTypeFilter] = useState("All");

    // Save Local Storage
    useEffect(()=>{
        try{
            localStorage.setItem("calendar-events",JSON.stringify(events));
        }catch(error){
            console.error("Cannot save calendar events: ",error);
        }
    },[events])


    // Start modal keyboard control
    useEffect(()=>{
        const escapseHandler = (event)=>{
            if(event.key == "Escape"){
                setEditingId(null);
                setFormError("");
                setShowModal(false);
            }
        }
        document.addEventListener("keydown",escapseHandler);
    },[])

    // Calendar Days useMemo = Expensive Calculation, Filtering, fetch Day Date Year, Data Formatting
    const calendarDays = useMemo(()=>{
        const year = currentDate.getFullYear(); // 2026
        const month = currentDate.getMonth(); // 7 index

        const firstDayOfMonth = new Date(year,month,1); // Tue Sep 01 2026 00:00:00 GMT+0630 (Myanmar Time)

        const gridStartDate = addDays(firstDayOfMonth, -firstDayOfMonth.getDay()); // Sun Aug 30 2026 00:00:00 GMT+0630 (Myanmar Time)
        console.log(gridStartDate);

        return Array.from({length:42},(_,index)=>addDays(gridStartDate,index)); // 0 to 41 // 26+0 = 26 // 26+1 = 27

        return;
    },[currentDate]);

    // Filter Events
    const filterEvents = useMemo(()=>{
        const keyword = search.trim().toLowerCase();

        return events.filter((event)=>{
            const title = String(event.title || "").toLowerCase();
            const location = String(event.location || "").toLowerCase();
            const description = String(event.description || "").toLowerCase();

            const matchesType = typeFilter === "All" || typeFilter === event.type;

            const matchesSearch = !keyword || title.includes(keyword) || location.includes(keyword) || description.includes(keyword);

            return matchesSearch && matchesType;
        });
    },[events, search, typeFilter]);

    const selectedEvents = useMemo(()=>{
        return filterEvents.filter(filterEvent => filterEvent.date === selectedDate).sort((a,b)=>String(a.startTime).localeCompare(String(b.startTime)));
    },[filterEvents,selectedDate]);

    const upcomingEvents = useMemo(()=>{
        return filterEvents.filter(filterEvent => filterEvent.date >= getToday).sort((a,b)=>{
            const firstDate = `${a.date} ${a.startTime}`;
            const secondDate = `${b.date} ${b.startTime}`;

            return firstDate.localeCompare(secondDate);
        }).slice(0,5);
    },[filterEvents,getToday]);

    const monthEventCount = useMemo(()=>{
        return events.filter(event=>{
            if(!event.date) return false;

            const eventDate = dateFormatToOriginal(event.date);

            return (eventDate.getMonth() === currentDate.getMonth() && eventDate.getFullYear() === currentDate.getFullYear());
        }).length;
    },[events,currentDate]);

    const todayEventCount = events.filter(event => event.date === getToday).length;
    const reminderCount = events.filter(event => event.type === "Reminder").length;

    // End modal keyboard control

    const opencreateModal = (dateKey = selectedDate)=>{
        setEditingId(null);

        setFormData({
            ...emptyForm,
            date: dateKey  
        });
        
        setFormError("");
    
        setShowModal(true);
    };

    const openeditModal = (event)=>{
        setEditingId(event.id);

        setFormData({
            ...emptyForm,
            ...event
        });
        
        setFormError("");
    
        setShowModal(true); 
    };



    const onHide = ()=>{
        setEditingId(null);
        setFormError("");
        setShowModal(false);
    };

    const changeHandler = (event)=>{
        const {name,value} = event.target;

        setFormData(currentDate => ({
            ...currentDate,
            [name]: value
        }));

    };

    const submitHandler = (e)=>{
        e.preventDefault();

        if(!formData.title.trim()){
            setFormError("Event title is required.");
            return;
        }

        if(!formData.date){
            setFormError("Event date is required.");
            return;
        }

        if(!formData.startTime || !formData.endTime){
            setFormError("Start time and end time required.");
            return;
        }

        if(formData.endTime <= formData.startTime){
            setFormError("End time must be later than start time.");
            return;
        }

        const formEventData = {
            ...formData,
            title: formData.title.trim(),
            location: formData.location.trim(),
            description: formData.description.trim(),
        };

        if(editingId !== null){
            // edit
            setEvents(currentEvents => currentEvents.map(currentEvent => currentEvent.id === editingId ? {...currentEvent,...formEventData} : currentEvent))
        }else{
            // create
            const newEvent = {
                id: Date.now(),
                ...formEventData
            };

            setEvents(currentEvents=>[
                ...currentEvents,
                newEvent
            ])
        }

        setCurrentDate(dateFormatToOriginal(formData.date));
        setSelectedDate(formData.date);
        onHide();
    };

    const deleteHandler = (id)=>{
        const confirmed = window.confirm("Are you sure you want to delete this event?");
        
        if(!confirmed) return;

        setEvents(currentEvents => currentEvents.filter(event => event.id !== id));
    };

    const goToToday = ()=>{
        setCurrentDate(new Date());
        setSelectedDate(getToday);
    };

    const selectDay = (date)=>{
        const dateKey = dateFormat(date);
        setSelectedDate(dateKey);

        if(date.getMonth() !== currentDate.getMonth()){
            setCurrentDate(new Date(date.getFullYear(),date.getMonth(),1))
        }
    }
    
    const changeMonth = (amount)=>{
        setCurrentDate(current=>{
            return new Date(current.getFullYear(),current.getMonth() + amount,1);
        });
    };
    return (
        <div>
            {
                <style>{`    
                    .calendar-grid{
                        min-width: 750px;
                        display: grid;
                        grid-template-columns: repeat(7,minmax(100px,1fr));
                    }
                    .calendar-day{
                        min-height: 115px;
                        text-align:left;
                        overflow-hidden;
                    }
                    .day-number{
                        width: 28px;
                        height: 28px;
                    }

                    .calendar-event{
                        font-size: 9px;
                    }
                `}</style>
            }

            {/* Page Header */}
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <h6>Calendar Management</h6>
                    <p className="text-muted mb-0">Plan meetings, tasks, reminders and personal events.</p>
                </div>

                <button className="btn btn-primary btn-sm" onClick={()=>opencreateModal()}><FaPlus className="me-2" />Add Event</button>
            </div>

            {/* Statistic Cards */}
            <div className="row g-4 mb-3">
                <div className="col-md-3 col-sm-6">
                    <div className="card h-100 border-0 shadow-sm">
                        <div className="card-body d-flex align-items-center gap-3">
                            <span className="d-flex bg-primary bg-opacity-10 text-primary rounded-3 p-3 "><FaCalendarAlt/></span>
                            <div>
                                <small className="text-muted mb-1">This Month</small>
                                <h4 className="fw-bold mb-0">{monthEventCount}</h4>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 col-sm-6">
                    <div className="card h-100 border-0 shadow-sm">
                        <div className="card-body d-flex align-items-center gap-3">
                            <span className="d-flex bg-success bg-opacity-10 text-success rounded-3 p-3 "><FaCalendarCheck/></span>
                            <div>
                                <small className="text-muted mb-1">Today</small>
                                <h4 className="fw-bold mb-0">{todayEventCount}</h4>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 col-sm-6">
                    <div className="card h-100 border-0 shadow-sm">
                        <div className="card-body d-flex align-items-center gap-3">
                            <span className="d-flex bg-warning bg-opacity-10 text-warning rounded-3 p-3 "><FaBell/></span>
                            <div>
                                <small className="text-muted mb-1">Reminders</small>
                                <h4 className="fw-bold mb-0">{reminderCount}</h4>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 col-sm-6">
                    <div className="card h-100 border-0 shadow-sm">
                        <div className="card-body d-flex align-items-center gap-3">
                            <span className="d-flex bg-info bg-opacity-10 text-info rounded-3 p-3 "><FaListUl/></span>
                            <div>
                                <small className="text-muted mb-1">All Events</small>
                                <h4 className="fw-bold mb-0">{events.length}</h4>
                            </div>
                        </div>
                    </div>
                </div>
         
            </div>

            {/* Search And Filter */}
            <div className="card border-0 shadow-sm mb-4">
                <div className="card-body">
                    <div className="row g-3">
                        <div className="col-md-7">
                            <div className="input-group">
                                <span className="input-group-text bg-white"><FaSearch className="text-muted" /></span>
                                <input type="search" className="form-control" placeholder="Search title, location or description..." value={search} onChange={event=>setSearch(event.target.value)}/>
                            </div>
                        </div>

                        <div className="col-md-5">
                            <select className="form-select" value={typeFilter} onChange={event=>setTypeFilter(event.target.value)}>
                                <option value="All">All Event Types</option>
                                {
                                    Object.keys(eventtypes).map(type=>(
                                        <option key={type} value={type}>{type}</option>
                                    ))
                                }
                            </select>
                        </div>

                        <div className="col-md-5">

                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="row g-4">

                {/* Calendar */}
                <div className="col-md-9">
                    <div className="card border-0 shadow-sm ">
                        <div className="card-header bg-white p-3">
                            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
                                <div className="d-flex align-items-center gap-2">
                                    <button type="button" className="btn btn-light btn-sm" onClick={()=>changeMonth(-1)}><FaChevronLeft/></button>
                                    <button type="button" className="btn btn-light btn-sm" onClick={()=>changeMonth(1)}><FaChevronRight/></button>

                                    <h5 className="fw-bold mb-0 ms-2">
                                        {
                                            currentDate.toLocaleDateString('en-US',{
                                                month: "long",
                                                year: "numeric"
                                            })
                                        }
                                    </h5>   
                                </div>
                                <button type="button" className="btn btn-outline-primary btn-sm" onClick={goToToday}>Today</button>
                            </div>
                        </div>

                        <div className="calendar-grid">
                            {
                                ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(day=>(
                                    <div className="bg-light border text-center text-muted small fw-bold py-3" key={day}>{day}</div>
                                ))
                            }

                            {
                                calendarDays.map(date=>{
                                    const dateKey = dateFormat(date);

                                    const dayEvents = filterEvents.filter(filterEvent => filterEvent.date === dateKey).sort((a,b)=> String(a.startTime).localeCompare(String(b.startTime)));

                                    const isToday = getToday === dateKey;
                                    const isSelected = selectedDate === dateKey;

                                    let dayClasss = "calendar-day border p-2";
                                    const isOutsideMonth = date.getMonth() !== currentDate.getMonth();

                                    if(isOutsideMonth){
                                        dayClasss += " bg-light text-muted";
                                    }else{
                                        dayClasss += " bg-white";
                                    }
                                    
                                    if(isSelected) dayClasss += " border-primary bg-primary-subtle";

                                    return (
                                        <button type="button" className={dayClasss} key={dateKey} onClick={()=>selectDay(date)} onDoubleClick={()=>opencreateModal(dateKey)}>
                                            <span className={`d-inline-flex justify-content-center align-items-center rounded-circle small fw-semibold day-number ${isToday ? 'bg-primary text-white' : ''}`}>{date.getDate()}</span>
                                            {
                                                dayEvents.slice(0,3).map(dayEvent => {
                                                    const eventType = getEventType(dayEvent.type);

                                                    return (
                                                        <span className={`d-block text-truncate px-2 py-1 mt-1 bg-${eventType.color} bg-opacity-10 text-${eventType.color} calendar-event`} key={dayEvent.id} title={`${dayEvent.title} - ${timeFormatToOriginal(dayEvent.startTime)}`}>
                                                            {timeFormatToOriginal(dayEvent.startTime)} {" . "} {dayEvent.title}
                                                        </span>
                                                    )
                                                })
                                            }

                                            {
                                                dayEvents.length > 3 && (<small className="d-block text-muted mt-1"> + {dayEvents.length - 3} more</small>)
                                            }
                                        </button>
                                    )
                                })
                            }
                        </div>
                    </div>
                </div>

                {/* Right Sidebar */}
                <div className="col-md-3">

                    {/* Selected Date */}
                    <div className="card border-0 shadow-sm mb-4">
                        <div className="card-header bg-white">
                            <h6 className="fw-bold mb-1">Selected Date</h6>
                            <small className="text-muted">
                                {
                                    dateFormatToOriginal(selectedDate).toLocaleDateString("en-us",{
                                        weekday: "long",
                                        month: "short",
                                        day: "numeric"
                                    })
                                }
                            </small>
                        </div>

                        <div className="card-body">

                            {
                                selectedEvents.length === 0 ? (
                                <div className="text-center">
                                    <FaCalendarDay size={30} className="text-secondary opacity-50 mb-3" />
                                    <p className="text-muted small mb-2">No events for this day.</p>
                                    <button type="button" className="btn btn-outline-primary btn-sm" onClick={()=>opencreateModal(selectedDate)}><FaPlus className="me-1"/> Add Event</button>
                                </div>                                      
                                ) : (
                                    selectedEvents.map(event=>{
                                        const eventType = getEventType(event.type);
                                        const TypeIcon = eventType.icon;
                                        
                                        const isVideoMeeting = String(event.location || "").toLocaleLowerCase().includes('meet');

                                        return (
                                        <div className="border-bottom pb-3 mb-3" key={event.id}>
                                            <div className="d-flex gap-3">
                                                <span className={`d-inline-flex justify-content-center align-items-center align-self-start bg-${eventType.color} bg-opacity-10 text-${eventType.color} rounded-3 p-3 `}><TypeIcon /></span>
                                                <div>
                                                    <h4 className="fw-bold small mb-1">{event.title}</h4>
                                                    <p className="text-muted smal mb-1">
                                                        <FaClock className="me-1"/>
                                                        {timeFormatToOriginal(event.startTime)} - {timeFormatToOriginal(event.endTime)}
                                                    </p>

                                                    <p className="text-muted smal mb-1">
                                                        {isVideoMeeting ? (<FaVideo className="me-1" />) : (<FaMapMarkerAlt className="me-1"/>)}
                                                        {event.location}
                                                    </p>

                                                    <div className="d-flex gap-2">
                                                        {/* Accessible Rich Internet Application */}
                                                        <button type="button" className="btn btn-light btn-sm text-primary" aria-label="Edit Have to go" title="Edit event" onClick={()=>openeditModal(event)}>
                                                            <FaEdit />
                                                        </button>

                                                        <button type="button" className="btn btn-light btn-sm text-danger" title="Delete event" onClick={()=>deleteHandler(event.id)}>
                                                            <FaTrashAlt />
                                                        </button>
                                                    </div>

                                                </div>
                                            </div>
                                        </div>
                                        )
                                    })
                                )
                            }
                            

                          
                        </div>
                    </div>

                    {/* Upcoming Events */}
                    <div className="card border-0 shadow-sm mb-4">
                        <div className="card-header bg-white">
                            <h6 className="fw-bold mb-1">Upcoming Events</h6>
                        </div>

                        <div className="card-body">
                            {
                                upcomingEvents.length === 0 ? (
                                        <p className="text-muted small text-center py-3 mb-0">No upcoming events.</p>
                                ) : (
                                    upcomingEvents.map(event =>(
                                        <button type="button" className="btn border-0 rounded-0 w-100 px-0 py-3 text-start" key={event.id} onClick={()=>{
                                            setSelectedDate(event.date);
                                            setCurrentDate(dateFormatToOriginal(event.date))
                                        }}>
                                            <div className="d-flex align-items-center gap-3">
                                                <div className="text-center">
                                                    <strong className="d-block text-primary">{dateFormatToOriginal(event.date).getDate()}</strong>
                                                    <strong className="text-uppercase text-muted">{dateFormatToOriginal(event.date).toLocaleDateString("en-Us",{month: "short"})}</strong>
                                                </div>
                                                <div>
                                                    <p className="small fw-semibold mb-1">{event.title}</p>
                                                    <small className="text-muted">{timeFormatToOriginal(event.startTime)}</small>
                                                </div>
                                            </div>
                                        </button>
                                    ))
                                )
                            }
                        </div>
                    </div>
                </div>
            </div>

            {/* Start Create / Edit Modal */}
            {
                showModal && (
                    <div className="modal d-block bg-dark bg-opacity-50" onMouseDown={(event)=>{
                        if(event.target === event.currentTarget){
                            onHide();
                        }
                    }}>
                        <div className="modal-dialog modal-lg modal-dialog-center modal-dialog-scrollable">
                            <form className="modal-content" onSubmit={event=>submitHandler(event)}>
                                <div className="modal-header">
                                    <h6 className="modal-title">{editingId !== null ? "Edit Event": "Create New Event"}</h6>
                                    <button type="button" className="btn-close" onClick={onHide}></button>
                                </div>
                                <div className="modal-body">
                                    {/* show error */}
                                    {
                                        formError && (
                                            <div className="alert alert-danger py-2">{formError}</div>
                                        )
                                    }

                                        <div className="row g-3">

                                            <div className="col-md-12">
                                                <label htmlFor="title" className="form-label fw-semibold">Event Title <span className="text-danger">*</span></label>
                                                <input type="text" name="title" id="title" className="form-control" value={formData.title} onChange={changeHandler} placeholder="Enter event title" autoFocus />
                                            </div>

                                            <div className="col-md-6">
                                                <label htmlFor="title" className="form-label fw-semibold">Date <span className="text-danger">*</span></label>
                                                <input type="date" name="date" id="date" className="form-control" value={formData.date} onChange={changeHandler}/>
                                            </div>

                                            <div className="col-md-6 mb-3">
                                                <label htmlFor="type" className="form-label fw-semibold">Event Type</label>
                                                <select name="type" id="type"  className="form-select" value={formData.type} onChange={changeHandler}>
                                                    {
                                                        Object.keys(eventtypes).map(type=>(
                                                            <option key={type} value={type}>{type}</option>
                                                        ))
                                                    }
                                                </select>
                                            </div>

                                            <div className="col-md-6">
                                                <label htmlFor="startTime" className="form-label fw-semibold">Start Time <span className="text-danger">*</span></label>
                                                <input type="time" name="startTime" id="startTime" className="form-control" value={formData.startTime} onChange={changeHandler}/>
                                            </div>
                                                
                                            <div className="col-md-6">
                                                <label htmlFor="endTime" className="form-label fw-semibold">End Time <span className="text-danger">*</span></label>
                                                <input type="time" name="endTime" id="endTime" className="form-control" value={formData.endTime} onChange={changeHandler}/>
                                            </div>
                                                
                                            <div className="col-md-12">
                                                <label htmlFor="location" className="form-label fw-semibold">Location / Meeting Link</label>
                                                <input type="text" name="location" id="location" className="form-control" value={formData.location} onChange={changeHandler} placeholder="Meeting Room A or Google Meet"  />
                                            </div>
                                            
                                            <div className="col-md-12">
                                                <label htmlFor="description" className="form-label fw-semibold">Description</label>
                                                <textarea name="description" id="description" className="form-control" rows="3" value={formData.description} onChange={changeHandler} placeholder="Write a short note...." ></textarea>
                                            </div>

                                            

                                        </div>
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-light" onClick={onHide}>Cancel</button>
                                    <button type="submit" className="btn btn-primary">{editingId !== null ? 'Update Event' : 'Save Event'}</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )
            }
            {/* End Create / Edit Modal */}
        </div>
    )
};


export default Calendar;