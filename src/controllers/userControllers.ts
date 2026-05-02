import { Request, Response } from "express";
import AppDataSource from "../config/database";
import { User } from "../models/user";
import { Subscription } from "../models/subscription";
import { UsageRecord } from "../models/usageRecord";
import { Plan } from "../models/plan";
import { Between } from "typeorm";

const getMonthRange = () => {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1);
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);
    return { start, end };
};

export const recordUsage = async (req: Request, res: Response) => {
    try {
        const { userId, action, usedUnits } = req.body;

        const userRepo = AppDataSource.getRepository(User);
        const usageRepo = AppDataSource.getRepository(UsageRecord);

        const user = await userRepo.findOneBy({ id: userId });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const usage = new UsageRecord();
        usage.user = user;
        usage.action = action;
        usage.usedUnits = usedUnits;

        await usageRepo.save(usage);

        res.status(201).json({ message: "Usage recorded successfully", usage });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const getCurrentUsage = async (req: Request, res: Response) => {
    try {
        const userId = parseInt(req.params.id as string);
        const { start, end } = getMonthRange();

        const subRepo = AppDataSource.getRepository(Subscription);
        const usageRepo = AppDataSource.getRepository(UsageRecord);

        const subscription = await subRepo.findOne({
            where: { user: { id: userId }, isActive: true },
            relations: ["plan"],
        });

        if (!subscription) {
            return res.status(404).json({ message: "No active subscription found for user" });
        }

        const usageResult = await usageRepo
            .createQueryBuilder("usage")
            .select("SUM(usage.usedUnits)", "total")
            .where("usage.userId = :userId", { userId })
            .andWhere("usage.createdAt BETWEEN :start AND :end", { start, end })
            .getRawOne();

        const totalUsed = parseInt(usageResult.total || "0");
        const monthlyQuota = subscription.plan.monthlyQuota;
        const remainingUnits = Math.max(0, monthlyQuota - totalUsed);

        res.json({
            totalUnitsUsed: totalUsed,
            remainingUnits,
            activePlan: subscription.plan
        });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const getBillingSummary = async (req: Request, res: Response) => {
    try {
        const userId = parseInt(req.params.id as string);
        const { start, end } = getMonthRange();

        const subRepo = AppDataSource.getRepository(Subscription);
        const usageRepo = AppDataSource.getRepository(UsageRecord);

        const subscription = await subRepo.findOne({
            where: { user: { id: userId }, isActive: true },
            relations: ["plan"],
        });

        if (!subscription) {
            return res.status(404).json({ message: "No active subscription found for user" });
        }

        const usageResult = await usageRepo
            .createQueryBuilder("usage")
            .select("SUM(usage.usedUnits)", "total")
            .where("usage.userId = :userId", { userId })
            .andWhere("usage.createdAt BETWEEN :start AND :end", { start, end })
            .getRawOne();

        const totalUsage = parseInt(usageResult.total || "0");
        const quota = subscription.plan.monthlyQuota;
        
        let extraUnits = 0;
        let extraCharges = 0;

        if (totalUsage > quota) {
            extraUnits = totalUsage - quota;
            extraCharges = extraUnits * parseFloat(subscription.plan.extraChargePerUnit.toString());
        }

        res.json({
            totalUsage,
            planQuota: quota,
            extraUnits,
            extraCharges: parseFloat(extraCharges.toFixed(2)),
            activePlan: subscription.plan
        });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};