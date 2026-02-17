import React, { useState } from 'react';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

export const ProjectFormView = () => {
    const [formData, setFormData] = useState({
        projectName: '',
        thesisTitle: '',
        startDate: '',
        endDate: ''
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API
        setTimeout(() => {
            setLoading(false);
            setSuccess(true);
            setTimeout(() => setSuccess(false), 3000); // Hide after 3s
        }, 1000);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-slate-900">Research Projects</h1>
                <Button variant="secondary">Back to List</Button>
            </div>

            <Card>
                <CardHeader>
                    <h2 className="text-lg font-medium text-slate-800">New Research Project</h2>
                    <p className="text-sm text-slate-500">Register a new project and assign validity dates.</p>
                </CardHeader>
                <CardBody>
                    {success && (
                        <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded relative" role="alert">
                            <strong className="font-bold">Success!</strong>
                            <span className="block sm:inline"> Project registered successfully.</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
                        <Input
                            label="Project Name *"
                            id="projectName"
                            name="projectName"
                            value={formData.projectName}
                            onChange={handleChange}
                            required
                            placeholder="e.g. Intelligent Systems for..."
                        />

                        <Input
                            label="Thesis Title (Tentative)"
                            id="thesisTitle"
                            name="thesisTitle"
                            value={formData.thesisTitle}
                            onChange={handleChange}
                            placeholder="Optional"
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                label="Start Date *"
                                id="startDate"
                                name="startDate"
                                type="date"
                                value={formData.startDate}
                                onChange={handleChange}
                                required
                            />

                            <Input
                                label="End Date"
                                id="endDate"
                                name="endDate"
                                type="date"
                                value={formData.endDate}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="pt-4 flex items-center space-x-4">
                            <Button type="submit" isLoading={loading}>
                                Save Project
                            </Button>
                            <Button type="button" variant="ghost">Cancel</Button>
                        </div>
                    </form>
                </CardBody>
            </Card>
        </div>
    );
};
