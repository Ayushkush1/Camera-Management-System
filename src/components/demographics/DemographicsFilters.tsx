'use client';

import { useEffect, useState } from 'react';
import { Camera, DemographicsQueryParams, Age, Gender, Emotion, EthnicGroup } from '@/types';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface DemographicsFiltersProps {
    cameras: Camera[];
    filters: DemographicsQueryParams;
    onChange: (filters: Partial<DemographicsQueryParams>) => void;
    onApply: () => void;
}

export default function DemographicsFilters({
    cameras,
    filters,
    onChange,
    onApply,
}: DemographicsFiltersProps) {
    const [startDate, setStartDate] = useState<Date | null>(
        filters.start_date ? new Date(filters.start_date) : null
    );
    const [endDate, setEndDate] = useState<Date | null>(
        filters.end_date ? new Date(filters.end_date) : null
    );    // Update local date values, but don't trigger onChange automatically
    useEffect(() => {
        // Only set dates on initial load or when filters change from parent
        if (filters.start_date && (!startDate || new Date(filters.start_date).getTime() !== startDate.getTime())) {
            setStartDate(new Date(filters.start_date));
        }
        if (filters.end_date && (!endDate || new Date(filters.end_date).getTime() !== endDate.getTime())) {
            setEndDate(new Date(filters.end_date));
        }
    }, [filters.start_date, filters.end_date, startDate, endDate]);

    const cameraOptions = [
        { value: '', label: 'Select a camera' },
        ...cameras.map((camera) => ({
            value: camera.id,
            label: camera.name,
        })),
    ];

    const genderOptions = [
        { value: '', label: 'All Genders' },
        { value: Gender.MALE, label: 'Male' },
        { value: Gender.FEMALE, label: 'Female' },
    ];

    const ageOptions = [
        { value: '', label: 'All Ages' },
        { value: Age.ZERO_EIGHTEEN, label: '0-18' },
        { value: Age.NINETEEN_THIRTY, label: '19-30' },
        { value: Age.THIRTYONE_FORTYFIVE, label: '31-45' },
        { value: Age.FORTYSIX_SIXTY, label: '46-60' },
        { value: Age.SIXTYPLUS, label: '60+' },
    ];

    const emotionOptions = [
        { value: '', label: 'All Emotions' },
        { value: Emotion.ANGRY, label: 'Angry' },
        { value: Emotion.FEAR, label: 'Fear' },
        { value: Emotion.HAPPY, label: 'Happy' },
        { value: Emotion.NEUTRAL, label: 'Neutral' },
        { value: Emotion.SAD, label: 'Sad' },
        { value: Emotion.SURPRISE, label: 'Surprise' },
    ];

    const ethnicityOptions = [
        { value: '', label: 'All Ethnicities' },
        { value: EthnicGroup.WHITE, label: 'White' },
        { value: EthnicGroup.AFRICAN, label: 'African' },
        { value: EthnicGroup.SOUTH_ASIAN, label: 'South Asian' },
        { value: EthnicGroup.EAST_ASIAN, label: 'East Asian' },
        { value: EthnicGroup.MIDDLE_EASTERN, label: 'Middle Eastern' },
    ];

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                <Select
                    label="Camera"
                    options={cameraOptions}
                    value={filters.camera_id}
                    onChange={(e) => onChange({ camera_id: e.target.value })}
                />

                <Select
                    label="Gender"
                    options={genderOptions}
                    value={filters.gender || ''}
                    onChange={(e) => onChange({ gender: e.target.value as Gender || undefined })}
                />

                <Select
                    label="Age Group"
                    options={ageOptions}
                    value={filters.age || ''}
                    onChange={(e) => onChange({ age: e.target.value as Age || undefined })}
                />

                <Select
                    label="Emotion"
                    options={emotionOptions}
                    value={filters.emotion || ''}
                    onChange={(e) => onChange({ emotion: e.target.value as Emotion || undefined })}
                />

                <Select
                    label="Ethnicity"
                    options={ethnicityOptions}
                    value={filters.ethnicity || ''}
                    onChange={(e) => onChange({ ethnicity: e.target.value as EthnicGroup || undefined })}
                />                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Start Date
                    </label>
                    <DatePicker
                        selected={startDate}
                        onChange={(date) => setStartDate(date)}
                        selectsStart
                        startDate={startDate}
                        endDate={endDate}
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-3 border"
                        isClearable
                        placeholderText="Select start date"
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        End Date
                    </label>
                    <DatePicker
                        selected={endDate}
                        onChange={(date) => setEndDate(date)}
                        selectsEnd
                        startDate={startDate}
                        endDate={endDate}
                        minDate={startDate || undefined}
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-3 border"
                        isClearable
                        placeholderText="Select end date"
                    />
                </div>
            </div>            <div className="flex justify-end">
                <Button onClick={() => {
                    // Update the date filters before applying
                    onChange({
                        start_date: startDate ? startDate.toISOString() : undefined,
                        end_date: endDate ? endDate.toISOString() : undefined,
                    });
                    onApply();
                }}>Apply Filters</Button>
            </div>
        </div>
    );
}
