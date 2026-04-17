export interface ProfileData {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    avatar?: string;
    bio?: string;
    location?: string;
    website?: string;
    skills: string[];
    experience: Experience[];
}
export interface Experience {
    id: string;
    company: string;
    position: string;
    startDate: string;
    endDate?: string;
    description: string;
    current: boolean;
}
export interface ProfileState {
    profile: ProfileData | null;
    isEditing: boolean;
    loading: boolean;
    error: string | null;
}
export interface ProfileActions {
    setProfile: (profile: ProfileData) => void;
    updateProfile: (updates: Partial<ProfileData>) => void;
    setIsEditing: (isEditing: boolean) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    addExperience: (experience: Omit<Experience, 'id'>) => void;
    updateExperience: (id: string, updates: Partial<Experience>) => void;
    removeExperience: (id: string) => void;
    addSkill: (skill: string) => void;
    removeSkill: (skill: string) => void;
}
export type ProfileStore = ProfileState & ProfileActions;
export declare const useProfileStore: import("zustand").UseBoundStore<Omit<Omit<Omit<import("zustand").StoreApi<ProfileStore>, "setState"> & {
    setState<A extends string | {
        type: string;
    }>(partial: ProfileStore | Partial<ProfileStore> | ((state: ProfileStore) => ProfileStore | Partial<ProfileStore>), replace?: boolean | undefined, action?: A | undefined): void;
}, "subscribe"> & {
    subscribe: {
        (listener: (selectedState: ProfileStore, previousSelectedState: ProfileStore) => void): () => void;
        <U>(selector: (state: ProfileStore) => U, listener: (selectedState: U, previousSelectedState: U) => void, options?: {
            equalityFn?: ((a: U, b: U) => boolean) | undefined;
            fireImmediately?: boolean;
        } | undefined): () => void;
    };
}, "setState"> & {
    setState(nextStateOrUpdater: ProfileStore | Partial<ProfileStore> | ((state: import("immer").WritableDraft<ProfileStore>) => void), shouldReplace?: boolean | undefined, action?: string | {
        type: string;
    } | undefined): void;
}>;
