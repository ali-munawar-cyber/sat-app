import React, { useMemo, useState, Fragment } from 'react';
import { getUsers, createUser, deleteUser, updateUser } from '../data/mockData';
import { User, Role } from '../types';
import {
  CheckCircle2Icon,
  AlertCircleIcon,
  UserPlusIcon,
  ShieldIcon,
  UserIcon,
  EyeIcon,
  Trash2Icon,
  PencilIcon,
  ChevronUpIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon } from
'lucide-react';
import { toast } from 'sonner';
interface UserManagementProps {
  user: User;
}
type SortField = 'name' | 'email' | 'role';
type SortDir = 'asc' | 'desc';
const PAGE_SIZE = 10;
export function UserManagement({ user }: UserManagementProps) {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('staff');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [, setForceUpdate] = useState(0);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  // Edit state
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editPassword, setEditPassword] = useState('');
  const [editRole, setEditRole] = useState<Role>('staff');
  const [editErrors, setEditErrors] = useState<Record<string, string>>({});
  // Sort + pagination
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortDir, setSortDir] = useState<SortDir>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const allUsers = getUsers();
  const processedUsers = useMemo(() => {
    const sorted = [...allUsers].sort((a, b) => {
      let cmp = 0;
      switch (sortField) {
        case 'name':
          cmp = a.name.localeCompare(b.name);
          break;
        case 'email':
          cmp = a.email.localeCompare(b.email);
          break;
        case 'role':
          cmp = a.role.localeCompare(b.role);
          break;
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return sorted;
  }, [allUsers, sortField, sortDir]);
  const totalPages = Math.max(1, Math.ceil(processedUsers.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const pagedUsers = processedUsers.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );
  function handleSort(field: SortField) {
    if (sortField === field) setSortDir((d) => d === 'asc' ? 'desc' : 'asc');else
    {
      setSortField(field);
      setSortDir('asc');
    }
    setCurrentPage(1);
  }
  function SortIcon({ field }: {field: SortField;}) {
    if (sortField !== field)
    return (
      <ChevronUpIcon className="w-3 h-3 text-slate-300 dark:text-slate-600" />);

    return sortDir === 'asc' ?
    <ChevronUpIcon className="w-3 h-3 text-blue-500" /> :

    <ChevronDownIcon className="w-3 h-3 text-blue-500" />;

  }
  function validate(): boolean {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'Name is required.';
    if (!email.trim()) newErrors.email = 'Email is required.';else
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
    newErrors.email = 'Enter a valid email address.';
    if (!password.trim()) newErrors.password = 'Password is required.';else
    if (password.trim().length < 6)
    newErrors.password = 'Password must be at least 6 characters.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    const result = createUser({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: password.trim(),
      role
    });
    if ('error' in result) {
      setErrors({
        email: result.error
      });
      return;
    }
    setName('');
    setEmail('');
    setPassword('');
    setRole('staff');
    setErrors({});
    setShowForm(false);
    toast.success(`${result.name} has been added as ${result.role}.`);
    setForceUpdate((n) => n + 1);
  }
  function handleDeleteUser(userId: string) {
    const targetUser = allUsers.find((u) => u.id === userId);
    const result = deleteUser(userId, user.id);
    if ('error' in result) {
      toast.error(result.error);
      return;
    }
    toast.success(`${targetUser?.name ?? 'User'} has been deleted.`);
    setConfirmDeleteId(null);
    setForceUpdate((n) => n + 1);
  }
  function startEdit(u: User) {
    setEditingUserId(u.id);
    setEditName(u.name);
    setEditEmail(u.email);
    setEditPassword(u.password);
    setEditRole(u.role);
    setEditErrors({});
  }
  function cancelEdit() {
    setEditingUserId(null);
    setEditErrors({});
  }
  function saveEdit() {
    if (!editingUserId) return;
    const errs: Record<string, string> = {};
    if (!editName.trim()) errs.name = 'Name is required.';
    if (!editEmail.trim()) errs.email = 'Email is required.';else
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(editEmail.trim()))
    errs.email = 'Enter a valid email.';
    if (!editPassword.trim()) errs.password = 'Password is required.';else
    if (editPassword.trim().length < 6) errs.password = 'Min 6 characters.';
    if (Object.keys(errs).length > 0) {
      setEditErrors(errs);
      return;
    }
    const result = updateUser(
      editingUserId,
      {
        name: editName.trim(),
        email: editEmail.trim().toLowerCase(),
        password: editPassword.trim(),
        role: editRole
      },
      user.id
    );
    if ('error' in result) {
      toast.error(result.error);
      return;
    }
    toast.success(`${result.user.name} updated successfully.`);
    setEditingUserId(null);
    setEditErrors({});
    setForceUpdate((n) => n + 1);
  }
  function getRoleBadge(r: Role) {
    switch (r) {
      case 'manager':
        return (
          <span className="inline-flex items-center gap-1.5 text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 px-2.5 py-1 rounded-full text-xs font-medium">
            <ShieldIcon className="w-3.5 h-3.5" /> Manager
          </span>);

      case 'staff':
        return (
          <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 px-2.5 py-1 rounded-full text-xs font-medium">
            <UserIcon className="w-3.5 h-3.5" /> Staff
          </span>);

      case 'auditor':
        return (
          <span className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 px-2.5 py-1 rounded-full text-xs font-medium">
            <EyeIcon className="w-3.5 h-3.5" /> Auditor
          </span>);

    }
  }
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
          User Management
        </h2>
        {!showForm &&
        <button
          onClick={() => setShowForm(true)}
          className="inline-flex items-center gap-2 bg-slate-800 dark:bg-blue-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-700 dark:hover:bg-blue-700 transition-colors">
          
            <UserPlusIcon className="w-4 h-4" /> Add User
          </button>
        }
      </div>

      {/* Add User Form */}
      {showForm &&
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6 mb-6 max-w-xl">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">
            Create New User
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
              htmlFor="userName"
              className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              
                Full Name
              </label>
              <input
              id="userName"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. John Smith"
              className={`w-full px-3.5 py-2.5 border rounded-lg text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${errors.name ? 'border-red-400' : 'border-slate-300 dark:border-slate-600'}`} />
            
              {errors.name &&
            <p className="text-xs text-red-500 mt-1">{errors.name}</p>
            }
            </div>
            <div>
              <label
              htmlFor="userEmail"
              className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              
                Email Address
              </label>
              <input
              id="userEmail"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. john@company.com"
              className={`w-full px-3.5 py-2.5 border rounded-lg text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${errors.email ? 'border-red-400' : 'border-slate-300 dark:border-slate-600'}`} />
            
              {errors.email &&
            <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                  <AlertCircleIcon className="w-3.5 h-3.5" />
                  {errors.email}
                </p>
            }
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                htmlFor="userPassword"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                
                  Password
                </label>
                <input
                id="userPassword"
                type="text"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 6 characters"
                className={`w-full px-3.5 py-2.5 border rounded-lg text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${errors.password ? 'border-red-400' : 'border-slate-300 dark:border-slate-600'}`} />
              
                {errors.password &&
              <p className="text-xs text-red-500 mt-1">{errors.password}</p>
              }
              </div>
              <div>
                <label
                htmlFor="userRole"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                
                  Role
                </label>
                <select
                id="userRole"
                value={role}
                onChange={(e) => setRole(e.target.value as Role)}
                className="w-full px-3.5 py-2.5 border border-slate-300 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors">
                
                  <option value="staff">Staff</option>
                  <option value="manager">Manager</option>
                  <option value="auditor">Auditor</option>
                </select>
              </div>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <button
              type="submit"
              className="bg-slate-800 dark:bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-700 dark:hover:bg-blue-700 transition-colors">
              
                Create User
              </button>
              <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setErrors({});
                setName('');
                setEmail('');
                setPassword('');
                setRole('staff');
              }}
              className="text-sm text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 font-medium transition-colors">
              
                Cancel
              </button>
            </div>
          </form>
        </div>
      }

      {/* Users Table */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-700">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
            All Users ({allUsers.length})
          </h3>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
              <th
                className="text-left px-5 py-3 font-medium text-slate-600 dark:text-slate-400 cursor-pointer select-none"
                onClick={() => handleSort('name')}>
                
                <span className="inline-flex items-center gap-1">
                  Name <SortIcon field="name" />
                </span>
              </th>
              <th
                className="text-left px-5 py-3 font-medium text-slate-600 dark:text-slate-400 cursor-pointer select-none"
                onClick={() => handleSort('email')}>
                
                <span className="inline-flex items-center gap-1">
                  Email <SortIcon field="email" />
                </span>
              </th>
              <th
                className="text-left px-5 py-3 font-medium text-slate-600 dark:text-slate-400 cursor-pointer select-none"
                onClick={() => handleSort('role')}>
                
                <span className="inline-flex items-center gap-1">
                  Role <SortIcon field="role" />
                </span>
              </th>
              <th className="text-left px-5 py-3 font-medium text-slate-600 dark:text-slate-400">
                Password
              </th>
              <th className="text-right px-5 py-3 font-medium text-slate-600 dark:text-slate-400">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {pagedUsers.map((u) =>
            <Fragment key={u.id}>
                <tr className="border-b border-slate-100 dark:border-slate-700 last:border-0">
                  <td className="px-5 py-3.5 text-slate-900 dark:text-white font-medium">
                    {u.name}
                  </td>
                  <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400">
                    {u.email}
                  </td>
                  <td className="px-5 py-3.5">{getRoleBadge(u.role)}</td>
                  <td className="px-5 py-3.5">
                    <code className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded">
                      {u.password}
                    </code>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    {u.id === user.id ?
                  <span className="text-xs text-slate-400 italic">You</span> :
                  confirmDeleteId === u.id ?
                  <div className="inline-flex items-center gap-2">
                        <button
                      onClick={() => handleDeleteUser(u.id)}
                      className="text-xs font-medium text-red-600 dark:text-red-400 hover:text-red-700 transition-colors">
                      
                          Confirm
                        </button>
                        <button
                      onClick={() => setConfirmDeleteId(null)}
                      className="text-xs font-medium text-slate-500 hover:text-slate-700 transition-colors">
                      
                          Cancel
                        </button>
                      </div> :

                  <div className="inline-flex items-center gap-1">
                        <button
                      onClick={() => startEdit(u)}
                      className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors p-1"
                      aria-label={`Edit ${u.name}`}>
                      
                          <PencilIcon className="w-4 h-4" />
                        </button>
                        <button
                      onClick={() => setConfirmDeleteId(u.id)}
                      className="text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors p-1"
                      aria-label={`Delete ${u.name}`}>
                      
                          <Trash2Icon className="w-4 h-4" />
                        </button>
                      </div>
                  }
                  </td>
                </tr>
                {/* Inline edit form */}
                {editingUserId === u.id &&
              <tr className="border-b border-slate-100 dark:border-slate-700">
                    <td
                  colSpan={5}
                  className="px-5 py-4 bg-slate-50 dark:bg-slate-800/80">
                  
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 max-w-3xl">
                        <div>
                          <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                            Name
                          </label>
                          <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className={`w-full px-3 py-2 border rounded-lg text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${editErrors.name ? 'border-red-400' : 'border-slate-300 dark:border-slate-600'}`} />
                      
                          {editErrors.name &&
                      <p className="text-xs text-red-500 mt-0.5">
                              {editErrors.name}
                            </p>
                      }
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                            Email
                          </label>
                          <input
                        type="email"
                        value={editEmail}
                        onChange={(e) => setEditEmail(e.target.value)}
                        className={`w-full px-3 py-2 border rounded-lg text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${editErrors.email ? 'border-red-400' : 'border-slate-300 dark:border-slate-600'}`} />
                      
                          {editErrors.email &&
                      <p className="text-xs text-red-500 mt-0.5">
                              {editErrors.email}
                            </p>
                      }
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                            Password
                          </label>
                          <input
                        type="text"
                        value={editPassword}
                        onChange={(e) => setEditPassword(e.target.value)}
                        className={`w-full px-3 py-2 border rounded-lg text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${editErrors.password ? 'border-red-400' : 'border-slate-300 dark:border-slate-600'}`} />
                      
                          {editErrors.password &&
                      <p className="text-xs text-red-500 mt-0.5">
                              {editErrors.password}
                            </p>
                      }
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                            Role
                          </label>
                          <select
                        value={editRole}
                        onChange={(e) =>
                        setEditRole(e.target.value as Role)
                        }
                        className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors">
                        
                            <option value="staff">Staff</option>
                            <option value="manager">Manager</option>
                            <option value="auditor">Auditor</option>
                          </select>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 mt-3">
                        <button
                      onClick={saveEdit}
                      className="bg-slate-800 dark:bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-medium hover:bg-slate-700 dark:hover:bg-blue-700 transition-colors">
                      
                          Save
                        </button>
                        <button
                      onClick={cancelEdit}
                      className="text-xs text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 font-medium transition-colors">
                      
                          Cancel
                        </button>
                      </div>
                    </td>
                  </tr>
              }
              </Fragment>
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 &&
      <div className="flex items-center justify-between mt-4 px-1">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Page {safePage} of {totalPages}
          </p>
          <div className="flex items-center gap-1">
            <button
            onClick={() => setCurrentPage(Math.max(1, safePage - 1))}
            disabled={safePage <= 1}
            className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
            
              <ChevronLeftIcon className="w-4 h-4" />
            </button>
            {Array.from(
            {
              length: totalPages
            },
            (_, i) => i + 1
          ).map((p) =>
          <button
            key={p}
            onClick={() => setCurrentPage(p)}
            className={`w-8 h-8 rounded-lg text-xs font-medium transition-colors ${p === safePage ? 'bg-slate-800 dark:bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'}`}>
            
                {p}
              </button>
          )}
            <button
            onClick={() => setCurrentPage(Math.min(totalPages, safePage + 1))}
            disabled={safePage >= totalPages}
            className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
            
              <ChevronRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      }
    </div>);

}