<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Copilot Instructions for Camera Management System

## Project Overview
This is a Camera Management System built with Next.js, using App Router, TypeScript, and React Query. The application interfaces with an API to manage cameras and their demographic analytics data.

## Code Organization
- `/src/app`: Next.js App Router routes
- `/src/components`: React components
  - `/ui`: Reusable UI components
  - `/cameras`: Camera-related components
  - `/demographics`: Demographics-related components
- `/src/lib`: Utility functions and API client
- `/src/types`: TypeScript type definitions

## API Base URL
- The API base URL is `https://task-451-api.ryd.wafaicloud.com`

## Code Styles and Practices
- TypeScript for type safety
- React Query for data fetching
- React Hook Form with Zod for form validation
- TailwindCSS for styling
- Component-based architecture
- Follow existing code patterns and styles

## Remember
- Always check for existing similar components before creating new ones
- Always use TypeScript types from /src/types
- Use React Query hooks for API calls
- Ensure responsive design for all components
