import { createContext, use, useContext, useEffect, useState, type ReactNode } from 'react'
import type { User, UserProfile } from '../types/index'
import { authClient } from '../lib/auth';
import { api } from '../lib/api';


interface AuthContextType {
  user : User | null;
  isLoading : boolean;
  saveProfile : (profile : Omit<UserProfile, 'userId' | 'updatedAt'>) => Promise<void>;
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
                    setUser( user )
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


        async function saveProfile ( profile : Omit<UserProfile, 'userId' | 'updatedAt'>) {
            if (!user){
                throw new Error("User must be authenticated to save Profile")
            }

            await api.saveProfile(user.id, profile)
        }

       return <AuthContext.Provider value={{ user, isLoading, saveProfile }}>{children}</AuthContext.Provider>
}


export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return { user: context.user, isLoading: context.isLoading, saveProfile : context.saveProfile };
}