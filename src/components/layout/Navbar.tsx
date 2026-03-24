import { Dumbbell,} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'
import { useAuth } from '../../context/AuthContext';
import { UserButton } from '@neondatabase/neon-js/auth/react';



const Navbar = () => {
  const user = useAuth();
  return (
    <header className='sticky top-0 right-0 left-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-background)]/80 backdrop-blur-md'>
      <div className='max-w-6xl mx-auto px-6 h-16 flex items-center justify-between '>
        <Link to="/" className='flex items-center gap-2 font-bold text-lg text-[var(--color-foreground)]'>
          <Dumbbell className='w-6 h-6 text-[var(--color-accent)]' />
          <span>Gym Planer AI</span>
        </Link>

        <nav className='flex items-center gap-5 '>
          {user ? (
            <>
              <Link to="/profile" >
                  <Button size="sm" variant='ghost'> My Plan </Button>
              </Link>
              <UserButton className='bg-(--color-accent)' />
            </>
            ):(
               <>  
              <Link to="/auth/sign-in" >
                <Button size="sm" variant='ghost'> Sign In</Button>
              </Link>
              <Link to="/auth/sign-up" >
                <Button size="sm"> Sign Up</Button>
              </Link>
            </>
            )}
           
        </nav>
      </div>
    </header>
  )
}

export default Navbar