import { Age, DemographicsResult, Emotion, EthnicGroup, Gender } from '@/types';

export const generateMockDemographicsData = (cameraId: string, count = 50): DemographicsResult[] => {
    const results: DemographicsResult[] = [];

    const genders = Object.values(Gender);
    const ages = Object.values(Age);
    const emotions = Object.values(Emotion);
    const ethnicGroups = Object.values(EthnicGroup);

    // Generate mock data for the past 30 days
    const now = new Date();
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    for (let i = 0; i < count; i++) {
        // Random date within the last 30 days
        const timestamp = new Date(
            thirtyDaysAgo.getTime() + Math.random() * (now.getTime() - thirtyDaysAgo.getTime())
        ).toISOString();

        // Random demographics values
        const gender = genders[Math.floor(Math.random() * genders.length)];
        const age = ages[Math.floor(Math.random() * ages.length)];
        const emotion = emotions[Math.floor(Math.random() * emotions.length)];
        const ethnicity = ethnicGroups[Math.floor(Math.random() * ethnicGroups.length)];

        results.push({
            id: `mock-${i}-${cameraId}`,
            camera_id: cameraId,
            gender,
            age,
            emotion,
            ethnicity,
            timestamp
        });
    }

    return results;
};
