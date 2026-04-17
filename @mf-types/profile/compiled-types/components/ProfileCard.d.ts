import React from 'react';
import { ProfileData } from '../stores/profileStore';
interface ProfileCardProps {
    profile: ProfileData;
    onEdit: () => void;
}
export declare const ProfileCard: React.FC<ProfileCardProps>;
export {};
