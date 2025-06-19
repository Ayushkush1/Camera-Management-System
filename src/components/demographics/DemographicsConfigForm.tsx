'use client';

import { Camera, CreateDemographicsConfig, DemographicsConfig, UpdateDemographicsConfig } from '@/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createDemographicsConfig, updateDemographicsConfig } from '@/lib/api';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

interface DemographicsConfigFormProps {
    camera: Camera;
}

const demographicsConfigSchema = z.object({
    track_history_max_length: z.number().min(1).max(100).optional(),
    exit_threshold: z.number().min(1).max(300).optional(),
    min_track_duration: z.number().min(1).max(60).optional(),
    detection_confidence_threshold: z.number().min(0.1).max(1.0).optional(),
    demographics_confidence_threshold: z.number().min(0.1).max(1.0).optional(),
    min_track_updates: z.number().min(1).max(100).optional(),
    box_area_threshold: z.number().min(0.05).max(1.0).optional(),
    save_interval: z.number().min(300).max(1800).optional(),
    frame_skip_interval: z.number().min(0.1).max(5.0).optional(),
});

type FormValues = z.infer<typeof demographicsConfigSchema>;

export default function DemographicsConfigForm({ camera }: DemographicsConfigFormProps) {
    const queryClient = useQueryClient();
    const existingConfig = camera.demographics_config;

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<FormValues>({
        resolver: zodResolver(demographicsConfigSchema),
        defaultValues: existingConfig
            ? {
                track_history_max_length: existingConfig.track_history_max_length,
                exit_threshold: existingConfig.exit_threshold,
                min_track_duration: existingConfig.min_track_duration,
                detection_confidence_threshold: existingConfig.detection_confidence_threshold,
                demographics_confidence_threshold: existingConfig.demographics_confidence_threshold,
                min_track_updates: existingConfig.min_track_updates,
                box_area_threshold: existingConfig.box_area_threshold,
                save_interval: existingConfig.save_interval,
                frame_skip_interval: existingConfig.frame_skip_interval,
            }
            : {},
    });

    const createMutation = useMutation({
        mutationFn: (data: CreateDemographicsConfig) => createDemographicsConfig(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['camera', camera.id] });
        },
    });

    const updateMutation = useMutation({
        mutationFn: ({ configId, data }: { configId: string; data: UpdateDemographicsConfig }) =>
            updateDemographicsConfig(configId, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['camera', camera.id] });
        },
    });

    const onSubmit = (data: FormValues) => {
        if (existingConfig) {
            updateMutation.mutate({ configId: existingConfig.id, data });
        } else {
            createMutation.mutate({ camera_id: camera.id, ...data });
        }
    };

    const isPending = createMutation.isPending || updateMutation.isPending;
    const isError = createMutation.isError || updateMutation.isError;
    const isSuccess = createMutation.isSuccess || updateMutation.isSuccess;
    const error = createMutation.error || updateMutation.error;

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <Input
                    label="Track History Max Length (1-100)"
                    type="number"
                    step="1"
                    {...register('track_history_max_length', { valueAsNumber: true })}
                    error={errors.track_history_max_length?.message}
                />
                <Input
                    label="Exit Threshold (1-300)"
                    type="number"
                    step="1"
                    {...register('exit_threshold', { valueAsNumber: true })}
                    error={errors.exit_threshold?.message}
                />
                <Input
                    label="Min Track Duration (1-60)"
                    type="number"
                    step="1"
                    {...register('min_track_duration', { valueAsNumber: true })}
                    error={errors.min_track_duration?.message}
                />
                <Input
                    label="Detection Confidence Threshold (0.1-1.0)"
                    type="number"
                    step="0.01"
                    {...register('detection_confidence_threshold', { valueAsNumber: true })}
                    error={errors.detection_confidence_threshold?.message}
                />
                <Input
                    label="Demographics Confidence Threshold (0.1-1.0)"
                    type="number"
                    step="0.01"
                    {...register('demographics_confidence_threshold', { valueAsNumber: true })}
                    error={errors.demographics_confidence_threshold?.message}
                />
                <Input
                    label="Min Track Updates (1-100)"
                    type="number"
                    step="1"
                    {...register('min_track_updates', { valueAsNumber: true })}
                    error={errors.min_track_updates?.message}
                />
                <Input
                    label="Box Area Threshold (0.05-1.0)"
                    type="number"
                    step="0.01"
                    {...register('box_area_threshold', { valueAsNumber: true })}
                    error={errors.box_area_threshold?.message}
                />
                <Input
                    label="Save Interval (300-1800)"
                    type="number"
                    step="1"
                    {...register('save_interval', { valueAsNumber: true })}
                    error={errors.save_interval?.message}
                />
                <Input
                    label="Frame Skip Interval (0.1-5.0)"
                    type="number"
                    step="0.1"
                    {...register('frame_skip_interval', { valueAsNumber: true })}
                    error={errors.frame_skip_interval?.message}
                />
            </div>

            <div className="flex justify-end">
                <Button type="submit" disabled={isPending}>
                    {isPending
                        ? 'Saving...'
                        : existingConfig
                            ? 'Update Configuration'
                            : 'Create Configuration'}
                </Button>
            </div>

            {isError && (
                <div className="mt-2 text-sm text-red-600">
                    Error: {(error as Error).message}
                </div>
            )}

            {isSuccess && (
                <div className="mt-2 text-sm text-green-600">
                    Configuration {existingConfig ? 'updated' : 'created'} successfully.
                </div>
            )}
        </form>
    );
}
