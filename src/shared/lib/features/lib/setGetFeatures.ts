import { LOCAL_STORAGE_LAST_DESIGNED_KEY } from '@/shared/const/localstorage';
import { FeaturesFlags } from '@/shared/types/featuresFlags';

const defualtFeatures: FeaturesFlags = {
    isAppRedesigned: localStorage.getItem(LOCAL_STORAGE_LAST_DESIGNED_KEY) === 'new',
};

let featuresFlags: FeaturesFlags = {
    ...defualtFeatures,
};

export function setFeaturesFlags(newFeatureFlags: FeaturesFlags) {
    if (newFeatureFlags) {
        featuresFlags = newFeatureFlags;
    }
}

export function getFeaturesFlag(flag: keyof FeaturesFlags) {
    return featuresFlags[flag];
}

export function getAllFeatureFlags() {
    return featuresFlags;
}
