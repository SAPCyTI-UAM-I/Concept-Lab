import React, { useState } from 'react';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

export const SeminarPlanningView = () => {
    // Mock weeks for the quarter
    const [weeks, setWeeks] = useState([
        { id: 1, date: '2024-10-04', slots: 0, enabled: false },
        { id: 2, date: '2024-10-11', slots: 2, enabled: true },
        { id: 3, date: '2024-10-18', slots: 2, enabled: true },
        { id: 4, date: '2024-10-25', slots: 0, enabled: false },
        { id: 5, date: '2024-11-01', slots: 3, enabled: true },
    ]);
    const [loading, setLoading] = useState(false);

    const toggleWeek = (id) => {
        setWeeks(weeks.map(w => w.id === id ? { ...w, enabled: !w.enabled } : w));
    };

    const updateSlots = (id, val) => {
        setWeeks(weeks.map(w => w.id === id ? { ...w, slots: parseInt(val) || 0 } : w));
    };

    const handleSave = () => {
        setLoading(true);
        setTimeout(() => setLoading(false), 1000);
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-slate-900">Seminar Planning</h1>

            <Card>
                <CardHeader className="flex justify-between items-center">
                    <div>
                        <h2 className="text-lg font-medium text-slate-800">Quarter 24-O Configuration</h2>
                        <p className="text-sm text-slate-500">Select active weeks and assign speaker slots.</p>
                    </div>
                    <Button onClick={handleSave} isLoading={loading}>Save Plan</Button>
                </CardHeader>
                <CardBody>
                    <div className="overflow-hidden bg-white border border-slate-200 rounded-lg">
                        <table className="min-w-full divide-y divide-slate-200">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider w-24">Active</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Week / Date</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Speaker Slots</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                                {weeks.map((week) => (
                                    <tr key={week.id} className={week.enabled ? 'bg-white' : 'bg-slate-50'}>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <input
                                                type="checkbox"
                                                checked={week.enabled}
                                                onChange={() => toggleWeek(week.id)}
                                                className="h-4 w-4 text-brand-600 focus:ring-brand-500 border-slate-300 rounded cursor-pointer"
                                            />
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                                            Week {week.id} - {week.date}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <input
                                                type="number"
                                                min="0"
                                                max="5"
                                                value={week.slots}
                                                onChange={(e) => updateSlots(week.id, e.target.value)}
                                                disabled={!week.enabled}
                                                className="w-20 px-2 py-1 text-sm border border-slate-300 rounded focus:ring-brand-500 focus:border-brand-500 disabled:bg-slate-100"
                                            />
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {week.enabled ? (
                                                <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                                    Scheduled
                                                </span>
                                            ) : (
                                                <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-slate-100 text-slate-500">
                                                    No Seminar
                                                </span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardBody>
            </Card>
        </div>
    );
};
