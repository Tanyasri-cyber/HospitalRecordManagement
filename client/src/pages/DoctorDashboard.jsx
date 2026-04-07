import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';

// Sub-pages
import DoctorOverview from './DoctorOverview';
import DoctorRecords from './DoctorRecords';
import DoctorSettings from './DoctorSettings';

const DoctorDashboard = () => {
    return (
        <DashboardLayout>
            <Routes>
                <Route index element={<DoctorOverview />} />
                <Route path="records" element={<DoctorRecords />} />
                <Route path="settings" element={<DoctorSettings />} />
                {/* Fallback to Overview */}
                <Route path="*" element={<Navigate to="/doctor" replace />} />
            </Routes>
        </DashboardLayout>
    );
};

export default DoctorDashboard;
