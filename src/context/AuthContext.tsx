import { createContext, use, useContext, useEffect, useState, type ReactNode } from 'react'
import type { User } from '../types/index'
import { authClient } from '../lib/auth';


interface AuthContextType {
  user : User | null;
  isLoading : boolean;
}

const AuthContext = createContext<AuthContextType | null>(null)

export default function AuthProvider({ children }: { children: ReactNode }) {
        const [user, setUser] = useState<any>(null)
        const [isLoading, setIsLoading] = useState(true)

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
            } finally {
                setIsLoading(false)
            }}
            fetchUserFromNeon();
        }, [])
       return <AuthContext.Provider value={{ user, isLoading }}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return { user: context.user, isLoading: context.isLoading };
}