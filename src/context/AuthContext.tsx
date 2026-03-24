import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import type { TrainingPlan, User, UserProfile } from '../types/index'
import { authClient } from '../lib/auth';
import { api } from '../lib/api';



interface AuthContextType {
  user : User | null;
  isLoading : boolean;
  plan : TrainingPlan | null;
  saveProfile : (profile : Omit<UserProfile, 'userId' | 'updatedAt'>) => Promise<void>;
  generatePlan : () => Promise<void>;
  refreshData : () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null)

export default function AuthProvider({ children }: { children: ReactNode }) {
        const [user, setUser] = useState<any>(null)
        const [isLoading, setIsLoading] = useState(true)
        const isRefreshing = useRef(false);
        const [plan, setPlan] = useState<TrainingPlan | null>(null)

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

        useEffect(() => {
            if (!isLoading){
                if (user?.id){
                    refreshData();
                }
            }else {
                setPlan(null);
            }
            setIsLoading(false);
        },  [user?.id, isLoading]);


        async function saveProfile ( profile : Omit<UserProfile, 'userId' | 'updatedAt'>) {
            if (!user){
                throw new Error("User must be authenticated to save Profile")
            }

            await api.saveProfile(user.id, profile)
            await refreshData();
        }

        async function generatePlan() {
            if (!user){
                throw new Error("User must be authenticated to generate plan")
            }
            console.log("Generating plan for user:", user.id);
            await api.generatePlan(user.id)
            console.log("Plan generated, refreshing data");
            await refreshData();
            console.log("Data refreshed");
        }

        // refreshData memoize
        const refreshData = useCallback( async () => {
                if (!user || isRefreshing.current) return;
                isRefreshing.current = true;
                try {
                    //const profile 

                    const planData = await api.getCurrentPlan(user.id);
                    if (planData) {
                        setPlan({
                            id: planData.id,
                            userId: planData.userId,
                            version: planData.version,
                            createdAt: planData.createdAt,
                            ...planData.planJson,
                        });
                    } else {
                        setPlan(null);
                    }
                } catch (err) {
                    console.error("Error refreshing user data:", err);
                } finally {
                    isRefreshing.current = false;
                }
            }, [user?.id]);

       return <AuthContext.Provider value={{ user, plan, isLoading, saveProfile , generatePlan, refreshData }}>{children}</AuthContext.Provider>
}


export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return { user: context.user, plan:context.plan, isLoading: context.isLoading, saveProfile : context.saveProfile, generatePlan: context.generatePlan, refreshData: context.refreshData };
}