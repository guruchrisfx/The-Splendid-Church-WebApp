import React, { useState } from 'react';
import { EVENTS, SERMONS } from '../constants';

export const Admin: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'events' | 'sermons'>('overview');

  const StatCard = ({ title, value, icon, color }: any) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-500 text-sm font-medium mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-gray-800">{value}</h3>
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <span className="material-symbols-outlined text-white">{icon}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-dark-900 text-white hidden md:block">
        <div className="p-6">
          <h2 className="text-xl font-serif font-bold tracking-wide">TSC ADMIN</h2>
        </div>
        <nav className="mt-6 px-4 space-y-2">
          {[
            { id: 'overview', label: 'Overview', icon: 'dashboard' },
            { id: 'events', label: 'Events', icon: 'calendar_month' },
            { id: 'sermons', label: 'Sermons', icon: 'mic' },
            { id: 'members', label: 'Members', icon: 'group' },
            { id: 'giving', label: 'Giving', icon: 'payments' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                activeTab === item.id ? 'bg-primary-700 text-white' : 'text-gray-400 hover:bg-dark-800 hover:text-white'
              }`}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        <header className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800 capitalize">{activeTab}</h1>
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-400 hover:text-primary-600"><span className="material-symbols-outlined">notifications</span></button>
            <div className="h-8 w-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-bold border border-primary-300">
              A
            </div>
          </div>
        </header>

        <div className="p-8">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard title="Total Members" value="1,245" icon="group" color="bg-primary-500" />
                <StatCard title="Weekly Attendance" value="850" icon="church" color="bg-secondary-500" />
                <StatCard title="Giving (Mo)" value="$42.5k" icon="attach_money" color="bg-green-500" />
                <StatCard title="New Visitors" value="24" icon="person_add" color="bg-accent-500" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Recent Donations</h3>
                  <div className="space-y-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors border-b border-gray-50 last:border-0">
                        <div className="flex items-center space-x-3">
                          <div className="h-10 w-10 bg-gray-200 rounded-full"></div>
                          <div>
                            <p className="font-semibold text-gray-800">Anonymous Donor</p>
                            <p className="text-xs text-gray-500">2 hours ago</p>
                          </div>
                        </div>
                        <span className="font-bold text-green-600">+$250.00</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Upcoming Events</h3>
                  <div className="space-y-4">
                    {EVENTS.slice(0, 3).map((event) => (
                      <div key={event.id} className="flex items-start space-x-4">
                        <div className="h-16 w-16 bg-gray-100 rounded-lg flex flex-col items-center justify-center text-primary-700 font-bold border border-primary-200">
                          <span className="text-xs uppercase">{new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}</span>
                          <span className="text-xl">{new Date(event.date).getDate()}</span>
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-800">{event.title}</h4>
                          <p className="text-sm text-gray-500">{event.time} • {event.location}</p>
                          <span className="inline-block mt-2 px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md">{event.category}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'sermons' && (
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h3 className="text-lg font-bold text-gray-800">Sermon Library</h3>
                <button className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary-700">Add New Sermon</button>
              </div>
              <table className="w-full">
                <thead className="bg-gray-50 text-gray-500 text-sm text-left">
                  <tr>
                    <th className="px-6 py-4 font-medium">Title</th>
                    <th className="px-6 py-4 font-medium">Speaker</th>
                    <th className="px-6 py-4 font-medium">Series</th>
                    <th className="px-6 py-4 font-medium">Date</th>
                    <th className="px-6 py-4 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {SERMONS.map((sermon) => (
                    <tr key={sermon.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <img src={sermon.thumbnail} className="h-10 w-16 object-cover rounded" alt="" />
                          <span className="font-medium text-gray-900">{sermon.title}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-600">{sermon.speaker}</td>
                      <td className="px-6 py-4"><span className="px-2 py-1 bg-primary-50 text-primary-700 rounded text-xs font-semibold">{sermon.series}</span></td>
                      <td className="px-6 py-4 text-gray-500 text-sm">{sermon.date}</td>
                      <td className="px-6 py-4">
                        <button className="text-gray-400 hover:text-primary-600"><span className="material-symbols-outlined">edit</span></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
