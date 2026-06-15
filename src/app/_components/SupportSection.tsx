
import React from 'react';

// === Icon Components ===

const IconHeadphones = ({ className }: { className?: string }) => (
    <svg className={className} width="100%" height="100%" viewBox="0 0 31 31" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M15.4286 0C6.9067 0 0 6.9067 0 15.4286V29.8929C0 30.4272 0.429911 30.8571 0.964286 30.8571H8.35714C9.77545 30.8571 10.9286 29.704 10.9286 28.2857V19.9286C10.9286 18.5103 9.77545 17.3571 8.35714 17.3571H2.89286V15.4286C2.89286 8.5058 8.5058 2.89286 15.4286 2.89286C22.3513 2.89286 27.9643 8.5058 27.9643 15.4286V17.3571H22.5C21.0817 17.3571 19.9286 18.5103 19.9286 19.9286V28.2857C19.9286 29.704 21.0817 30.8571 22.5 30.8571H29.8929C30.4272 30.8571 30.8571 30.4272 30.8571 29.8929V15.4286C30.8571 6.9067 23.9505 0 15.4286 0ZM8.03572 20.25V27.9643H2.89286V20.25H8.03572ZM27.9643 27.9643H22.8214V20.25H27.9643V27.9643Z" fill="white" />
    </svg>
);

const IconBook = ({ className }: { className?: string }) => (
    <svg className={className} width="100%" height="100%" viewBox="0 0 29 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M27 0H1.28571C0.574554 0 0 0.574554 0 1.28571V34.7143C0 35.4254 0.574554 36 1.28571 36H27C27.7112 36 28.2857 35.4254 28.2857 34.7143V1.28571C28.2857 0.574554 27.7112 0 27 0ZM16.5536 2.89286H20.4107V11.3263L18.5424 9.96429L16.5536 11.3866V2.89286ZM25.3929 33.1071H2.89286V2.89286H14.1429V14.8219C14.1429 14.9545 14.183 15.0871 14.2634 15.1955C14.3122 15.2645 14.3741 15.3231 14.4457 15.3679C14.5173 15.4128 14.597 15.443 14.6804 15.4568C14.7637 15.4706 14.8489 15.4678 14.9311 15.4485C15.0134 15.4291 15.0909 15.3937 15.1594 15.3442L18.5263 12.9375L21.7969 15.3241C21.9054 15.4045 22.0379 15.4487 22.1746 15.4487C22.5281 15.4487 22.8174 15.1594 22.8174 14.8058V2.89286H25.3888V33.1071H25.3929Z" fill="white" />
    </svg>
);

const IconStar = ({ className }: { className?: string }) => (
    <svg className={className} width="100%" height="100%" viewBox="0 0 35 33" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M32.9295 11.4429L22.7282 9.96028L18.1679 0.715193C18.0433 0.462068 17.8384 0.257158 17.5853 0.132604C16.9505 -0.180789 16.179 0.080372 15.8616 0.715193L11.3014 9.96028L1.10003 11.4429C0.818777 11.4831 0.561634 11.6156 0.364759 11.8165C0.126748 12.0612 -0.00440722 12.3903 0.000113086 12.7316C0.00463339 13.0729 0.144459 13.3984 0.388866 13.6366L7.76967 20.8326L6.02592 30.9938C5.98503 31.2301 6.01118 31.4732 6.10142 31.6955C6.19166 31.9178 6.34237 32.1103 6.53646 32.2513C6.73055 32.3922 6.96026 32.476 7.19953 32.493C7.43881 32.5101 7.67808 32.4598 7.8902 32.3478L17.0148 27.5505L26.1393 32.3478C26.3884 32.4804 26.6777 32.5246 26.9549 32.4764C27.654 32.3558 28.1241 31.6929 28.0036 30.9938L26.2598 20.8326L33.6407 13.6366C33.8415 13.4397 33.9741 13.1826 34.0143 12.9014C34.1228 12.1982 33.6326 11.5473 32.9295 11.4429V11.4429ZM23.154 19.8201L24.6045 28.2697L17.0148 24.2839L9.42503 28.2737L10.8755 19.8241L4.73619 13.8375L13.2219 12.604L17.0148 4.91787L20.8076 12.604L29.2933 13.8375L23.154 19.8201Z" fill="white" />
    </svg>
);

export default function SupportSection() {
    const supportFeatures = [
        {
            icon: <IconHeadphones className="w-full h-full text-white" />,
            title: '24/7 Expert Support',
            description: 'Get help whenever you need it from our dedicated support team'
        },
        {
            icon: <IconBook className="w-full h-full text-white" />,
            title: 'Comprehensive Training',
            description: <>Onboarding and ongoing education for your<br />entire team</>
        },
        {
            icon: <IconStar className="w-full h-full text-white" />,
            title: '98% Satisfaction Rate',
            description: "Our customers love us, and we're committed to keeping it that way"
        }
    ];

    return (
        // Main Container with absolute positioning relative to this section context
        // Using flex/grid for responsive wrapper, but sticking to provided measurements for the inner content
        <section
            className="py-20 overflow-hidden"
            style={{
                background: 'linear-gradient(180deg, #FFFFFF 0%, #D6E4F0 31%, #D6E4F0 69%, #FFFFFF 100%)',
                minHeight: '662px' // 462px image + padding/spacing estimate
            }}
        >
            {/* Content Wrapper */}
            <div className="max-w-[1366px] mx-auto px-10 max-md:px-6 flex lg:flex-row flex-col items-center gap-16 lg:gap-20">

                {/* Left Side - Image Card */}
                <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
                    <div
                        className="w-full max-w-[616px] aspect-[4/3] relative overflow-hidden rounded-[48px] max-md:rounded-[24px] shadow-2xl"
                        style={{
                            background: 'linear-gradient(135deg, #615FFF 0%, #2B7FFF 50%, #00B8DB 100%)'
                        }}
                    >
                        <img
                            src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&h=600&fit=crop"
                            alt="Support Team"
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                        {/* Gradient Overlay */}
                        <div
                            className="absolute inset-0 bg-gradient-to-t from-brand-primary/50 to-transparent flex items-end p-8 max-md:p-6"
                        />
                    </div>
                </div>

                {/* Right Side - Content */}
                <div className="w-full lg:w-1/2 flex flex-col gap-10 items-start">
                    {/* Header Group */}
                    <div className="flex flex-col gap-6 self-stretch">
                        <div className="flex flex-col gap-2 self-stretch">
                            <h2 className="text-brand-dark text-5xl max-lg:text-4xl max-md:text-3xl font-bold leading-tight">
                                World-Class Support,
                            </h2>
                            <h2 className="text-brand-primary text-5xl max-lg:text-4xl max-md:text-3xl font-bold leading-tight">
                                Always Available
                            </h2>
                        </div>
                        <p className="text-text-primary text-lg font-medium leading-relaxed max-w-xl">
                            Our dedicated expert team is here round-the-clock to ensure your research never stops and your data remains secure.
                        </p>
                    </div>

                    {/* Features List */}
                    <div className="flex flex-col gap-6 self-stretch w-full">
                        {supportFeatures.map((feature, idx) => (
                            <div key={idx} className="flex items-start gap-5 w-full">
                                {/* Icon Container */}
                                <div
                                    className="w-14 h-14 relative flex items-center justify-center rounded-2xl shrink-0 shadow-lg"
                                    style={{
                                        background: 'linear-gradient(180deg, #9FB6CD 0%, #597A99 100%)',
                                    }}
                                >
                                    <div className="w-7 h-7 flex items-center justify-center">
                                        {feature.icon}
                                    </div>
                                </div>

                                {/* Text Content */}
                                <div className="flex flex-col gap-1.5 flex-1 pt-1">
                                    <h3 className="text-brand-dark text-xl font-bold leading-tight">
                                        {feature.title}
                                    </h3>
                                    <p className="text-text-primary text-base font-medium leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
