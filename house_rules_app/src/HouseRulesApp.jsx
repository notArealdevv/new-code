
import React, { useState, useEffect } from 'react';
import { Calendar, DollarSign, CheckCircle, XCircle, Users } from 'lucide-react';

export default function HouseRulesApp() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const DashboardPage = () => <div><h1>Dashboard</h1></div>;
  const DishTrackerPage = () => <div><h1>Dish Tracker</h1></div>;
  const SundayResetPage = () => <div><h1>Sunday Reset</h1></div>;
  const RolesPage = () => <div><h1>Roles</h1></div>;
  const WeeklySummaryPage = () => <div><h1>Weekly Summary</h1></div>;

  return (
    <div>
      <nav style={{display:'flex', gap:'20px', background:'#eee', padding:'10px'}}>
        <button onClick={()=>setCurrentPage('dashboard')}>Dashboard</button>
        <button onClick={()=>setCurrentPage('dishes')}>Dishes</button>
        <button onClick={()=>setCurrentPage('sunday')}>Sunday Reset</button>
        <button onClick={()=>setCurrentPage('roles')}>Roles</button>
        <button onClick={()=>setCurrentPage('summary')}>Summary</button>
      </nav>

      <div style={{padding:'20px'}}>
        {currentPage === 'dashboard' && <DashboardPage />}
        {currentPage === 'dishes' && <DishTrackerPage />}
        {currentPage === 'sunday' && <SundayResetPage />}
        {currentPage === 'roles' && <RolesPage />}
        {currentPage === 'summary' && <WeeklySummaryPage />}
      </div>
    </div>
  );
}
