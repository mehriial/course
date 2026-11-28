
export type Role = "student" | "teacher";

export interface RegisterFormData {
    name: string;
    time: string;
    parent_name: string;
    city: string;
    phone: string;
    email: string;
    grade: string;
    password: string;
    password_confirmation: string;
}