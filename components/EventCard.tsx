"use client";
import React from 'react';
import { Calendar, MapPin, Tag, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface EventCardProps {
    title: string;
    date: string | Date;
    type: string;
    description: string;
    location?: string;
}

export function EventCard({ title, date, type, description, location = "Online" }: EventCardProps) {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="glass-card p-6 flex flex-col h-full group relative overflow-hidden"
        >
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="flex justify-between items-start mb-4">
                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-primary/10 text-primary border border-primary/20 uppercase tracking-wide">
                    {type}
                </span>
                <span className="text-sm text-muted-foreground flex items-center gap-1 bg-black/20 px-2 py-1 rounded-md">
                    <Calendar className="w-3 h-3" /> {new Date(date).toLocaleDateString()}
                </span>
            </div>

            <h3 className="text-xl font-bold mb-2 text-white group-hover:text-primary transition-colors">{title}</h3>
            <p className="text-muted-foreground text-sm mb-6 flex-grow line-clamp-3 leading-relaxed">
                {description}
            </p>

            <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                <div className="text-xs text-muted-foreground flex items-center gap-1">
                    <MapPin className='w-3 h-3' /> {location}
                </div>
                <Link href="/events" className="text-sm font-medium text-primary flex items-center gap-1 hover:gap-2 transition-all">
                    Details <ArrowRight className="w-4 h-4" />
                </Link>
            </div>
        </motion.div>
    );
}
