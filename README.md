# React Car Rental System

A beginner-friendly React car rental management system for short-term automobile rentals. It runs in the browser and saves data using `localStorage`, so it is easy to test without a backend.

## Features

- Login and member registration
- Role-based dashboard
  - Member
  - Receptionist
  - Worker
- Vehicle inventory with barcode, license plate, make, model, mileage, capacity, parking stall, location, and status
- Search catalog by vehicle type, branch, pickup date, and return date
- Reserve available vehicles
- Add rental insurance
- Add equipment such as GPS, child seat, and ski rack
- Add services such as roadside assistance, additional driver, and Wi-Fi
- Cancel reservations
- Check out reserved vehicles
- Return vehicles using barcode lookup
- Automatic late fee calculation
- Vehicle logs for cleaning, refueling, inspection, damage, repair, and maintenance
- Notifications for reservation, pickup, due date, overdue, cancellation, and return
- Responsive modern UI

## Demo Accounts

All demo accounts use this password:

```txt
password
```

Receptionist:

```txt
receptionist@carrental.test
```

Worker:

```txt
worker@carrental.test
```

Member:

```txt
member@carrental.test
```

## How to Run

1. Install Node.js.
2. Extract this folder.
3. Open the folder in VS Code.
4. Open the terminal and run:

```bash
npm install
npm run dev
```

5. Open the URL shown in the terminal, usually:

```txt
http://localhost:5173
```

## Important Note

This is a frontend React version only. It uses browser `localStorage` as the temporary database. For a real business system, connect it to a backend such as:

- Node.js + Express + MySQL
- PHP API + MySQL
- Laravel + MySQL
- Firebase
- Supabase

## Reset Demo Data

To reset all data:

1. Open the website.
2. Press `F12`.
3. Go to `Application` tab.
4. Open `Local Storage`.
5. Delete `react_car_rental_system_v1`.
6. Refresh the page.

## Suggested Next Upgrades

- Add real database and API
- Add admin account creation for receptionist and worker
- Add real payment integration
- Add printable reservation receipt
- Add QR/barcode image generation
- Add upload vehicle images
- Add email/SMS notifications
- Add report dashboard charts
