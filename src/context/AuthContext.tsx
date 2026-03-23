import { createContext, use, useContext, useEffect, useState, type ReactNode } from 'react'
import type { User } from '../types/index'
import { authClient } from '../lib/auth';


interface AuthContextType {
  user : User | null;
}

const AuthContext = createContext<AuthContextType | null>(null)

export default function AuthProvider({ children }: { children: ReactNode }) {
        const [user, setUser] = useState<any>(null)

        useEffect(() => {
            const fetchUserFromNeon = async () => {
                try {
                const response = await authClient.getSession()
                if (response && response.data?.user){
                    const user = response.data.user
                    setUser({
                        ...user,
                        createdAt: user.createdAt instanceof Date ? user.createdAt.toISOString() : user.createdAt,
                    })
                }
                else {                   
                     setUser(null)
                }
            } catch (error) {
                console.error('Error fetching user from Neon:', error)
                setUser(null)
            }}
            fetchUserFromNeon();
        }, [])
       return <AuthContext.Provider value={{ user }}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context.user;
}