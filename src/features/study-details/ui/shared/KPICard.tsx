interface KPICardProps {
    title: string;
    value: string;
    type: 'total' | 'completed' | 'in-progress' | 'days';
    subtitle?: string;
}

export default function KPICard({ title, value, type, subtitle }: KPICardProps) {
    if (type === 'total') {
        return (
            <div className="flex-1 flex-col justify-start items-start gap-[10px] inline-flex">
                <div className="self-stretch h-[102px] bg-[linear-gradient(134deg,#E6FCFF_0%,#00CCFF_23%,#482DCC_100%)] overflow-hidden rounded-[12px] justify-between items-center display inline-flex relative">
                    {/* Decorative background element */}
                    <div className="w-[188px] h-[190px] left-[-81.58px] top-[56.01px] absolute bg-white/15 rounded-full" />

                    <div className="w-[146px] h-[102px] relative z-10">
                        <div className="h-[62px] left-[34px] top-[20px] absolute flex-col justify-start items-start gap-1 inline-flex">
                            <div className="text-white text-[24px] font-bold font-inter leading-[28px]">{value}</div>
                            <div className="text-white text-[14px] font-normal font-inter leading-[20px]">{title}</div>
                            {subtitle && <div className="text-white/70 text-[10px] font-normal font-inter leading-tight">{subtitle}</div>}
                        </div>
                    </div>

                    <div className="w-[98px] h-[102px] relative flex items-center justify-center pr-8">
                        <div className="relative w-[58px] h-[58px]">
                            {/* Progress Ring SVG to match Wanted screenshot */}
                            <svg className="w-full h-full -rotate-90">
                                <circle cx="29" cy="29" r="25" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="5" />
                                <circle cx="29" cy="29" r="25" fill="none" stroke="white" strokeWidth="5" strokeDasharray="157" strokeDashoffset="39" strokeLinecap="round" />
                            </svg>
                        </div>
                        <div className="w-[119px] h-[98px] left-[32.92px] top-[78.01px] absolute bg-white/5 rounded-full" />
                        <div className="w-[56px] h-[62px] left-[79.92px] top-[59.98px] absolute bg-white/5 rounded-full" />
                    </div>
                </div>
            </div>
        );
    }

    const variants = {
        completed: {
            bg: 'radial-gradient(ellipse 163.67% 235.88% at 97.60% 100.00%, #007086 0%, #00D192 58%, #21D39D 75%, #5FF6C8 100%)',
            deco: (
                <>
                    <div className="w-[188px] h-[190px] left-[-22px] top-[-157px] absolute bg-white/10 rounded-full" />
                    <div className="w-[48px] h-[46px] left-[86.58px] top-[7px] absolute bg-white/10 rounded-full" />
                    <div className="w-[56px] h-[62px] left-[1px] top-[95px] absolute bg-white/10 rounded-full" />
                </>
            )
        },
        'in-progress': {
            bg: 'radial-gradient(ellipse 198.77% 366.20% at 97.60% 100.00%, #EA3539 0%, #FFAC54 50%, #FFF28D 100%)',
            deco: (
                <>
                    <div className="w-[188px] h-[190px] left-[8px] top-[-37px] absolute bg-white/10 rounded-full" />
                    <div className="w-[48px] h-[46px] left-[46.58px] top-[87px] absolute bg-white/10 rounded-full" />
                    <div className="w-[56px] h-[52px] left-[121px] top-[3px] absolute bg-white/10 rounded-full" />
                </>
            )
        },
        days: {
            bg: 'radial-gradient(ellipse 189.78% 638.46% at -3.76% -6.86%, #FDEFF9 0%, #EC38BC 25%, #7303C0 69%, #03001E 100%)',
            deco: (
                <>
                    <div className="w-[188px] h-[190px] left-[28px] top-[-157px] absolute bg-white/10 rounded-full" />
                    <div className="w-[48px] h-[46px] left-[116.58px] top-[7px] absolute bg-white/10 rounded-full" />
                    <div className="w-[56px] h-[62px] left-[91px] top-[85px] absolute bg-white/10 rounded-full" />
                </>
            )
        }
    };

    const config = variants[type as keyof typeof variants];

    return (
        <div className="flex-1 h-[102px] overflow-hidden rounded-[12px] justify-start items-center flex relative" style={{ background: config.bg }}>
            <div className="w-[140px] h-[102px] pl-[34px] flex-col justify-center items-start gap-1 inline-flex relative z-10">
                <div className="text-white text-[24px] font-bold font-inter leading-[28px]">{value}</div>
                <div className="text-white text-[14px] font-normal font-inter leading-[20px]">{title}</div>
            </div>
            <div className="flex-1 h-[102px] relative rounded-tr-[12px] rounded-br-[12px]">
                {config.deco}
            </div>
        </div>
    );
}
