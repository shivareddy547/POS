import React, { useState } from 'react';
import { FaCog, FaSave, FaUndo, FaBell, FaTable, FaUsers, FaClock, FaPalette } from 'react-icons/fa';

interface TableSettings {
  autoAssignTables: boolean;
  defaultTableCapacity: number;
  reservationTimeSlots: number; // minutes per slot
  maxPartySize: number;
  allowWalkIns: boolean;
  notifyStaffOnReservation: boolean;
  tableColorScheme: string;
  enableWaitlist: boolean;
  waitlistNotificationInterval: number;
}

const TableManagementSettings: React.FC = () => {
  const [settings, setSettings] = useState<TableSettings>({
    autoAssignTables: true,
    defaultTableCapacity: 4,
    reservationTimeSlots: 30,
    maxPartySize: 12,
    allowWalkIns: true,
    notifyStaffOnReservation: true,
    tableColorScheme: 'blue',
    enableWaitlist: true,
    waitlistNotificationInterval: 15
  });

  const [originalSettings] = useState<TableSettings>({ ...settings });
  const [hasChanges, setHasChanges] = useState(false);

  const handleSettingChange = (key: keyof TableSettings, value: any) => {
    setSettings({ ...settings, [key]: value });
    setHasChanges(true);
  };

  const handleSaveSettings = () => {
    // In a real app, this would save to an API
    console.log('Saving settings:', settings);
    setHasChanges(false);
    alert('Settings saved successfully!');
  };

  const handleResetSettings = () => {
    setSettings({ ...originalSettings });
    setHasChanges(false);
  };

  const colorSchemes = [
    { value: 'blue', label: 'Blue Theme', preview: 'bg-blue-500' },
    { value: 'green', label: 'Green Theme', preview: 'bg-green-500' },
    { value: 'purple', label: 'Purple Theme', preview: 'bg-purple-500' },
    { value: 'orange', label: 'Orange Theme', preview: 'bg-orange-500' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800">Table Management Settings</h2>
        <div className="flex space-x-3">
          {hasChanges && (
            <button
              onClick={handleResetSettings}
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-lg flex items-center"
            >
              <FaUndo className="mr-2" /> Reset Changes
            </button>
          )}
          <button
            onClick={handleSaveSettings}
            className={`px-4 py-2 rounded-lg flex items-center ${
              hasChanges
                ? 'bg-blue-500 hover:bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
            disabled={!hasChanges}
          >
            <FaSave className="mr-2" /> Save Settings
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center">
              <FaTable className="mr-2" /> Table Configuration
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <label className="font-medium text-gray-700">Auto-assign tables to reservations</label>
                  <p className="text-sm text-gray-500">Automatically assign available tables when reservations are made</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.autoAssignTables}
                    onChange={(e) => handleSettingChange('autoAssignTables', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                </label>
              </div>

              <div>
                <label className="block font-medium text-gray-700 mb-2">Default Table Capacity</label>
                <div className="flex items-center">
                  <FaUsers className="mr-3 text-gray-500" />
                  <input
                    type="range"
                    min="2"
                    max="10"
                    value={settings.defaultTableCapacity}
                    onChange={(e) => handleSettingChange('defaultTableCapacity', parseInt(e.target.value))}
                    className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="ml-3 font-bold text-blue-600">{settings.defaultTableCapacity} people</span>
                </div>
              </div>

              <div>
                <label className="block font-medium text-gray-700 mb-2">Maximum Party Size Allowed</label>
                <select
                  value={settings.maxPartySize}
                  onChange={(e) => handleSettingChange('maxPartySize', parseInt(e.target.value))}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                >
                  {[4, 6, 8, 10, 12, 15, 20].map(size => (
                    <option key={size} value={size}>{size} people</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center">
              <FaClock className="mr-2" /> Reservation Settings
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <label className="font-medium text-gray-700">Allow walk-in customers</label>
                  <p className="text-sm text-gray-500">Accept customers without reservations</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.allowWalkIns}
                    onChange={(e) => handleSettingChange('allowWalkIns', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                </label>
              </div>

              <div>
                <label className="block font-medium text-gray-700 mb-2">Reservation Time Slots</label>
                <div className="flex items-center">
                  <FaClock className="mr-3 text-gray-500" />
                  <select
                    value={settings.reservationTimeSlots}
                    onChange={(e) => handleSettingChange('reservationTimeSlots', parseInt(e.target.value))}
                    className="w-full p-2 border border-gray-300 rounded-lg"
                  >
                    <option value="15">15 minutes</option>
                    <option value="30">30 minutes</option>
                    <option value="45">45 minutes</option>
                    <option value="60">60 minutes</option>
                  </select>
                </div>
                <p className="text-sm text-gray-500 mt-1">Time interval between reservations</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center">
              <FaBell className="mr-2" /> Notifications & Alerts
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <label className="font-medium text-gray-700">Notify staff on new reservations</label>
                  <p className="text-sm text-gray-500">Send alerts when reservations are made</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.notifyStaffOnReservation}
                    onChange={(e) => handleSettingChange('notifyStaffOnReservation', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <label className="font-medium text-gray-700">Enable waitlist</label>
                  <p className="text-sm text-gray-500">Allow customers to join waitlist when no tables available</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.enableWaitlist}
                    onChange={(e) => handleSettingChange('enableWaitlist', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                </label>
              </div>

              {settings.enableWaitlist && (
                <div>
                  <label className="block font-medium text-gray-700 mb-2">Waitlist Notification Interval</label>
                  <div className="flex items-center">
                    <FaBell className="mr-3 text-gray-500" />
                    <select
                      value={settings.waitlistNotificationInterval}
                      onChange={(e) => handleSettingChange('waitlistNotificationInterval', parseInt(e.target.value))}
                      className="w-full p-2 border border-gray-300 rounded-lg"
                    >
                      <option value="5">Every 5 minutes</option>
                      <option value="10">Every 10 minutes</option>
                      <option value="15">Every 15 minutes</option>
                      <option value="30">Every 30 minutes</option>
                    </select>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">How often to notify waiting customers</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center">
              <FaPalette className="mr-2" /> Display Settings
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block font-medium text-gray-700 mb-3">Table Color Scheme</label>
                <div className="grid grid-cols-2 gap-3">
                  {colorSchemes.map(scheme => (
                    <button
                      key={scheme.value}
                      onClick={() => handleSettingChange('tableColorScheme', scheme.value)}
                      className={`p-3 rounded-lg border-2 flex items-center ${
                        settings.tableColorScheme === scheme.value
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className={`w-8 h-8 ${scheme.preview} rounded mr-3`}></div>
                      <span className="font-medium">{scheme.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-bold text-blue-800 mb-2">Current Settings Preview</h4>
            <div className="text-sm text-blue-700 space-y-1">
              <p>• Auto-assign tables: <strong>{settings.autoAssignTables ? 'Enabled' : 'Disabled'}</strong></p>
              <p>• Default capacity: <strong>{settings.defaultTableCapacity} people</strong></p>
              <p>• Walk-ins: <strong>{settings.allowWalkIns ? 'Allowed' : 'Not allowed'}</strong></p>
              <p>• Waitlist: <strong>{settings.enableWaitlist ? 'Enabled' : 'Disabled'}</strong></p>
              <p>• Color scheme: <strong>{colorSchemes.find(c => c.value === settings.tableColorScheme)?.label}</strong></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TableManagementSettings;
