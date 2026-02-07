
import React, { useState } from 'react';
import { Users, UserPlus, Shield, CheckCircle2, Lock } from 'lucide-react';
import { User, AppView } from '../types';
import { MENU_ITEMS } from '../constants';

interface Props {
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
}

const UserManagementView: React.FC<Props> = ({ users, setUsers }) => {
  const [formData, setFormData] = useState<Partial<User>>({
    username: '',
    email: '',
    role: 'Staff',
    allowedMenus: []
  });

  const toggleMenu = (menuId: AppView) => {
    const current = formData.allowedMenus || [];
    if (current.includes(menuId)) {
      setFormData({ ...formData, allowedMenus: current.filter(i => i !== menuId) });
    } else {
      setFormData({ ...formData, allowedMenus: [...current, menuId] });
    }
  };

  const addUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.username || !formData.email) return;
    const newUser: User = {
      ...formData as User,
      id: Date.now().toString()
    };
    setUsers(prev => [newUser, ...prev]);
    setFormData({ username: '', email: '', role: 'Staff', allowedMenus: [] });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1">
        <form onSubmit={addUser} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 space-y-4">
          <div className="flex items-center space-x-2 text-indigo-600 mb-4">
            <UserPlus size={24} />
            <h3 className="text-xl font-bold">Add New User</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Full Name</label>
              <input 
                placeholder="John Doe"
                value={formData.username}
                onChange={e => setFormData({...formData, username: e.target.value})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-indigo-100"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Email ID</label>
              <input 
                type="email"
                placeholder="john@company.com"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-indigo-100"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Role Title</label>
              <select 
                value={formData.role}
                onChange={e => setFormData({...formData, role: e.target.value})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none"
              >
                <option value="Manager">Manager</option>
                <option value="Operator">Operator</option>
                <option value="Accountant">Accountant</option>
                <option value="Staff">Staff</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-3">Module Permissions</label>
              <div className="grid grid-cols-2 gap-2">
                {MENU_ITEMS.map(item => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleMenu(item.id)}
                    className={`flex items-center space-x-2 p-2 rounded-lg text-xs font-medium border transition-all ${
                      formData.allowedMenus?.includes(item.id)
                      ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                      : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200'
                    }`}
                  >
                    {formData.allowedMenus?.includes(item.id) ? <CheckCircle2 size={12} /> : <div className="w-3" />}
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center justify-center"
            >
              <Lock size={18} className="mr-2" />
              Create Secure Profile
            </button>
          </div>
        </form>
      </div>

      <div className="lg:col-span-2">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 min-h-full">
           <div className="flex items-center justify-between mb-8">
             <div className="flex items-center space-x-3">
               <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600">
                 <Users size={20} />
               </div>
               <h3 className="text-xl font-bold text-slate-800">Team Directory</h3>
             </div>
             <span className="text-xs font-bold text-slate-400 uppercase">{users.length} Active Profiles</span>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             {users.map(user => (
               <div key={user.id} className="p-5 bg-slate-50 rounded-2xl border border-slate-50 hover:bg-white hover:border-indigo-100 transition-all group relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-24 h-24 -mr-12 -mt-12 bg-indigo-500/5 rounded-full" />
                 
                 <div className="flex items-start justify-between relative z-10">
                   <div className="flex items-center space-x-4">
                     <div className="w-12 h-12 rounded-full bg-white border-2 border-indigo-100 flex items-center justify-center text-indigo-600 font-bold shadow-sm">
                       {user.username.charAt(0)}
                     </div>
                     <div>
                       <h4 className="font-bold text-slate-800">{user.username}</h4>
                       <p className="text-xs text-slate-400">{user.email}</p>
                     </div>
                   </div>
                   <div className="px-2 py-1 bg-white rounded-lg border border-slate-100 text-[10px] font-bold text-slate-500 flex items-center">
                     <Shield size={10} className="mr-1 text-indigo-500" /> {user.role}
                   </div>
                 </div>

                 <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap gap-1">
                    {user.allowedMenus.map(menu => (
                      <span key={menu} className="text-[9px] px-1.5 py-0.5 bg-indigo-100/50 text-indigo-600 rounded-md font-medium">{menu.replace('_', ' ')}</span>
                    ))}
                 </div>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default UserManagementView;
