import React, { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "car_rental_react_with_images_v1";
const SESSION_KEY = "car_rental_current_user_v1";

const today = () => new Date().toISOString().slice(0, 10);

const addDays = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
};

const uid = (prefix) => `${prefix}-${Date.now()}-${Math.floor(Math.random() * 9999)}`;

const fallbackVehicleImage = (vehicle) => {
  const label = `${vehicle.make || ""} ${vehicle.model || ""}`.trim() || "Vehicle";
  const type = vehicle.type || "Car";

  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="900" height="560" viewBox="0 0 900 560">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#111827"/>
        <stop offset="55%" stop-color="#1e3a8a"/>
        <stop offset="100%" stop-color="#7c3aed"/>
      </linearGradient>
      <linearGradient id="car" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="100%" stop-color="#c7d2fe"/>
      </linearGradient>
    </defs>
    <rect width="900" height="560" fill="url(#bg)"/>
    <circle cx="730" cy="105" r="95" fill="rgba(255,255,255,0.12)"/>
    <circle cx="160" cy="430" r="120" fill="rgba(255,255,255,0.09)"/>
    <path d="M230 330 L285 235 C303 204 333 188 370 188 H545 C585 188 620 210 640 246 L690 330 Z" fill="url(#car)" opacity="0.95"/>
    <rect x="185" y="310" width="540" height="105" rx="34" fill="#f8fafc"/>
    <rect x="320" y="215" width="110" height="76" rx="16" fill="#93c5fd"/>
    <rect x="455" y="215" width="130" height="76" rx="16" fill="#93c5fd"/>
    <circle cx="285" cy="420" r="48" fill="#020617"/>
    <circle cx="620" cy="420" r="48" fill="#020617"/>
    <circle cx="285" cy="420" r="20" fill="#e5e7eb"/>
    <circle cx="620" cy="420" r="20" fill="#e5e7eb"/>
    <rect x="205" y="342" width="70" height="18" rx="9" fill="#f59e0b"/>
    <rect x="650" y="342" width="55" height="18" rx="9" fill="#ef4444"/>
    <text x="450" y="92" text-anchor="middle" font-family="Arial" font-size="38" fill="#ffffff" font-weight="700">${type}</text>
    <text x="450" y="132" text-anchor="middle" font-family="Arial" font-size="28" fill="#dbeafe">${label}</text>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

const defaultState = {
  users: [
    {
      id: "U-1",
      name: "Receptionist Demo",
      email: "receptionist@carrental.test",
      password: "password",
      role: "Receptionist",
      status: "Active",
    },
    {
      id: "U-2",
      name: "Worker Demo",
      email: "worker@carrental.test",
      password: "password",
      role: "Worker",
      status: "Active",
    },
    {
      id: "U-3",
      name: "Member Demo",
      email: "member@carrental.test",
      password: "password",
      role: "Member",
      status: "Active",
    },
  ],
  locations: [
    {
      id: "L-1",
      name: "Airport Branch",
      address: "Near airport terminal",
    },
    {
      id: "L-2",
      name: "City Branch",
      address: "Busy city center",
    },
  ],
  vehicles: [
    {
      id: "V-1",
      barcode: "CAR-001",
      licensePlate: "ABC-1234",
      type: "Car",
      make: "Toyota",
      model: "Vios",
      capacity: 5,
      mileage: 12000,
      stall: "A1",
      locationId: "L-1",
      status: "Available",
      pricePerDay: 1800,
      image: "",
      description: "Comfortable sedan for city trips and short rentals.",
    },
    {
      id: "V-2",
      barcode: "SUV-001",
      licensePlate: "SUV-7788",
      type: "SUV",
      make: "Mitsubishi",
      model: "Montero",
      capacity: 7,
      mileage: 22000,
      stall: "B3",
      locationId: "L-1",
      status: "Available",
      pricePerDay: 3200,
      image: "",
      description: "Spacious SUV for family trips and long travel.",
    },
    {
      id: "V-3",
      barcode: "TRUCK-001",
      licensePlate: "TRK-9090",
      type: "Truck",
      make: "Ford",
      model: "Ranger",
      capacity: 5,
      mileage: 18000,
      stall: "C2",
      locationId: "L-2",
      status: "Available",
      pricePerDay: 3500,
      image: "",
      description: "Strong pickup truck for heavy items and outdoor use.",
    },
    {
      id: "V-4",
      barcode: "VAN-001",
      licensePlate: "VAN-4422",
      type: "Van",
      make: "Toyota",
      model: "Hiace",
      capacity: 12,
      mileage: 28000,
      stall: "D5",
      locationId: "L-2",
      status: "Available",
      pricePerDay: 4200,
      image: "",
      description: "Large van for group travel and airport pickup.",
    },
    {
      id: "V-5",
      barcode: "MOTO-001",
      licensePlate: "MTR-2311",
      type: "Motorcycle",
      make: "Yamaha",
      model: "NMAX",
      capacity: 2,
      mileage: 9000,
      stall: "M1",
      locationId: "L-2",
      status: "Available",
      pricePerDay: 900,
      image: "",
      description: "Easy and affordable motorcycle for quick city travel.",
    },
    {
      id: "V-6",
      barcode: "CAR-002",
      licensePlate: "CVC-2025",
      type: "Car",
      make: "Honda",
      model: "Civic",
      capacity: 5,
      mileage: 15000,
      stall: "A4",
      locationId: "L-1",
      status: "Available",
      pricePerDay: 2400,
      image: "",
      description: "Modern sedan with a premium look and smooth driving.",
    },
  ],
  equipment: [
    {
      id: "E-1",
      name: "GPS Navigation",
      pricePerDay: 150,
    },
    {
      id: "E-2",
      name: "Child Seat",
      pricePerDay: 120,
    },
    {
      id: "E-3",
      name: "Ski Rack",
      pricePerDay: 180,
    },
  ],
  services: [
    {
      id: "S-1",
      name: "Roadside Assistance",
      pricePerDay: 200,
    },
    {
      id: "S-2",
      name: "Additional Driver",
      pricePerDay: 250,
    },
    {
      id: "S-3",
      name: "Wi-Fi",
      pricePerDay: 160,
    },
  ],
  insurances: [
    {
      id: "I-1",
      name: "Basic Insurance",
      pricePerDay: 250,
    },
    {
      id: "I-2",
      name: "Premium Insurance",
      pricePerDay: 450,
    },
  ],
  reservations: [
    {
      id: "R-1",
      memberId: "U-3",
      vehicleId: "V-2",
      pickupDate: addDays(1),
      returnDate: addDays(3),
      status: "Reserved",
      insuranceId: "I-1",
      equipmentIds: ["E-2"],
      serviceIds: ["S-1"],
      additionalDriver: "",
      total: 11160,
      lateFee: 0,
      paymentStatus: "Paid",
      createdAt: new Date().toLocaleString(),
      checkedOutAt: "",
      returnedAt: "",
    },
  ],
  logs: [
    {
      id: "LOG-1",
      vehicleId: "V-1",
      event: "Cleaning",
      note: "Vehicle cleaned and ready for rental.",
      createdBy: "Worker Demo",
      createdAt: new Date().toLocaleString(),
    },
  ],
  notifications: [
    {
      id: "N-1",
      userId: "U-3",
      title: "Reservation Confirmed",
      message: "Your SUV reservation is confirmed.",
      type: "success",
      read: false,
      key: "seed",
      createdAt: new Date().toLocaleString(),
    },
  ],
};

function loadInitialState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {
    return defaultState;
  }
  return defaultState;
}

function getDays(startDate, endDate) {
  if (!startDate || !endDate) return 1;
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  return Math.max(1, diff);
}

function formatMoney(value) {
  return `₱${Number(value || 0).toLocaleString()}`;
}

function VehicleImage({ vehicle, className = "vehicle-img" }) {
  const [src, setSrc] = useState(vehicle.image || fallbackVehicleImage(vehicle));

  useEffect(() => {
    setSrc(vehicle.image || fallbackVehicleImage(vehicle));
  }, [vehicle.image, vehicle.make, vehicle.model, vehicle.type]);

  return (
    <img
      className={className}
      src={src}
      alt={`${vehicle.make} ${vehicle.model}`}
      onError={() => setSrc(fallbackVehicleImage(vehicle))}
    />
  );
}

export default function App() {
  const [data, setData] = useState(loadInitialState);
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY));
    } catch {
      return null;
    }
  });

  const [view, setView] = useState("dashboard");
  const [authMode, setAuthMode] = useState("login");
  const [auth, setAuth] = useState({
    name: "",
    email: "member@carrental.test",
    password: "password",
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  }, [currentUser]);

  const updateData = (updater) => {
    setData((prev) => (typeof updater === "function" ? updater(prev) : updater));
  };

  const addNotification = (userId, title, messageText, type = "info", key = "") => {
    updateData((prev) => {
      if (key && prev.notifications.some((item) => item.key === key)) return prev;

      return {
        ...prev,
        notifications: [
          {
            id: uid("N"),
            userId,
            title,
            message: messageText,
            type,
            key,
            read: false,
            createdAt: new Date().toLocaleString(),
          },
          ...prev.notifications,
        ],
      };
    });
  };

  const getLocationName = (id) => {
    return data.locations.find((location) => location.id === id)?.name || "Unknown";
  };

  const getUserName = (id) => {
    return data.users.find((user) => user.id === id)?.name || "Unknown";
  };

  const getVehicle = (id) => {
    return data.vehicles.find((vehicle) => vehicle.id === id);
  };

  const isVehicleAvailable = (vehicleId, pickupDate, returnDate) => {
    const vehicle = getVehicle(vehicleId);
    if (!vehicle || vehicle.status === "Maintenance") return false;

    if (!pickupDate || !returnDate) {
      return vehicle.status === "Available";
    }

    const start = new Date(pickupDate);
    const end = new Date(returnDate);

    return !data.reservations.some((reservation) => {
      if (reservation.vehicleId !== vehicleId) return false;
      if (!["Reserved", "CheckedOut"].includes(reservation.status)) return false;

      const reservedStart = new Date(reservation.pickupDate);
      const reservedEnd = new Date(reservation.returnDate);

      return start <= reservedEnd && end >= reservedStart;
    });
  };

  const calculateTotal = (vehicleId, pickupDate, returnDate, insuranceId, equipmentIds, serviceIds) => {
    const vehicle = getVehicle(vehicleId);
    if (!vehicle) return 0;

    const days = getDays(pickupDate, returnDate);
    const vehicleTotal = vehicle.pricePerDay * days;

    const insuranceTotal = data.insurances
      .filter((item) => item.id === insuranceId)
      .reduce((sum, item) => sum + item.pricePerDay * days, 0);

    const equipmentTotal = data.equipment
      .filter((item) => equipmentIds.includes(item.id))
      .reduce((sum, item) => sum + item.pricePerDay * days, 0);

    const serviceTotal = data.services
      .filter((item) => serviceIds.includes(item.id))
      .reduce((sum, item) => sum + item.pricePerDay * days, 0);

    return vehicleTotal + insuranceTotal + equipmentTotal + serviceTotal;
  };

  const handleLogin = (event) => {
    event.preventDefault();

    const user = data.users.find(
      (item) =>
        item.email.toLowerCase() === auth.email.toLowerCase() &&
        item.password === auth.password &&
        item.status === "Active"
    );

    if (!user) {
      setMessage("Invalid email or password.");
      return;
    }

    setCurrentUser(user);
    setView("dashboard");
    setMessage("");
  };

  const handleRegister = (event) => {
    event.preventDefault();

    if (!auth.name || !auth.email || !auth.password) {
      setMessage("Please complete all fields.");
      return;
    }

    const exists = data.users.some((user) => user.email.toLowerCase() === auth.email.toLowerCase());

    if (exists) {
      setMessage("Email already exists.");
      return;
    }

    const newUser = {
      id: uid("U"),
      name: auth.name,
      email: auth.email,
      password: auth.password,
      role: "Member",
      status: "Active",
    };

    updateData((prev) => ({
      ...prev,
      users: [...prev.users, newUser],
    }));

    setCurrentUser(newUser);
    setView("dashboard");
    setMessage("");
  };

  const logout = () => {
    setCurrentUser(null);
    setView("dashboard");
  };

  const unreadCount = useMemo(() => {
    if (!currentUser) return 0;
    return data.notifications.filter((item) => item.userId === currentUser.id && !item.read).length;
  }, [data.notifications, currentUser]);

  const menuItems = useMemo(() => {
    if (!currentUser) return [];

    if (currentUser.role === "Member") {
      return [
        ["dashboard", "Dashboard"],
        ["catalog", "Vehicle Catalog"],
        ["myReservations", "My Reservations"],
        ["notifications", `Notifications ${unreadCount ? `(${unreadCount})` : ""}`],
      ];
    }

    if (currentUser.role === "Receptionist") {
      return [
        ["dashboard", "Dashboard"],
        ["catalog", "Vehicle Catalog"],
        ["reservations", "Reservations"],
        ["vehicles", "Vehicles"],
        ["accounts", "Accounts"],
        ["logs", "Vehicle Logs"],
        ["notifications", `Notifications ${unreadCount ? `(${unreadCount})` : ""}`],
      ];
    }

    return [
      ["dashboard", "Dashboard"],
      ["returnVehicle", "Return Vehicle"],
      ["vehicles", "Vehicles"],
      ["logs", "Vehicle Logs"],
      ["notifications", `Notifications ${unreadCount ? `(${unreadCount})` : ""}`],
    ];
  }, [currentUser, unreadCount]);

  if (!currentUser) {
    return (
      <>
        <style>{styles}</style>
        <div className="auth-page">
          <div className="auth-card">
            <div className="brand-icon">🚗</div>
            <h1>Car Rental System</h1>
            <p className="muted">Modern React demo with vehicle images, reservations, logs, and roles.</p>

            <div className="auth-tabs">
              <button className={authMode === "login" ? "active" : ""} onClick={() => setAuthMode("login")}>
                Login
              </button>
              <button className={authMode === "register" ? "active" : ""} onClick={() => setAuthMode("register")}>
                Register
              </button>
            </div>

            <form onSubmit={authMode === "login" ? handleLogin : handleRegister} className="form">
              {authMode === "register" && (
                <label>
                  Full Name
                  <input
                    value={auth.name}
                    onChange={(event) => setAuth({ ...auth, name: event.target.value })}
                    placeholder="Enter your name"
                  />
                </label>
              )}

              <label>
                Email
                <input
                  value={auth.email}
                  onChange={(event) => setAuth({ ...auth, email: event.target.value })}
                  placeholder="Enter email"
                />
              </label>

              <label>
                Password
                <input
                  type="password"
                  value={auth.password}
                  onChange={(event) => setAuth({ ...auth, password: event.target.value })}
                  placeholder="Enter password"
                />
              </label>

              {message && <div className="error-box">{message}</div>}

              <button className="primary-btn" type="submit">
                {authMode === "login" ? "Login" : "Create Account"}
              </button>
            </form>

            <div className="demo-box">
              <b>Demo accounts</b>
              <span>member@carrental.test</span>
              <span>receptionist@carrental.test</span>
              <span>worker@carrental.test</span>
              <span>Password: password</span>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{styles}</style>

      <div className="app-shell">
        <aside className="sidebar">
          <div className="logo-box">
            <div className="logo">🚘</div>
            <div>
              <h2>DriveRent</h2>
              <p>Car Rental System</p>
            </div>
          </div>

          <div className="user-box">
            <div className="avatar">{currentUser.name.charAt(0).toUpperCase()}</div>
            <div>
              <strong>{currentUser.name}</strong>
              <span>{currentUser.role}</span>
            </div>
          </div>

          <nav>
            {menuItems.map(([key, label]) => (
              <button key={key} className={view === key ? "nav-btn active" : "nav-btn"} onClick={() => setView(key)}>
                {label}
              </button>
            ))}
          </nav>

          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </aside>

        <main className="main">
          <header className="topbar">
            <div>
              <h1>{getPageTitle(view)}</h1>
              <p>Manage vehicles, reservations, returns, equipment, and logs.</p>
            </div>

            <div className="top-actions">
              <button className="ghost-btn" onClick={() => setView("catalog")}>
                Search Vehicles
              </button>
              <button className="notif-btn" onClick={() => setView("notifications")}>
                🔔 {unreadCount}
              </button>
            </div>
          </header>

          {view === "dashboard" && (
            <Dashboard
              data={data}
              currentUser={currentUser}
              setView={setView}
              addNotification={addNotification}
              getVehicle={getVehicle}
            />
          )}

          {view === "catalog" && (
            <Catalog
              data={data}
              currentUser={currentUser}
              getLocationName={getLocationName}
              isVehicleAvailable={isVehicleAvailable}
              calculateTotal={calculateTotal}
              updateData={updateData}
              addNotification={addNotification}
              setView={setView}
            />
          )}

          {view === "myReservations" && (
            <Reservations
              data={data}
              currentUser={currentUser}
              getVehicle={getVehicle}
              getUserName={getUserName}
              updateData={updateData}
              addNotification={addNotification}
              onlyMine
            />
          )}

          {view === "reservations" && (
            <Reservations
              data={data}
              currentUser={currentUser}
              getVehicle={getVehicle}
              getUserName={getUserName}
              updateData={updateData}
              addNotification={addNotification}
            />
          )}

          {view === "vehicles" && (
            <VehicleManagement
              data={data}
              currentUser={currentUser}
              getLocationName={getLocationName}
              updateData={updateData}
            />
          )}

          {view === "returnVehicle" && (
            <ReturnVehicle
              data={data}
              currentUser={currentUser}
              getVehicle={getVehicle}
              getUserName={getUserName}
              updateData={updateData}
              addNotification={addNotification}
            />
          )}

          {view === "logs" && (
            <VehicleLogs data={data} getVehicle={getVehicle} currentUser={currentUser} updateData={updateData} />
          )}

          {view === "accounts" && <Accounts data={data} updateData={updateData} />}

          {view === "notifications" && (
            <Notifications data={data} currentUser={currentUser} updateData={updateData} />
          )}
        </main>
      </div>
    </>
  );
}

function getPageTitle(view) {
  const titles = {
    dashboard: "Dashboard",
    catalog: "Vehicle Catalog",
    myReservations: "My Reservations",
    reservations: "Reservations",
    vehicles: "Vehicle Management",
    returnVehicle: "Return Vehicle",
    logs: "Vehicle Logs",
    accounts: "Accounts",
    notifications: "Notifications",
  };

  return titles[view] || "Car Rental System";
}

function Dashboard({ data, currentUser, setView, addNotification }) {
  const totalVehicles = data.vehicles.length;
  const availableVehicles = data.vehicles.filter((vehicle) => vehicle.status === "Available").length;
  const activeReservations = data.reservations.filter((reservation) =>
    ["Reserved", "CheckedOut"].includes(reservation.status)
  ).length;
  const completedReservations = data.reservations.filter((reservation) => reservation.status === "Completed").length;

  const sendReminders = () => {
    data.reservations.forEach((reservation) => {
      if (!["Reserved", "CheckedOut"].includes(reservation.status)) return;

      const pickupDiff = Math.ceil((new Date(reservation.pickupDate) - new Date(today())) / (1000 * 60 * 60 * 24));
      const dueDiff = Math.ceil((new Date(reservation.returnDate) - new Date(today())) / (1000 * 60 * 60 * 24));

      if (pickupDiff <= 1 && pickupDiff >= 0) {
        addNotification(
          reservation.memberId,
          "Pickup Reminder",
          "Your vehicle pickup date is near.",
          "info",
          `pickup-${reservation.id}`
        );
      }

      if (dueDiff <= 1 && dueDiff >= 0) {
        addNotification(
          reservation.memberId,
          "Due Date Reminder",
          "Your rented vehicle is nearing its return date.",
          "warning",
          `due-${reservation.id}`
        );
      }

      if (dueDiff < 0 && reservation.status === "CheckedOut") {
        addNotification(
          reservation.memberId,
          "Overdue Vehicle",
          "Your rented vehicle is already overdue. A late fee may apply.",
          "danger",
          `overdue-${reservation.id}`
        );
      }
    });
  };

  return (
    <section>
      <div className="stats-grid">
        <div className="stat-card">
          <span>Total Vehicles</span>
          <strong>{totalVehicles}</strong>
        </div>
        <div className="stat-card">
          <span>Available</span>
          <strong>{availableVehicles}</strong>
        </div>
        <div className="stat-card">
          <span>Active Rentals</span>
          <strong>{activeReservations}</strong>
        </div>
        <div className="stat-card">
          <span>Completed</span>
          <strong>{completedReservations}</strong>
        </div>
      </div>

      <div className="hero-panel">
        <div>
          <h2>Welcome, {currentUser.name}</h2>
          <p>
            This React car rental system can upload vehicle pictures, accept reservations, calculate late fees,
            and track every vehicle event.
          </p>

          <div className="hero-actions">
            <button className="primary-btn small" onClick={() => setView("catalog")}>
              Browse Vehicles
            </button>

            <button className="ghost-btn" onClick={sendReminders}>
              Send System Reminders
            </button>
          </div>
        </div>

        <div className="hero-car">🚙</div>
      </div>
    </section>
  );
}

function Catalog({
  data,
  currentUser,
  getLocationName,
  isVehicleAvailable,
  calculateTotal,
  updateData,
  addNotification,
  setView,
}) {
  const [filters, setFilters] = useState({
    search: "",
    type: "All",
    locationId: "All",
    pickupDate: today(),
    returnDate: addDays(2),
  });

  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [reservationForm, setReservationForm] = useState({
    insuranceId: "",
    equipmentIds: [],
    serviceIds: [],
    additionalDriver: "",
  });

  const vehicleTypes = ["All", ...Array.from(new Set(data.vehicles.map((vehicle) => vehicle.type)))];

  const filteredVehicles = data.vehicles.filter((vehicle) => {
    const searchValue = `${vehicle.make} ${vehicle.model} ${vehicle.type} ${vehicle.barcode} ${vehicle.licensePlate}`.toLowerCase();
    const matchesSearch = searchValue.includes(filters.search.toLowerCase());
    const matchesType = filters.type === "All" || vehicle.type === filters.type;
    const matchesLocation = filters.locationId === "All" || vehicle.locationId === filters.locationId;
    const available = isVehicleAvailable(vehicle.id, filters.pickupDate, filters.returnDate);

    return matchesSearch && matchesType && matchesLocation && available;
  });

  const toggleCheck = (field, id) => {
    setReservationForm((prev) => ({
      ...prev,
      [field]: prev[field].includes(id) ? prev[field].filter((item) => item !== id) : [...prev[field], id],
    }));
  };

  const reserveVehicle = () => {
    if (!selectedVehicle) return;

    if (!filters.pickupDate || !filters.returnDate) {
      alert("Please choose pickup and return dates.");
      return;
    }

    if (new Date(filters.returnDate) <= new Date(filters.pickupDate)) {
      alert("Return date must be after pickup date.");
      return;
    }

    const total = calculateTotal(
      selectedVehicle.id,
      filters.pickupDate,
      filters.returnDate,
      reservationForm.insuranceId,
      reservationForm.equipmentIds,
      reservationForm.serviceIds
    );

    const reservation = {
      id: uid("R"),
      memberId: currentUser.role === "Member" ? currentUser.id : "U-3",
      vehicleId: selectedVehicle.id,
      pickupDate: filters.pickupDate,
      returnDate: filters.returnDate,
      status: "Reserved",
      insuranceId: reservationForm.insuranceId,
      equipmentIds: reservationForm.equipmentIds,
      serviceIds: reservationForm.serviceIds,
      additionalDriver: reservationForm.additionalDriver,
      total,
      lateFee: 0,
      paymentStatus: "Paid",
      createdAt: new Date().toLocaleString(),
      checkedOutAt: "",
      returnedAt: "",
    };

    updateData((prev) => ({
      ...prev,
      reservations: [reservation, ...prev.reservations],
      logs: [
        {
          id: uid("LOG"),
          vehicleId: selectedVehicle.id,
          event: "Reservation",
          note: `Reserved for ${reservation.pickupDate} to ${reservation.returnDate}.`,
          createdBy: currentUser.name,
          createdAt: new Date().toLocaleString(),
        },
        ...prev.logs,
      ],
    }));

    addNotification(
      reservation.memberId,
      "Reservation Confirmed",
      `${selectedVehicle.make} ${selectedVehicle.model} has been reserved.`,
      "success"
    );

    setSelectedVehicle(null);
    setReservationForm({
      insuranceId: "",
      equipmentIds: [],
      serviceIds: [],
      additionalDriver: "",
    });

    setView(currentUser.role === "Member" ? "myReservations" : "reservations");
  };

  const total = selectedVehicle
    ? calculateTotal(
        selectedVehicle.id,
        filters.pickupDate,
        filters.returnDate,
        reservationForm.insuranceId,
        reservationForm.equipmentIds,
        reservationForm.serviceIds
      )
    : 0;

  return (
    <section>
      <div className="filter-card">
        <input
          placeholder="Search make, model, type, barcode, plate..."
          value={filters.search}
          onChange={(event) => setFilters({ ...filters, search: event.target.value })}
        />

        <select value={filters.type} onChange={(event) => setFilters({ ...filters, type: event.target.value })}>
          {vehicleTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>

        <select
          value={filters.locationId}
          onChange={(event) => setFilters({ ...filters, locationId: event.target.value })}
        >
          <option value="All">All Locations</option>
          {data.locations.map((location) => (
            <option value={location.id} key={location.id}>
              {location.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={filters.pickupDate}
          onChange={(event) => setFilters({ ...filters, pickupDate: event.target.value })}
        />

        <input
          type="date"
          value={filters.returnDate}
          onChange={(event) => setFilters({ ...filters, returnDate: event.target.value })}
        />
      </div>

      <div className="vehicle-grid">
        {filteredVehicles.map((vehicle) => (
          <div className="vehicle-card" key={vehicle.id}>
            <div className="image-wrap">
              <VehicleImage vehicle={vehicle} />
              <span className="status-pill">{vehicle.status}</span>
            </div>

            <div className="vehicle-body">
              <div className="vehicle-title">
                <div>
                  <h3>
                    {vehicle.make} {vehicle.model}
                  </h3>
                  <p>{vehicle.type}</p>
                </div>
                <strong>{formatMoney(vehicle.pricePerDay)}/day</strong>
              </div>

              <p className="description">{vehicle.description}</p>

              <div className="info-grid">
                <span>Seats: {vehicle.capacity}</span>
                <span>Plate: {vehicle.licensePlate}</span>
                <span>Stall: {vehicle.stall}</span>
                <span>{getLocationName(vehicle.locationId)}</span>
              </div>

              <button className="primary-btn" onClick={() => setSelectedVehicle(vehicle)}>
                Reserve Vehicle
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredVehicles.length === 0 && (
        <div className="empty-box">No available vehicles found for your selected filters.</div>
      )}

      {selectedVehicle && (
        <div className="modal-backdrop">
          <div className="modal-card large">
            <button className="close-btn" onClick={() => setSelectedVehicle(null)}>
              ×
            </button>

            <div className="modal-layout">
              <div>
                <VehicleImage vehicle={selectedVehicle} className="modal-img" />
              </div>

              <div>
                <h2>
                  {selectedVehicle.make} {selectedVehicle.model}
                </h2>
                <p className="muted">{selectedVehicle.description}</p>

                <div className="info-grid modal-info">
                  <span>Type: {selectedVehicle.type}</span>
                  <span>Barcode: {selectedVehicle.barcode}</span>
                  <span>Plate: {selectedVehicle.licensePlate}</span>
                  <span>Stall: {selectedVehicle.stall}</span>
                </div>

                <label>
                  Rental Insurance
                  <select
                    value={reservationForm.insuranceId}
                    onChange={(event) =>
                      setReservationForm({
                        ...reservationForm,
                        insuranceId: event.target.value,
                      })
                    }
                  >
                    <option value="">No Insurance</option>
                    {data.insurances.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name} - {formatMoney(item.pricePerDay)}/day
                      </option>
                    ))}
                  </select>
                </label>

                <h4>Equipment</h4>
                <div className="check-list">
                  {data.equipment.map((item) => (
                    <label key={item.id}>
                      <input
                        type="checkbox"
                        checked={reservationForm.equipmentIds.includes(item.id)}
                        onChange={() => toggleCheck("equipmentIds", item.id)}
                      />
                      {item.name} — {formatMoney(item.pricePerDay)}/day
                    </label>
                  ))}
                </div>

                <h4>Additional Services</h4>
                <div className="check-list">
                  {data.services.map((item) => (
                    <label key={item.id}>
                      <input
                        type="checkbox"
                        checked={reservationForm.serviceIds.includes(item.id)}
                        onChange={() => toggleCheck("serviceIds", item.id)}
                      />
                      {item.name} — {formatMoney(item.pricePerDay)}/day
                    </label>
                  ))}
                </div>

                <label>
                  Additional Driver Name
                  <input
                    placeholder="Optional"
                    value={reservationForm.additionalDriver}
                    onChange={(event) =>
                      setReservationForm({
                        ...reservationForm,
                        additionalDriver: event.target.value,
                      })
                    }
                  />
                </label>

                <div className="total-box">
                  <span>Total Rental Cost</span>
                  <strong>{formatMoney(total)}</strong>
                </div>

                <button className="primary-btn" onClick={reserveVehicle}>
                  Confirm Reservation
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function Reservations({ data, currentUser, getVehicle, getUserName, updateData, addNotification, onlyMine = false }) {
  const reservations = onlyMine
    ? data.reservations.filter((reservation) => reservation.memberId === currentUser.id)
    : data.reservations;

  const cancelReservation = (reservation) => {
    if (!confirm("Cancel this reservation?")) return;

    updateData((prev) => ({
      ...prev,
      reservations: prev.reservations.map((item) =>
        item.id === reservation.id ? { ...item, status: "Cancelled" } : item
      ),
      logs: [
        {
          id: uid("LOG"),
          vehicleId: reservation.vehicleId,
          event: "Reservation Cancelled",
          note: `Reservation ${reservation.id} was cancelled.`,
          createdBy: currentUser.name,
          createdAt: new Date().toLocaleString(),
        },
        ...prev.logs,
      ],
    }));

    addNotification(reservation.memberId, "Reservation Cancelled", "Your reservation has been cancelled.", "danger");
  };

  const checkoutReservation = (reservation) => {
    const vehicle = getVehicle(reservation.vehicleId);
    if (!vehicle) return;

    updateData((prev) => ({
      ...prev,
      reservations: prev.reservations.map((item) =>
        item.id === reservation.id
          ? {
              ...item,
              status: "CheckedOut",
              checkedOutAt: new Date().toLocaleString(),
            }
          : item
      ),
      vehicles: prev.vehicles.map((item) =>
        item.id === reservation.vehicleId ? { ...item, status: "Rented" } : item
      ),
      logs: [
        {
          id: uid("LOG"),
          vehicleId: reservation.vehicleId,
          event: "Checkout",
          note: `${vehicle.make} ${vehicle.model} checked out to ${getUserName(reservation.memberId)}.`,
          createdBy: currentUser.name,
          createdAt: new Date().toLocaleString(),
        },
        ...prev.logs,
      ],
    }));

    addNotification(reservation.memberId, "Vehicle Checked Out", "Your rental has started.", "info");
  };

  return (
    <section>
      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Vehicle</th>
              <th>Member</th>
              <th>Dates</th>
              <th>Total</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {reservations.map((reservation) => {
              const vehicle = getVehicle(reservation.vehicleId);

              return (
                <tr key={reservation.id}>
                  <td>
                    {vehicle && (
                      <div className="table-vehicle">
                        <VehicleImage vehicle={vehicle} className="thumb-img" />
                        <div>
                          <strong>
                            {vehicle.make} {vehicle.model}
                          </strong>
                          <span>{vehicle.barcode}</span>
                        </div>
                      </div>
                    )}
                  </td>
                  <td>{getUserName(reservation.memberId)}</td>
                  <td>
                    {reservation.pickupDate} to {reservation.returnDate}
                  </td>
                  <td>{formatMoney(reservation.total + reservation.lateFee)}</td>
                  <td>
                    <span className={`badge ${reservation.status.toLowerCase()}`}>{reservation.status}</span>
                  </td>
                  <td>
                    {reservation.status === "Reserved" && (
                      <div className="row-actions">
                        {(currentUser.role === "Receptionist" || currentUser.role === "Member") && (
                          <button className="danger-btn small" onClick={() => cancelReservation(reservation)}>
                            Cancel
                          </button>
                        )}

                        {currentUser.role === "Receptionist" && (
                          <button className="primary-btn small" onClick={() => checkoutReservation(reservation)}>
                            Check Out
                          </button>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {reservations.length === 0 && <div className="empty-box">No reservations found.</div>}
      </div>
    </section>
  );
}

function VehicleManagement({ data, currentUser, getLocationName, updateData }) {
  const canEdit = currentUser.role === "Receptionist";

  const blankForm = {
    barcode: "",
    licensePlate: "",
    type: "Car",
    make: "",
    model: "",
    capacity: 5,
    mileage: 0,
    stall: "",
    locationId: data.locations[0]?.id || "",
    status: "Available",
    pricePerDay: 1000,
    image: "",
    description: "",
  };

  const [form, setForm] = useState(blankForm);
  const [editId, setEditId] = useState("");

  const handleCarImageUpload = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Image is too large. Please choose an image below 2MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setForm((prev) => ({
        ...prev,
        image: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  const removeCarImage = () => {
    setForm((prev) => ({
      ...prev,
      image: "",
    }));
  };

  const saveVehicle = (event) => {
    event.preventDefault();

    if (!canEdit) {
      alert("Only receptionist can add or edit vehicles.");
      return;
    }

    if (!form.barcode || !form.licensePlate || !form.make || !form.model) {
      alert("Please complete vehicle details.");
      return;
    }

    const cleanForm = {
      ...form,
      capacity: Number(form.capacity),
      mileage: Number(form.mileage),
      pricePerDay: Number(form.pricePerDay),
    };

    if (editId) {
      updateData((prev) => ({
        ...prev,
        vehicles: prev.vehicles.map((vehicle) =>
          vehicle.id === editId ? { ...vehicle, ...cleanForm, id: editId } : vehicle
        ),
      }));
    } else {
      updateData((prev) => ({
        ...prev,
        vehicles: [
          {
            id: uid("V"),
            ...cleanForm,
          },
          ...prev.vehicles,
        ],
      }));
    }

    setForm(blankForm);
    setEditId("");
  };

  const editVehicle = (vehicle) => {
    setForm({
      barcode: vehicle.barcode || "",
      licensePlate: vehicle.licensePlate || "",
      type: vehicle.type || "Car",
      make: vehicle.make || "",
      model: vehicle.model || "",
      capacity: vehicle.capacity || 5,
      mileage: vehicle.mileage || 0,
      stall: vehicle.stall || "",
      locationId: vehicle.locationId || data.locations[0]?.id || "",
      status: vehicle.status || "Available",
      pricePerDay: vehicle.pricePerDay || 1000,
      image: vehicle.image || "",
      description: vehicle.description || "",
    });
    setEditId(vehicle.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteVehicle = (vehicleId) => {
    if (!canEdit) return;
    if (!confirm("Delete this vehicle?")) return;

    updateData((prev) => ({
      ...prev,
      vehicles: prev.vehicles.filter((vehicle) => vehicle.id !== vehicleId),
    }));
  };

  return (
    <section>
      {canEdit && (
        <form className="vehicle-form" onSubmit={saveVehicle}>
          <div className="form-header">
            <h2>{editId ? "Edit Vehicle" : "Add New Vehicle"}</h2>
            <p>Upload the car image directly here. No need to place photos manually inside a folder.</p>
          </div>

          <div className="form-grid">
            <label>
              Barcode
              <input
                value={form.barcode}
                onChange={(event) => setForm({ ...form, barcode: event.target.value })}
                placeholder="CAR-003"
              />
            </label>

            <label>
              License Plate
              <input
                value={form.licensePlate}
                onChange={(event) => setForm({ ...form, licensePlate: event.target.value })}
                placeholder="ABC-1234"
              />
            </label>

            <label>
              Type
              <select value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value })}>
                <option>Car</option>
                <option>SUV</option>
                <option>Truck</option>
                <option>Van</option>
                <option>Motorcycle</option>
              </select>
            </label>

            <label>
              Make
              <input
                value={form.make}
                onChange={(event) => setForm({ ...form, make: event.target.value })}
                placeholder="Toyota"
              />
            </label>

            <label>
              Model
              <input
                value={form.model}
                onChange={(event) => setForm({ ...form, model: event.target.value })}
                placeholder="Vios"
              />
            </label>

            <label>
              Capacity
              <input
                type="number"
                value={form.capacity}
                onChange={(event) => setForm({ ...form, capacity: event.target.value })}
              />
            </label>

            <label>
              Mileage
              <input
                type="number"
                value={form.mileage}
                onChange={(event) => setForm({ ...form, mileage: event.target.value })}
              />
            </label>

            <label>
              Parking Stall
              <input
                value={form.stall}
                onChange={(event) => setForm({ ...form, stall: event.target.value })}
                placeholder="A1"
              />
            </label>

            <label>
              Location
              <select value={form.locationId} onChange={(event) => setForm({ ...form, locationId: event.target.value })}>
                {data.locations.map((location) => (
                  <option key={location.id} value={location.id}>
                    {location.name}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Status
              <select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}>
                <option>Available</option>
                <option>Rented</option>
                <option>Maintenance</option>
              </select>
            </label>

            <label>
              Price Per Day
              <input
                type="number"
                value={form.pricePerDay}
                onChange={(event) => setForm({ ...form, pricePerDay: event.target.value })}
              />
            </label>

            <label>
              Upload Car Image
              <input type="file" accept="image/*" onChange={handleCarImageUpload} />
            </label>
          </div>

          <label>
            Description
            <textarea
              value={form.description}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
              placeholder="Write short vehicle description..."
            />
          </label>

          <div className="preview-box">
            <VehicleImage vehicle={form} className="preview-img" />

            <div>
              <strong>Image Preview</strong>
              <p>Upload ka lang ng image dito. Hindi mo na kailangan ilagay manually sa folder.</p>

              {form.image && (
                <button type="button" className="danger-btn small" onClick={removeCarImage}>
                  Remove Image
                </button>
              )}
            </div>
          </div>

          <div className="row-actions">
            <button className="primary-btn" type="submit">
              {editId ? "Update Vehicle" : "Add Vehicle"}
            </button>

            {editId && (
              <button
                type="button"
                className="ghost-btn"
                onClick={() => {
                  setForm(blankForm);
                  setEditId("");
                }}
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      )}

      <div className="vehicle-grid">
        {data.vehicles.map((vehicle) => (
          <div className="vehicle-card" key={vehicle.id}>
            <div className="image-wrap">
              <VehicleImage vehicle={vehicle} />
              <span className="status-pill">{vehicle.status}</span>
            </div>

            <div className="vehicle-body">
              <div className="vehicle-title">
                <div>
                  <h3>
                    {vehicle.make} {vehicle.model}
                  </h3>
                  <p>{vehicle.type}</p>
                </div>
                <strong>{formatMoney(vehicle.pricePerDay)}/day</strong>
              </div>

              <div className="info-grid">
                <span>Barcode: {vehicle.barcode}</span>
                <span>Plate: {vehicle.licensePlate}</span>
                <span>Stall: {vehicle.stall}</span>
                <span>{getLocationName(vehicle.locationId)}</span>
              </div>

              {canEdit && (
                <div className="row-actions">
                  <button className="ghost-btn" onClick={() => editVehicle(vehicle)}>
                    Edit
                  </button>
                  <button className="danger-btn" onClick={() => deleteVehicle(vehicle.id)}>
                    Delete
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ReturnVehicle({ data, currentUser, getVehicle, getUserName, updateData, addNotification }) {
  const [barcode, setBarcode] = useState("");
  const [note, setNote] = useState("");
  const [found, setFound] = useState(null);

  const searchBarcode = () => {
    const vehicle = data.vehicles.find((item) => item.barcode.toLowerCase() === barcode.toLowerCase());

    if (!vehicle) {
      alert("Vehicle not found.");
      setFound(null);
      return;
    }

    const activeReservation = data.reservations.find(
      (reservation) => reservation.vehicleId === vehicle.id && reservation.status === "CheckedOut"
    );

    setFound({
      vehicle,
      reservation: activeReservation || null,
    });
  };

  const returnVehicle = () => {
    if (!found?.vehicle || !found?.reservation) {
      alert("No active checked-out reservation found for this vehicle.");
      return;
    }

    const dueDate = new Date(found.reservation.returnDate);
    const nowDate = new Date(today());

    const lateDays = Math.max(0, Math.ceil((nowDate - dueDate) / (1000 * 60 * 60 * 24)));
    const lateFee = lateDays * 500;

    updateData((prev) => ({
      ...prev,
      vehicles: prev.vehicles.map((vehicle) =>
        vehicle.id === found.vehicle.id ? { ...vehicle, status: "Available" } : vehicle
      ),
      reservations: prev.reservations.map((reservation) =>
        reservation.id === found.reservation.id
          ? {
              ...reservation,
              status: "Completed",
              returnedAt: new Date().toLocaleString(),
              lateFee,
            }
          : reservation
      ),
      logs: [
        {
          id: uid("LOG"),
          vehicleId: found.vehicle.id,
          event: "Return",
          note: `Vehicle returned. Late fee: ${formatMoney(lateFee)}. ${note || "No extra note."}`,
          createdBy: currentUser.name,
          createdAt: new Date().toLocaleString(),
        },
        ...prev.logs,
      ],
    }));

    addNotification(
      found.reservation.memberId,
      "Vehicle Returned",
      `Your rental is completed. Late fee: ${formatMoney(lateFee)}.`,
      lateFee > 0 ? "warning" : "success"
    );

    setBarcode("");
    setNote("");
    setFound(null);
  };

  return (
    <section>
      <div className="return-card">
        <h2>Scan or Enter Vehicle Barcode</h2>
        <p className="muted">Real barcode scanner works like a keyboard. You can also type manually.</p>

        <div className="barcode-row">
          <input
            value={barcode}
            onChange={(event) => setBarcode(event.target.value)}
            placeholder="Example: SUV-001"
            onKeyDown={(event) => {
              if (event.key === "Enter") searchBarcode();
            }}
          />
          <button className="primary-btn" onClick={searchBarcode}>
            Search
          </button>
        </div>

        {found && (
          <div className="return-result">
            <VehicleImage vehicle={found.vehicle} className="return-img" />

            <div>
              <h3>
                {found.vehicle.make} {found.vehicle.model}
              </h3>
              <p>Barcode: {found.vehicle.barcode}</p>
              <p>Plate: {found.vehicle.licensePlate}</p>
              <p>Current Status: {found.vehicle.status}</p>

              {found.reservation ? (
                <>
                  <div className="success-box">
                    Rented by {getUserName(found.reservation.memberId)} until {found.reservation.returnDate}
                  </div>

                  <label>
                    Inspection Note
                    <textarea
                      value={note}
                      onChange={(event) => setNote(event.target.value)}
                      placeholder="Example: cleaned, refueled, no damage..."
                    />
                  </label>

                  <button className="primary-btn" onClick={returnVehicle}>
                    Complete Return
                  </button>
                </>
              ) : (
                <div className="error-box">No active rental found for this vehicle.</div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function VehicleLogs({ data, getVehicle, currentUser, updateData }) {
  const [form, setForm] = useState({
    vehicleId: data.vehicles[0]?.id || "",
    event: "Cleaning",
    note: "",
  });

  const addLog = (event) => {
    event.preventDefault();

    updateData((prev) => ({
      ...prev,
      logs: [
        {
          id: uid("LOG"),
          vehicleId: form.vehicleId,
          event: form.event,
          note: form.note,
          createdBy: currentUser.name,
          createdAt: new Date().toLocaleString(),
        },
        ...prev.logs,
      ],
    }));

    setForm({
      vehicleId: data.vehicles[0]?.id || "",
      event: "Cleaning",
      note: "",
    });
  };

  return (
    <section>
      <form className="vehicle-form" onSubmit={addLog}>
        <h2>Add Vehicle Log</h2>

        <div className="form-grid">
          <label>
            Vehicle
            <select value={form.vehicleId} onChange={(event) => setForm({ ...form, vehicleId: event.target.value })}>
              {data.vehicles.map((vehicle) => (
                <option key={vehicle.id} value={vehicle.id}>
                  {vehicle.make} {vehicle.model} - {vehicle.barcode}
                </option>
              ))}
            </select>
          </label>

          <label>
            Event
            <select value={form.event} onChange={(event) => setForm({ ...form, event: event.target.value })}>
              <option>Cleaning</option>
              <option>Refueling</option>
              <option>Damage</option>
              <option>Maintenance</option>
              <option>Inspection</option>
            </select>
          </label>
        </div>

        <label>
          Note
          <textarea
            value={form.note}
            onChange={(event) => setForm({ ...form, note: event.target.value })}
            placeholder="Enter log note..."
          />
        </label>

        <button className="primary-btn">Add Log</button>
      </form>

      <div className="log-list">
        {data.logs.map((log) => {
          const vehicle = getVehicle(log.vehicleId);

          return (
            <div className="log-item" key={log.id}>
              {vehicle && <VehicleImage vehicle={vehicle} className="log-img" />}

              <div>
                <strong>{log.event}</strong>
                <p>{log.note}</p>
                <span>
                  {vehicle ? `${vehicle.make} ${vehicle.model}` : "Unknown Vehicle"} • {log.createdBy} • {log.createdAt}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Accounts({ data, updateData }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "password",
    role: "Worker",
    status: "Active",
  });

  const addAccount = (event) => {
    event.preventDefault();

    if (!form.name || !form.email || !form.password) {
      alert("Please complete all fields.");
      return;
    }

    updateData((prev) => ({
      ...prev,
      users: [
        {
          id: uid("U"),
          ...form,
        },
        ...prev.users,
      ],
    }));

    setForm({
      name: "",
      email: "",
      password: "password",
      role: "Worker",
      status: "Active",
    });
  };

  const toggleStatus = (userId) => {
    updateData((prev) => ({
      ...prev,
      users: prev.users.map((user) =>
        user.id === userId ? { ...user, status: user.status === "Active" ? "Cancelled" : "Active" } : user
      ),
    }));
  };

  return (
    <section>
      <form className="vehicle-form" onSubmit={addAccount}>
        <h2>Add Worker or Receptionist</h2>

        <div className="form-grid">
          <label>
            Name
            <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
          </label>

          <label>
            Email
            <input value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
          </label>

          <label>
            Password
            <input value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
          </label>

          <label>
            Role
            <select value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })}>
              <option>Worker</option>
              <option>Receptionist</option>
              <option>Member</option>
            </select>
          </label>
        </div>

        <button className="primary-btn">Add Account</button>
      </form>

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {data.users.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{user.status}</td>
                <td>
                  <button className="ghost-btn" onClick={() => toggleStatus(user.id)}>
                    {user.status === "Active" ? "Cancel" : "Activate"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Notifications({ data, currentUser, updateData }) {
  const notifications = data.notifications.filter((item) => item.userId === currentUser.id);

  const markAllRead = () => {
    updateData((prev) => ({
      ...prev,
      notifications: prev.notifications.map((item) =>
        item.userId === currentUser.id ? { ...item, read: true } : item
      ),
    }));
  };

  return (
    <section>
      <div className="section-head">
        <h2>My Notifications</h2>
        <button className="ghost-btn" onClick={markAllRead}>
          Mark All as Read
        </button>
      </div>

      <div className="notif-list">
        {notifications.map((item) => (
          <div className={`notif-item ${item.type}`} key={item.id}>
            <div>
              <strong>{item.title}</strong>
              <p>{item.message}</p>
              <span>{item.createdAt}</span>
            </div>
            {!item.read && <b>New</b>}
          </div>
        ))}

        {notifications.length === 0 && <div className="empty-box">No notifications yet.</div>}
      </div>
    </section>
  );
}

const styles = `
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Inter, Arial, sans-serif;
  background: #f4f7fb;
  color: #14213d;
}

button, input, select, textarea {
  font: inherit;
}

button {
  cursor: pointer;
}

.auth-page {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px;
  background:
    radial-gradient(circle at top left, rgba(59, 130, 246, 0.35), transparent 35%),
    radial-gradient(circle at bottom right, rgba(124, 58, 237, 0.30), transparent 35%),
    linear-gradient(135deg, #0f172a, #172554);
}

.auth-card {
  width: min(480px, 100%);
  background: rgba(255,255,255,0.96);
  padding: 34px;
  border-radius: 28px;
  box-shadow: 0 25px 70px rgba(0,0,0,0.35);
}

.brand-icon {
  width: 70px;
  height: 70px;
  display: grid;
  place-items: center;
  border-radius: 22px;
  background: linear-gradient(135deg, #2563eb, #7c3aed);
  color: white;
  font-size: 34px;
  margin-bottom: 18px;
}

.auth-card h1 {
  margin: 0;
  font-size: 32px;
}

.muted {
  color: #64748b;
}

.auth-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: #e5e7eb;
  padding: 6px;
  border-radius: 16px;
  margin: 22px 0;
}

.auth-tabs button {
  border: none;
  padding: 12px;
  border-radius: 12px;
  background: transparent;
  font-weight: 700;
  color: #64748b;
}

.auth-tabs button.active {
  background: white;
  color: #2563eb;
}

.form,
.vehicle-form {
  display: grid;
  gap: 16px;
}

label {
  display: grid;
  gap: 8px;
  font-weight: 700;
  color: #334155;
}

input,
select,
textarea {
  width: 100%;
  border: 1px solid #dbe3ef;
  border-radius: 14px;
  padding: 13px 14px;
  outline: none;
  background: #ffffff !important;
  color: #0f172a !important;
  font-weight: 600;
  caret-color: #2563eb;
}

input::placeholder,
textarea::placeholder {
  color: #94a3b8 !important;
  opacity: 1;
}

input[type="file"] {
  padding: 10px;
  background: #f8fafc !important;
}

input:-webkit-autofill,
input:-webkit-autofill:hover,
input:-webkit-autofill:focus,
textarea:-webkit-autofill,
select:-webkit-autofill {
  -webkit-text-fill-color: #0f172a !important;
  box-shadow: 0 0 0px 1000px #ffffff inset !important;
  transition: background-color 9999s ease-in-out 0s;
}

textarea {
  min-height: 95px;
  resize: vertical;
}

input:focus,
select:focus,
textarea:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.12);
}

.primary-btn,
.ghost-btn,
.danger-btn,
.logout-btn,
.notif-btn {
  border: none;
  border-radius: 14px;
  padding: 13px 16px;
  font-weight: 800;
}

.primary-btn {
  background: linear-gradient(135deg, #2563eb, #7c3aed);
  color: white;
  box-shadow: 0 12px 25px rgba(37, 99, 235, 0.22);
}

.primary-btn.small,
.danger-btn.small {
  padding: 9px 12px;
  font-size: 13px;
}

.ghost-btn {
  background: #eef2ff;
  color: #1d4ed8;
}

.danger-btn {
  background: #fee2e2;
  color: #b91c1c;
}

.error-box,
.success-box,
.empty-box {
  padding: 14px;
  border-radius: 16px;
  font-weight: 700;
}

.error-box {
  background: #fee2e2;
  color: #b91c1c;
}

.success-box {
  background: #dcfce7;
  color: #166534;
}

.empty-box {
  background: white;
  color: #64748b;
  margin-top: 16px;
}

.demo-box {
  margin-top: 22px;
  padding: 16px;
  border-radius: 16px;
  background: #f8fafc;
  display: grid;
  gap: 5px;
  color: #475569;
}

.app-shell {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 280px 1fr;
}

.sidebar {
  background: #0f172a;
  color: white;
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 22px;
  position: sticky;
  top: 0;
  height: 100vh;
  overflow-y: auto;
}

.logo-box,
.user-box {
  display: flex;
  gap: 14px;
  align-items: center;
}

.logo {
  width: 54px;
  height: 54px;
  display: grid;
  place-items: center;
  border-radius: 18px;
  background: linear-gradient(135deg, #2563eb, #7c3aed);
  font-size: 28px;
}

.logo-box h2,
.logo-box p {
  margin: 0;
}

.logo-box p,
.user-box span {
  color: #94a3b8;
  font-size: 13px;
}

.avatar {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: #334155;
  font-weight: 900;
}

.sidebar nav {
  display: grid;
  gap: 10px;
}

.nav-btn {
  border: none;
  text-align: left;
  padding: 14px 16px;
  border-radius: 14px;
  color: #cbd5e1;
  background: transparent;
  font-weight: 800;
}

.nav-btn.active,
.nav-btn:hover {
  color: white;
  background: rgba(255,255,255,0.12);
}

.logout-btn {
  margin-top: auto;
  background: #ef4444;
  color: white;
}

.main {
  padding: 28px;
  overflow: hidden;
}

.topbar {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: center;
  margin-bottom: 24px;
}

.topbar h1 {
  margin: 0;
  font-size: 32px;
}

.topbar p {
  margin: 6px 0 0;
  color: #64748b;
}

.top-actions,
.row-actions,
.hero-actions,
.section-head {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
}

.notif-btn {
  background: white;
  color: #1d4ed8;
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.08);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
  margin-bottom: 22px;
}

.stat-card,
.hero-panel,
.vehicle-form,
.table-card,
.return-card {
  background: white;
  border-radius: 24px;
  padding: 22px;
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
}

.stat-card span {
  color: #64748b;
  font-weight: 800;
}

.stat-card strong {
  display: block;
  margin-top: 12px;
  font-size: 34px;
}

.hero-panel {
  display: grid;
  grid-template-columns: 1fr 230px;
  gap: 22px;
  align-items: center;
  background:
    linear-gradient(135deg, rgba(37, 99, 235, 0.94), rgba(124, 58, 237, 0.90)),
    radial-gradient(circle at top right, white, transparent);
  color: white;
}

.hero-panel p {
  color: #dbeafe;
  max-width: 700px;
}

.hero-car {
  font-size: 120px;
  text-align: center;
  filter: drop-shadow(0 18px 22px rgba(0,0,0,0.2));
}

.filter-card {
  background: white;
  padding: 18px;
  border-radius: 22px;
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 1fr;
  gap: 12px;
  margin-bottom: 22px;
}

.vehicle-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.vehicle-card {
  background: white;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 14px 34px rgba(15, 23, 42, 0.10);
  transition: 0.25s ease;
}

.vehicle-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 22px 48px rgba(15, 23, 42, 0.16);
}

.image-wrap {
  position: relative;
  height: 210px;
  overflow: hidden;
  background: #dbeafe;
}

.vehicle-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.status-pill {
  position: absolute;
  top: 14px;
  right: 14px;
  padding: 8px 12px;
  background: rgba(255,255,255,0.92);
  border-radius: 999px;
  font-size: 13px;
  font-weight: 900;
  color: #1d4ed8;
}

.vehicle-body {
  padding: 18px;
}

.vehicle-title {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: flex-start;
}

.vehicle-title h3 {
  margin: 0;
}

.vehicle-title p {
  margin: 4px 0 0;
  color: #64748b;
}

.description {
  color: #64748b;
  line-height: 1.5;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin: 16px 0;
}

.info-grid span {
  background: #f8fafc;
  padding: 10px;
  border-radius: 12px;
  color: #475569;
  font-weight: 700;
  font-size: 13px;
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.65);
  display: grid;
  place-items: center;
  padding: 20px;
  z-index: 20;
}

.modal-card {
  background: white;
  border-radius: 26px;
  padding: 24px;
  width: min(980px, 100%);
  max-height: 92vh;
  overflow-y: auto;
  position: relative;
}

.close-btn {
  position: absolute;
  top: 16px;
  right: 16px;
  border: none;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: #fee2e2;
  color: #b91c1c;
  font-size: 24px;
  font-weight: 900;
}

.modal-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.modal-img {
  width: 100%;
  height: 440px;
  object-fit: cover;
  border-radius: 22px;
}

.modal-info {
  margin-bottom: 18px;
}

.check-list {
  display: grid;
  gap: 10px;
  margin: 10px 0 18px;
}

.check-list label {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #f8fafc;
  padding: 12px;
  border-radius: 14px;
  font-weight: 700;
}

.check-list input {
  width: auto;
}

.total-box {
  background: #eff6ff;
  border-radius: 18px;
  padding: 16px;
  display: flex;
  justify-content: space-between;
  margin: 18px 0;
}

.total-box strong {
  color: #1d4ed8;
  font-size: 24px;
}

.form-header {
  margin-bottom: 4px;
}

.form-header h2 {
  margin-bottom: 5px;
}

.form-header p {
  margin: 0;
  color: #64748b;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.preview-box {
  display: flex;
  gap: 16px;
  background: #f8fafc;
  border-radius: 18px;
  padding: 14px;
  align-items: center;
}

.preview-img {
  width: 190px;
  height: 110px;
  object-fit: cover;
  border-radius: 16px;
}

.table-card {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 15px;
  text-align: left;
  border-bottom: 1px solid #e2e8f0;
  vertical-align: middle;
}

th {
  color: #64748b;
  font-size: 13px;
  text-transform: uppercase;
}

.table-vehicle {
  display: flex;
  align-items: center;
  gap: 12px;
}

.table-vehicle span {
  display: block;
  color: #64748b;
  font-size: 13px;
}

.thumb-img {
  width: 82px;
  height: 58px;
  object-fit: cover;
  border-radius: 12px;
}

.badge {
  padding: 8px 12px;
  border-radius: 999px;
  font-weight: 900;
  font-size: 12px;
  background: #e2e8f0;
}

.badge.reserved {
  background: #dbeafe;
  color: #1d4ed8;
}

.badge.checkedout {
  background: #fef3c7;
  color: #92400e;
}

.badge.completed {
  background: #dcfce7;
  color: #166534;
}

.badge.cancelled {
  background: #fee2e2;
  color: #b91c1c;
}

.return-card {
  max-width: 960px;
}

.barcode-row {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 12px;
}

.return-result {
  margin-top: 22px;
  display: grid;
  grid-template-columns: 360px 1fr;
  gap: 22px;
  align-items: start;
}

.return-img {
  width: 100%;
  height: 260px;
  object-fit: cover;
  border-radius: 22px;
}

.log-list {
  display: grid;
  gap: 14px;
  margin-top: 20px;
}

.log-item {
  background: white;
  border-radius: 20px;
  padding: 14px;
  display: flex;
  gap: 14px;
  align-items: center;
  box-shadow: 0 10px 26px rgba(15, 23, 42, 0.08);
}

.log-img {
  width: 105px;
  height: 72px;
  object-fit: cover;
  border-radius: 16px;
}

.log-item p {
  margin: 6px 0;
  color: #475569;
}

.log-item span {
  color: #64748b;
  font-size: 13px;
}

.section-head {
  justify-content: space-between;
  margin-bottom: 16px;
}

.notif-list {
  display: grid;
  gap: 14px;
}

.notif-item {
  background: white;
  padding: 18px;
  border-radius: 20px;
  box-shadow: 0 10px 26px rgba(15, 23, 42, 0.08);
  display: flex;
  justify-content: space-between;
  gap: 14px;
  border-left: 6px solid #2563eb;
}

.notif-item.success {
  border-left-color: #22c55e;
}

.notif-item.warning {
  border-left-color: #f59e0b;
}

.notif-item.danger {
  border-left-color: #ef4444;
}

.notif-item p {
  margin: 6px 0;
  color: #475569;
}

.notif-item span {
  color: #64748b;
  font-size: 13px;
}

.notif-item b {
  color: #2563eb;
}

@media (max-width: 1100px) {
  .app-shell {
    grid-template-columns: 1fr;
  }

  .sidebar {
    position: static;
    height: auto;
  }

  .stats-grid,
  .vehicle-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .filter-card,
  .form-grid,
  .modal-layout,
  .return-result,
  .hero-panel {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 720px) {
  .main {
    padding: 18px;
  }

  .topbar {
    flex-direction: column;
    align-items: flex-start;
  }

  .stats-grid,
  .vehicle-grid,
  .info-grid {
    grid-template-columns: 1fr;
  }

  .barcode-row {
    grid-template-columns: 1fr;
  }

  .modal-img {
    height: 280px;
  }
}
`;
