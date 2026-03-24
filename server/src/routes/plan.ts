import {Router, type Request, type Response} from 'express';
import { prisma } from '../lib/prisma';
import { generateTrainingPlan } from '../lib/ai';

export const planRouter = Router();

planRouter.post('/generate', async (req: Request, res: Response) => {
    try {
        const { userId } = req.body;
        if (!userId) {
            return res.status(400).json({ error: "Missing userId in request body" });
        }

        const profile = await prisma.user_profiles.findUnique({ where: { user_id: userId } });
        if (!profile) {
            return res.status(404).json({ error: "User profile not found" });
        }

        const latestPlan = await prisma.training_plans.findFirst({
            where: { user_id: userId },
            orderBy: { created_at: 'desc' },
            select: { version : true },
        });

        const newVersion = latestPlan ? latestPlan.version + 1 : 1;
        let planJson;
        try {
            planJson = await generateTrainingPlan(profile);
        }
        catch (err) {
            console.error("AI generation error:", err);
            return res.status(500).json({ error: "Failed to generate plan" , details: err instanceof Error ? err.message : String(err) });
        }    

        const planText = JSON.stringify(planJson, null, 2);
        const newPlan = await prisma.training_plans.create({
            data: {
                user_id: userId,
                version: newVersion,
                plan_json: planJson as any,
                plan_text: planText,
            }
        });
        res.json({ id: newPlan.id, version: newPlan.version, createdAt: newPlan.created_at });    

    } catch (err) {
        console.error("Plan generation error:", err);
        res.status(500).json({ error: "Failed to generate plan" });
    }
});

planRouter.get('/current', async (req: Request, res: Response) => {
    try {
        const userId = req.query.userId as string;
        if (!userId) {
            return res.status(400).json({ error: "Missing or invalid userId" });
        }

        const latestPlan = await prisma.training_plans.findFirst({
            where: { user_id: userId },
            orderBy: { created_at: 'desc' },
        });

        if (!latestPlan) {
            return res.status(404).json({ error: "No plan found" });
        }

        res.json({
            id: latestPlan.id,
            userId: latestPlan.user_id,
            planJson: latestPlan.plan_json,
            planText: latestPlan.plan_text,
            version: latestPlan.version,
            createdAt: latestPlan.created_at,
        });
    } catch (err) {
        console.error("Plan retrieval error:", err);
        res.status(500).json({ error: "Failed to retrieve plan" });
    }
});