import React from 'react';
import Image from 'next/image';
import { userManagementBanner } from '@/ui/images/landing-images';
import { Filter, Users, Activity } from 'lucide-react';

export default function UserManagementSection() {
    const features = [
        {
            icon: <Filter className="w-8 h-8 text-white" />,
            title: 'Advanced Filtering',
            description: 'Find anyone, instantly. Multi-criteria search that actually works.',
            points: [
                'Real-time search',
                'Smart suggestions',
                'Saved filters',
                'Export results'
            ]
        },
        {
            icon: <Users className="w-8 h-8 text-white" />,
            title: 'Bulk Operations',
            description: 'Update hundreds of users in seconds. Admin superpowers unlocked.',
            points: [
                'Mass updates',
                'Role assignment',
                'Status changes',
                'Bulk export'
            ]
        },
        {
            icon: <Activity className="w-8 h-8 text-white" />,
            title: 'Activity Tracking',
            description: 'Complete audit trail. Know exactly what happened, when, and why.',
            points: [
                'Login history',
                'Action logs',
                'Live monitoring',
                'Compliance ready'
            ]
        }
    ];

    return (
        <section
            className="py-20 px-10 max-md:px-6 relative z-10 bg-gradient-to-b from-[#D6DDDB] via-[#D6DDDB] to-white border-none"
        >
            <div className="max-w-[1366px] mx-auto">
                {/* Heading - Centered */}
                <div className="flex flex-col items-center gap-3 mb-[140px] max-lg:mb-20 max-md:mb-12">
                    <div className="flex max-md:flex-col items-start justify-center gap-2 max-md:gap-0">
                        <h2 className="text-brand-dark text-5xl max-lg:text-4xl max-md:text-3xl font-bold leading-[52px] max-lg:leading-[44px] max-md:leading-[38px] text-center">
                            User Management
                        </h2>
                        <h2 className="text-brand-primary text-5xl max-lg:text-4xl max-md:text-3xl font-bold leading-[52px] max-lg:leading-[44px] max-md:leading-[38px] text-center">
                            Made Simple
                        </h2>
                    </div>
                    <p className="text-text-primary text-base font-medium leading-6 text-center w-[486px] max-lg:w-full max-md:px-4">
                        Control your entire team with powerful tools that feel effortless
                    </p>
                </div>

                {/* Banner Image with Overlay */}
                <div className="w-[1024px] max-lg:w-full h-64 mx-auto mb-[52px] max-md:mb-8 relative rounded-[24px] overflow-hidden shadow-card">
                    <Image
                        src={userManagementBanner}
                        alt="Team collaboration"
                        fill
                        className="object-cover"
                    />
                    {/* Gradient Overlay */}
                    <div
                        className="absolute inset-0 bg-gradient-to-r from-teal-900/80 to-transparent"
                    />
                    {/* Text Overlay */}
                    <div className="absolute left-12 max-md:left-6 top-[97px] max-md:top-1/2 max-md:-translate-y-1/2 w-[352px] max-md:w-[calc(100%-48px)] flex flex-col gap-2">
                        <h3 className="text-white text-2xl font-bold leading-[34px]">
                            Collaborate Seamlessly
                        </h3>
                        <p className="text-white text-sm font-medium leading-5">
                            Empower your team with intuitive management tools
                        </p>
                    </div>
                </div>

                {/* Feature Cards */}
                <div className="grid grid-cols-3 max-lg:grid-cols-2 max-md:grid-cols-1 gap-[21px]">
                    {features.map((feature, idx) => (
                        <div
                            key={idx}
                            className="bg-bg-card rounded-[24px] p-9 max-md:p-6 h-[398px] max-md:h-auto shadow-card outline outline-2 outline-border-primary -outline-offset-2"
                        >
                            {/* Icon Container with Gradient */}
                            <div
                                className="w-16 h-16 mb-5 rounded-2xl flex items-center justify-center shadow-sm bg-gradient-to-br from-brand-light to-brand-primary"
                            >
                                {feature.icon}
                            </div>

                            {/* Title and Description */}
                            <div className="flex flex-col gap-4 mb-[30px]">
                                <h3 className="text-text-primary text-2xl font-bold leading-[34px]">
                                    {feature.title}
                                </h3>
                                <p className="text-text-primary text-base font-normal leading-[26px]">
                                    {feature.description}
                                </p>
                            </div>

                            {/* Bullet Points */}
                            <div className="flex flex-col gap-2">
                                {feature.points.map((point, pointIdx) => (
                                    <div key={pointIdx} className="flex items-center gap-[12px] h-[26px]">
                                        <div
                                            className="w-2 h-2 rounded-full bg-gradient-to-br from-success/60 to-brand-primary"
                                        />
                                        <span className="text-text-primary text-base font-normal leading-[26px]">
                                            {point}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
