import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';

export const LoginView = ({ onLogin }) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            onLogin();
        }, 1500);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <Card className="max-w-md w-full space-y-8 p-10 border-t-4 border-t-brand-600">
                <div className="text-center">
                    <h2 className="mt-2 text-3xl font-bold text-slate-900 tracking-tight">
                        SAPCyTI
                    </h2>
                    <p className="mt-2 text-sm text-slate-600">
                        Sistema de Administración del Posgrado
                    </p>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <Input
                            id="email-address"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            label="Email address"
                            placeholder="admin@uam.mx"
                        />

                        <div className="relative">
                            <Input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                required
                                label="Password"
                                placeholder="••••••••"
                            />
                            <div className="text-right mt-1">
                                <a href="#" className="text-xs text-brand-600 hover:text-brand-500 font-medium">
                                    Forgot password?
                                </a>
                            </div>
                        </div>
                    </div>

                    {error && (
                        <div className="rounded-md bg-red-50 p-4">
                            <div className="flex">
                                <div className="text-sm text-red-700">
                                    {error}
                                </div>
                            </div>
                        </div>
                    )}

                    <div>
                        <Button
                            type="submit"
                            variant="danger"
                            className="w-full flex justify-center"
                            isLoading={loading}
                        >
                            Sign in
                        </Button>
                    </div>
                </form>

                <div className="mt-6">
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-200"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-white text-slate-500">Universidad Autónoma Metropolitana</span>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-white text-slate-500">Unidad Iztapalapa</span>
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    );
};
