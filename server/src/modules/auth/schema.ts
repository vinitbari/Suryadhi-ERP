import { z } from 'zod';

export const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
});

export const refreshTokenSchema = z.object({
  refreshToken: z.string().optional(), // Optional because it can come from cookie
});

export const signupSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
});

export const updateProfileSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional().nullable(),
  currentPassword: z.string().optional().nullable(),
  newPassword: z
    .string()
    .min(8, 'New password must be at least 8 characters')
    .or(z.literal(''))
    .optional()
    .nullable(),
  // Allowed extended franchise profile fields
  schoolAddress: z.string().max(500).optional().nullable(),
  residenceAddress: z.string().max(500).optional().nullable(),
  panNumber: z.string().max(50).optional().nullable(),
  aadharNumber: z.string().max(50).optional().nullable(),
  contactNumber: z.string().max(50).optional().nullable(),
  landlineNumber: z.string().max(50).optional().nullable(),
  defaultPaymentMode: z.string().max(100).optional().nullable(),
  bankAccountNumber: z.string().max(100).optional().nullable(),
  bankAccountBeneficiaryName: z.string().max(200).optional().nullable(),
  bankAccountType: z.string().max(50).optional().nullable(),
  bankName: z.string().max(200).optional().nullable(),
  ifscCode: z.string().max(50).optional().nullable(),
  uinNumber: z.string().max(100).optional().nullable(),
  uinName: z.string().max(200).optional().nullable(),
  noOfClassRooms: z.string().max(50).optional().nullable(),
  typeOfOwnership: z.string().max(100).optional().nullable(),
  dobFranchisePartner1: z.string().max(50).optional().nullable(),
  dobFranchisePartner2: z.string().max(50).optional().nullable(),
  marriageAnniversary: z.string().max(50).optional().nullable(),
  facebookId: z.string().max(200).optional().nullable(),
  instagramId: z.string().max(200).optional().nullable(),
});

export const createUserSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  role: z.enum(['SUPER_ADMIN', 'SCHOOL_ADMIN', 'TEACHER', 'PARENT']),
  schoolId: z.string().optional().nullable(),
  phone: z.string().optional().nullable(),
});

export const updateUserSchema = z.object({
  email: z.string().email('Invalid email address'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  role: z.enum(['SUPER_ADMIN', 'SCHOOL_ADMIN', 'TEACHER', 'PARENT']),
  schoolId: z.string().optional().nullable(),
  phone: z.string().optional().nullable(),
  isActive: z.boolean().optional(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type SignupInput = z.infer<typeof signupSchema>;
export type RefreshTokenInput = z.infer<typeof refreshTokenSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
