'use client';

import { Camera, UpdateCamera } from '@/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateCamera } from '@/lib/api';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { useState } from 'react';

interface CameraUpdateFormProps {
    camera: Camera;
}

// Create a schema for the form validation
const updateCameraSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    rtsp_url: z.string().min(1, 'RTSP URL is required'),
    stream_frame_width: z.number().min(1).max(2560).optional(),
    stream_frame_height: z.number().min(1).max(2560).optional(),
    stream_max_length: z.number().min(0).max(10000).optional(),
    stream_quality: z.number().min(80).max(100).optional(),
    stream_fps: z.number().min(1).max(120).optional(),
    stream_skip_frames: z.number().min(0).max(100).optional(),
});

type FormValues = z.infer<typeof updateCameraSchema>;

export default function CameraUpdateForm({ camera }: CameraUpdateFormProps) {
    const queryClient = useQueryClient();
    const [tags, setTags] = useState<string[]>(
        (camera.tags || []).map(tag => typeof tag === 'string' ? tag : tag.name)
    );
    const [tagInput, setTagInput] = useState('');

    // Initialize the form with current camera values
    const {
        register,
        handleSubmit,
        formState: { errors },
        setError,
        reset,
    } = useForm<FormValues>({
        resolver: zodResolver(updateCameraSchema),
        defaultValues: {
            name: camera.name,
            rtsp_url: camera.rtsp_url,
            stream_frame_width: camera.stream_frame_width,
            stream_frame_height: camera.stream_frame_height,
            stream_max_length: camera.stream_max_length,
            stream_quality: camera.stream_quality,
            stream_fps: camera.stream_fps,
            stream_skip_frames: camera.stream_skip_frames,
        },
    });

    const updateMutation = useMutation({
        mutationFn: (data: UpdateCamera) => updateCamera(camera.id, data),
        onSuccess: () => {
            // Invalidate and refetch the camera query
            queryClient.invalidateQueries({ queryKey: ['camera', camera.id] });
            // Also invalidate the cameras list query
            queryClient.invalidateQueries({ queryKey: ['cameras'] });
        },
    });

    const onSubmit = (data: FormValues) => {
        // Include the tags in the update data
        const updateData = { ...data, tags };
        updateMutation.mutate(updateData);
    };

    const addTag = () => {
        if (tagInput.trim() && !tags.includes(tagInput.trim())) {
            setTags([...tags, tagInput.trim()]);
            setTagInput('');
        }
    };

    const removeTag = (tagToRemove: string) => {
        setTags(tags.filter((tag) => tag !== tagToRemove));
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addTag();
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <Input
                    label="Camera Name"
                    type="text"
                    {...register('name')}
                    error={errors.name?.message}
                />
                <Input
                    label="RTSP URL"
                    type="text"
                    {...register('rtsp_url')}
                    error={errors.rtsp_url?.message}
                />
                <Input
                    label="Frame Width"
                    type="number"
                    {...register('stream_frame_width', { valueAsNumber: true })}
                    error={errors.stream_frame_width?.message}
                />
                <Input
                    label="Frame Height"
                    type="number"
                    {...register('stream_frame_height', { valueAsNumber: true })}
                    error={errors.stream_frame_height?.message}
                />
                <Input
                    label="Stream Quality (80-100)"
                    type="number"
                    {...register('stream_quality', { valueAsNumber: true })}
                    error={errors.stream_quality?.message}
                />
                <Input
                    label="FPS (1-120)"
                    type="number"
                    {...register('stream_fps', { valueAsNumber: true })}
                    error={errors.stream_fps?.message}
                />
                <Input
                    label="Max Length (0-10000)"
                    type="number"
                    {...register('stream_max_length', { valueAsNumber: true })}
                    error={errors.stream_max_length?.message}
                />
                <Input
                    label="Skip Frames (0-100)"
                    type="number"
                    {...register('stream_skip_frames', { valueAsNumber: true })}
                    error={errors.stream_skip_frames?.message}
                />
            </div>

            <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
                <div className="flex flex-wrap gap-2 mb-2">
                    {tags.map((tag, index) => (
                        <div
                            key={index}
                            className="bg-indigo-100 text-indigo-800 text-sm px-2 py-1 rounded-full flex items-center"
                        >
                            <span>{tag}</span>
                            <button
                                type="button"
                                onClick={() => removeTag(tag)}
                                className="ml-1 text-indigo-600 hover:text-indigo-900"
                            >
                                ×
                            </button>
                        </div>
                    ))}
                </div>
                <div className="flex">
                    <input
                        type="text"
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Add a tag"
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                    />
                    <button
                        type="button"
                        onClick={addTag}
                        className="ml-2 inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        Add
                    </button>
                </div>
            </div>

            <div className="flex justify-end">
                <Button
                    type="submit"
                    disabled={updateMutation.isPending}
                    className="ml-3"
                >
                    {updateMutation.isPending ? 'Updating...' : 'Update Camera'}
                </Button>
            </div>

            {updateMutation.isError && (
                <div className="mt-2 text-sm text-red-600">
                    Error updating camera: {(updateMutation.error as Error).message}
                </div>
            )}

            {updateMutation.isSuccess && (
                <div className="mt-2 text-sm text-green-600">
                    Camera updated successfully.
                </div>
            )}
        </form>
    );
}
