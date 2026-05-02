import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Plan {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    name!: string;

    @Column("int")
    monthlyQuota!: number;

    @Column("decimal", { precision: 10, scale: 2 })
    extraChargePerUnit!: number;
}
