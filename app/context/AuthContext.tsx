'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { toast } from 'sonner';

interface AuthContextType {
    isSignedIn: boolean;
    signIn: () => void;
    signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [isSignedIn, setIsSignedIn] = useState(false);

    const signIn = () => {
        setIsSignedIn(true);
        toast.success('Signed in Successfully');
    };

    const signOut = () => {
        setIsSignedIn(false);
        toast.success('Signed out');
    };

    return (
        <AuthContext.Provider value={{ isSignedIn, signIn, signOut }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
