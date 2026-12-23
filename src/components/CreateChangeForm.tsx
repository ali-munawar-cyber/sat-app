import React, { useState } from 'react';
import {
  getStaffUsers,
  createChange,
  getChangeCategories } from
'../data/mockData';
import { User, ChangeCategory } from '../types';
import { toast } from 'sonner';
interface CreateChangeFormProps {
  user: User;
}
export function CreateChangeForm({ user }: CreateChangeFormProps) {
  const staffUsers = getStaffUsers();
  const categories = getChangeCategories();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ChangeCategory>('policy');
  const [effectiveDate, setEffectiveDate] = useState('');
  const [deadline, setDeadline] = useState('');
  const [status, setStatus] = useState<'draft' | 'published'>('draft');
  const [assignedTo, setAssignedTo] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmPublish, setConfirmPublish] = useState(false);
  function toggleStaff(userId: string) {
    setAssignedTo((prev) =>
    prev.includes(userId) ?
    prev.filter((id) => id !== userId) :
    [...prev, userId]
    );
  }
  function validate(): boolean {
    const newErrors: Record<string, string> = {};
    if (!title.trim()) newErrors.title = 'Title is required.';
    if (!description.trim()) newErrors.description = 'Description is required.';
    if (!effectiveDate) newErrors.effectiveDate = 'Effective date is required.';
    if (!deadline) newErrors.deadline = 'Deadline is required.';else
    if (effectiveDate && deadline < effectiveDate)
    newErrors.deadline = 'Deadline must be on or after effective date.';
    if (assignedTo.length === 0)
    newErrors.assignedTo = 'Assign at least one staff member.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }
  function doSubmit() {
    createChange({
      title: title.trim(),
      description: description.trim(),
      category,
      effectiveDate,
      deadline,
      status,
      createdBy: user.id,
      assignedTo
    });
    toast.success(
      status === 'published' ?
      'Change published successfully. Staff can now see it.' :
      'Change saved as draft.'
    );
    setTitle('');
    setDescription('');
    setCategory('policy');
    setEffectiveDate('');
    setDeadline('');
    setStatus('draft');
    setAssignedTo([]);
    setErrors({});
    setConfirmPublish(false);
  }
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    if (status === 'published') {
      setConfirmPublish(true);
      return;
    }
    doSubmit();
  }
  return (
    <div>
      <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">
        Create New Change
      </h2>

      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6 max-w-2xl">
        
        <div className="space-y-5">
          {/* Title */}
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              
              Title
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Updated Leave Policy"
              className={`w-full px-3.5 py-2.5 border rounded-lg text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${errors.title ? 'border-red-400' : 'border-slate-300 dark:border-slate-600'}`} />
            
            {errors.title &&
            <p className="text-xs text-red-500 mt-1">{errors.title}</p>
            }
          </div>

          {/* Category */}
          <div>
            <label
              htmlFor="category"
              className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              
              Category
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value as ChangeCategory)}
              className="w-full px-3.5 py-2.5 border border-slate-300 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors">
              
              {categories.map((cat) =>
              <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              )}
            </select>
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              
              Description
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={5}
              placeholder="Describe the change in detail…"
              className={`w-full px-3.5 py-2.5 border rounded-lg text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none ${errors.description ? 'border-red-400' : 'border-slate-300 dark:border-slate-600'}`} />
            
            {errors.description &&
            <p className="text-xs text-red-500 mt-1">{errors.description}</p>
            }
          </div>

          {/* Dates row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="effectiveDate"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                
                Effective Date
              </label>
              <input
                id="effectiveDate"
                type="date"
                value={effectiveDate}
                onChange={(e) => setEffectiveDate(e.target.value)}
                className={`w-full px-3.5 py-2.5 border rounded-lg text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${errors.effectiveDate ? 'border-red-400' : 'border-slate-300 dark:border-slate-600'}`} />
              
              {errors.effectiveDate &&
              <p className="text-xs text-red-500 mt-1">
                  {errors.effectiveDate}
                </p>
              }
            </div>
            <div>
              <label
                htmlFor="deadline"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                
                Ack. Deadline
              </label>
              <input
                id="deadline"
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className={`w-full px-3.5 py-2.5 border rounded-lg text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${errors.deadline ? 'border-red-400' : 'border-slate-300 dark:border-slate-600'}`} />
              
              {errors.deadline &&
              <p className="text-xs text-red-500 mt-1">{errors.deadline}</p>
              }
            </div>
            <div>
              <label
                htmlFor="status"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                
                Status
              </label>
              <select
                id="status"
                value={status}
                onChange={(e) =>
                setStatus(e.target.value as 'draft' | 'published')
                }
                className="w-full px-3.5 py-2.5 border border-slate-300 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors">
                
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
          </div>

          {/* Assign Staff */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Assign to Staff
            </label>
            {errors.assignedTo &&
            <p className="text-xs text-red-500 mb-2">{errors.assignedTo}</p>
            }
            <div className="border border-slate-200 dark:border-slate-600 rounded-lg divide-y divide-slate-100 dark:divide-slate-700">
              <label className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors bg-slate-50 dark:bg-slate-800/50">
                <input
                  type="checkbox"
                  checked={
                  staffUsers.length > 0 &&
                  assignedTo.length === staffUsers.length
                  }
                  ref={(el) => {
                    if (el)
                    el.indeterminate =
                    assignedTo.length > 0 &&
                    assignedTo.length < staffUsers.length;
                  }}
                  onChange={() => {
                    assignedTo.length === staffUsers.length ?
                    setAssignedTo([]) :
                    setAssignedTo(staffUsers.map((s) => s.id));
                  }}
                  className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                
                <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">
                  Select All{' '}
                  <span className="text-slate-400 font-normal ml-1.5">
                    ({assignedTo.length}/{staffUsers.length})
                  </span>
                </span>
              </label>
              {staffUsers.map((staff) =>
              <label
                key={staff.id}
                className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                
                  <input
                  type="checkbox"
                  checked={assignedTo.includes(staff.id)}
                  onChange={() => toggleStaff(staff.id)}
                  className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                
                  <div>
                    <span className="text-sm text-slate-900 dark:text-white font-medium">
                      {staff.name}
                    </span>
                    <span className="text-sm text-slate-400 ml-2">
                      {staff.email}
                    </span>
                  </div>
                </label>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-700">
          {/* Publish confirmation — positioned right above the button */}
          {confirmPublish &&
          <div className="mb-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg px-4 py-3">
              <p className="text-sm text-blue-700 dark:text-blue-400 font-medium mb-2.5">
                This change will be immediately visible to assigned staff.
                Publish now?
              </p>
              <div className="flex items-center gap-3">
                <button
                type="button"
                onClick={doSubmit}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                
                  Yes, Publish
                </button>
                <button
                type="button"
                onClick={() => setConfirmPublish(false)}
                className="text-sm text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 font-medium transition-colors">
                
                  Cancel
                </button>
              </div>
            </div>
          }

          <button
            type="submit"
            className="bg-slate-800 dark:bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-700 dark:hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-slate-500 dark:focus:ring-blue-500 focus:ring-offset-2 transition-colors">
            
            Create Change
          </button>
        </div>
      </form>
    </div>);

}