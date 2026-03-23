import {Router, type Request, type Response} from 'express';
import { prisma } from "../lib/prisma";

export const profileRouter = Router();

profileRouter.post('/', async (req: Request, res: Response) => {
  try {
    const {userId, ...profileData} = req.body;
    if (!userId) {
      return res.status(400).json({ message: 'User ID is required' });
    }
    const {
            goal,
            experience,
            days,
            sessionLength,
            equipment,
            split,
            injuries,
        } = profileData;

    if  (!goal || !experience || !days || !sessionLength || !equipment || !split) {
            return res.status(400).json({ message: 'Missing required fields' });
        }
    await prisma.user_profiles.upsert({
      where:{user_id : userId},
      update:{
        goal : goal,
        experience : experience,
        days_per_week: days,
        session_length : sessionLength,
        equipment : equipment,
        preferred_split : split,
        injuries : injuries,
        updated_at : new Date(),
      },
      create:{
        user_id : userId,
        goal : goal,
        experience : experience,
        days_per_week: days,
        session_length : sessionLength,
        equipment : equipment,
        preferred_split : split,
        injuries : injuries || null,
      }
    })
      
    res.json({success : true})

  } catch (error) {
    console.error('Error fetching plans:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});


  