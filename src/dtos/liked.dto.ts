import { IsInt } from "class-validator";

export class LikedDto {
    @IsInt()
    userId: number
}