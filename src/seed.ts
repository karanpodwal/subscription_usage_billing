import AppDataSource from "./config/database";
import { User } from "./models/user";
import { Plan } from "./models/plan";
import { Subscription } from "./models/subscription";

export const seed = async () => {
    try {
        await AppDataSource.initialize();
        console.log("Database connected for seeding");

        const userRepo = AppDataSource.getRepository(User);
        const planRepo = AppDataSource.getRepository(Plan);
        const subRepo = AppDataSource.getRepository(Subscription);

        // Clear existing data (optional, be careful)
        // await subRepo.delete({});
        // await userRepo.delete({});
        // await planRepo.delete({});

        // Create Plans
        const basicPlan = planRepo.create({
            name: "Basic",
            monthlyQuota: 100,
            extraChargePerUnit: 0.50
        });
        const premiumPlan = planRepo.create({
            name: "Premium",
            monthlyQuota: 500,
            extraChargePerUnit: 0.20
        });
        await planRepo.save([basicPlan, premiumPlan]);
        console.log("Plans seeded");

        // Create Users
        const user1 = userRepo.create({ name: "Karan" });
        const user2 = userRepo.create({ name: "DeepMind" });
        await userRepo.save([user1, user2]);
        console.log("Users seeded");

        // Create Subscriptions
        const sub1 = subRepo.create({
            user: user1,
            plan: basicPlan,
            startDate: new Date(),
            isActive: true
        });
        const sub2 = subRepo.create({
            user: user2,
            plan: premiumPlan,
            startDate: new Date(),
            isActive: true
        });
        await subRepo.save([sub1, sub2]);
        console.log("Subscriptions seeded");

        console.log("Seeding completed successfully");
        process.exit(0);
    } catch (error) {
        console.error("Error during seeding", error);
        process.exit(1);
    }
};

seed();
