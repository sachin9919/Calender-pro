'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

interface HeroImageProps {
    currentDate: Date;
    theme: 'light' | 'dark';
}

export default function HeroImage({ currentDate, theme }: HeroImageProps) {
    const [imageLoaded, setImageLoaded] = useState(false);
    const [imageError, setImageError] = useState(false);

    // Month-specific gradient colors for beautiful fallback
    const monthGradients = [
        'from-blue-400 to-blue-600',      // January
        'from-red-300 to-pink-500',       // February (Valentine's)
        'from-green-400 to-emerald-600',  // March
        'from-yellow-300 to-yellow-500',  // April
        'from-orange-400 to-orange-600',  // May
        'from-yellow-400 to-orange-500',  // June (Summer)
        'from-red-400 to-orange-500',     // July (Hot)
        'from-cyan-400 to-blue-500',      // August
        'from-orange-400 to-red-500',     // September (Fall)
        'from-amber-400 to-orange-600',   // October
        'from-purple-400 to-purple-600',  // November
        'from-red-400 to-green-600',      // December (Christmas)
    ];

    // Array of nature/adventure image URLs from Unsplash (with more reliable CDN)
    // Each month has a unique, thematically appropriate image
    const images = [
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&h=500&q=80', // January: Snowy mountain
        'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&h=500&q=80', // February: Mountains
        'https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&fit=crop&w=800&h=500&q=80', // March: Beach waves
        'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&h=500&q=80', // April: Spring flowers
        'https://images.unsplash.com/photo-1464207687429-7505649dae38?auto=format&fit=crop&w=800&h=500&q=80', // May: Hiking trail
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&h=500&q=80', // June: Sunny beach
        'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&h=500&q=80', // July: Mountain sunset
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&h=500&q=80', // August: Mountain peak
        'https://images.unsplash.com/photo-1502933691298-84fc14542831?auto=format&fit=crop&w=800&h=500&q=80', // September: Mountain lake
        'https://images.unsplash.com/photo-1507371341519-40bfe5f47da9?auto=format&fit=crop&w=800&h=500&q=80', // October: Fall leaves
        'https://images.unsplash.com/photo-1531480455112-4be75b3a3b0f?auto=format&fit=crop&w=800&h=500&q=80', // November: Mountain climber
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&h=500&q=80', // December: Snowy mountain
    ];

    // Select image and gradient based on month
    const monthIndex = currentDate.getMonth();
    const imageUrl = images[monthIndex];
    const gradientClass = monthGradients[monthIndex];

    useEffect(() => {
        setImageLoaded(false);
        setImageError(false);
    }, [monthIndex]);

    return (
        <div className={`relative overflow-hidden aspect-video bg-gradient-to-br ${gradientClass}`}>
            {/* Spiral binding effect */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2 flex gap-1 z-10">
                {[...Array(8)].map((_, i) => (
                    <div
                        key={i}
                        className="w-2 h-2 bg-white/80 rounded-full border border-white/60 shadow-md"
                    />
                ))}
            </div>

            {/* Hero Image with fallback gradient */}
            <div className="w-full h-full relative">
                {!imageError && (
                    <Image
                        src={imageUrl}
                        alt={`Calendar hero image for ${currentDate.toLocaleDateString('en-US', { month: 'long' })}`}
                        fill
                        className="w-full h-full object-cover"
                        onLoadingComplete={() => setImageLoaded(true)}
                        onError={() => setImageError(true)}
                    />
                )}

                {/* Gradient overlay for better text contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />

                {/* Month/Year overlay */}
                <div className="absolute bottom-0 right-0 bg-gradient-to-r from-blue-600 to-blue-500 text-white px-4 sm:px-6 py-3 sm:py-4 rounded-tl-2xl">
                    <div className="font-bold text-lg sm:text-xl">
                        {currentDate.toLocaleDateString('en-US', { month: 'short' }).toUpperCase()}
                    </div>
                    <div className="text-sm sm:text-base font-semibold">
                        {currentDate.getFullYear()}
                    </div>
                </div>

                {/* Current day indicator */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs sm:text-sm font-semibold text-gray-900 shadow-sm">
                    Today: {new Date().getDate()}
                </div>
            </div>

            {/* Light decorative frame */}
            <div className="absolute inset-0 border-4 border-white/60 pointer-events-none rounded-lg" />
        </div>
    );
}
