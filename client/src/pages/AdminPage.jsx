// Admin Page - Admin dashboard with management tabs
import { useState } from 'react';
import Dashboard from '../components/admin/Dashboard';
import RestaurantManagement from '../components/admin/RestaurantManagement';
import TableManagement from '../components/admin/TableManagement';
import BookingManagement from '../components/admin/BookingManagement';

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', component: Dashboard },
    { id: 'restaurants', label: 'Restaurants', component: RestaurantManagement },
    { id: 'tables', label: 'Tables', component: TableManagement },
    { id: 'bookings', label: 'Bookings', component: BookingManagement }
  ];

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component || Dashboard;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Panel</h1>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-8">
        <nav className="-mb-px flex space-x-8">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div>
        <ActiveComponent />
      </div>
    </div>
  );
};

export default AdminPage;

