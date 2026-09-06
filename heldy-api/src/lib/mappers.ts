import type { User } from "@prisma/client";

/** snake_case JSON shape is the API contract; DB columns are camelCase. */
export function toPublicUser(u: User) {
  return {
    id: u.id,
    email: u.email,
    first_name: u.firstName,
    last_name: u.lastName,
    phone: u.phone,
    subscription_tier: u.subscriptionTier.toLowerCase(),
    email_verified: u.emailVerified,
  };
}

export function toFullUser(u: User) {
  return {
    ...toPublicUser(u),
    age: u.age,
    gender: u.gender,
    blood_type: u.bloodType,
    emergency_contact_name: u.emergencyContactName,
    emergency_contact_phone: u.emergencyContactPhone,
    profile_picture_url: u.profilePictureUrl,
    created_at: u.createdAt,
  };
}

export function toPersonName(u: Pick<User, "firstName" | "lastName">): string {
  return [u.firstName, u.lastName].filter(Boolean).join(" ") || "Heldy user";
}