import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';

// Sub-pages
import PatientOverview from './PatientOverview';
import PatientRecords from './PatientRecords';
import PatientSharing from './PatientSharing';
import PatientProfile from './PatientProfile';
import PatientSettings from './PatientSettings';

const PatientDashboard = () => {
    return (
        <DashboardLayout>
            <Routes>
                <Route index element={<PatientOverview />} />
                <Route path="records" element={<PatientRecords />} />
                <Route path="sharing" element={<PatientSharing />} />
                <Route path="profile" element={<PatientProfile />} />
                <Route path="settings" element={<PatientSettings />} />
                {/* Fallback to Overview */}
                <Route path="*" element={<Navigate to="/patient" replace />} />
            </Routes>
        </DashboardLayout>
    );
};

export default PatientDashboard;
