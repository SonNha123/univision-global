import { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate, AnimatePresence } from 'framer-motion';

const TILT = 55;

const PLANETS = [
    {
        id: 'univi',
        name: 'UNIVI',
        src: '/uni/vi.png',
        logoSrc: '/uni/univi.png',
        tagline: 'Kết nối thị trường',
        description: 'Kết nối cơ hội kinh doanh, mở rộng hệ thống phân phối toàn cầu.',
        sizeClass: 'w-16 h-16 sm:w-26 sm:h-26 md:w-28 md:h-28',
        orbitSize: '75%',
        duration: 48,
        glow: 'rgba(59, 130, 246, 0.8)', // blue-500 glow
        textColor: 'text-blue-400',
        borderColor: 'border-blue-500/40',
        startAngle: 0,
        sizeAdjustment: 1.0 // Base perfect square (2048x2048)
    },
    {
        id: 'unigreen',
        name: 'UNIGREEN',
        src: '/uni/green.png',
        logoSrc: '/uni/unigreen.png',
        tagline: 'Giá trị sản phẩm',
        description: 'Tạo ra những sản phẩm chất lượng, đáp ứng nhu cầu và mang lại giá trị thiết thực.',
        sizeClass: 'w-16 h-16 sm:w-26 sm:h-26 md:w-28 md:h-28',
        orbitSize: '75%',
        duration: 48,
        glow: 'rgba(16, 185, 129, 0.8)', // green-500 glow
        textColor: 'text-green-400',
        borderColor: 'border-green-500/40',
        startAngle: 90,
        sizeAdjustment: 1.01 // Almost square (2048x2086)
    },
    {
        id: 'unicare',
        name: 'UNICARE',
        src: '/uni/care.png',
        logoSrc: '/uni/unicare.png',
        tagline: 'Chăm sóc sức khỏe',
        description: 'Hệ sinh thái chăm sóc sức khỏe chủ động, hướng tới cộng đồng khỏe mạnh và bền vững.',
        sizeClass: 'w-16 h-16 sm:w-26 sm:h-26 md:w-28 md:h-28',
        orbitSize: '75%',
        duration: 48,
        glow: 'rgba(234, 179, 8, 0.8)', // yellow-500 glow
        textColor: 'text-yellow-400',
        borderColor: 'border-yellow-500/40',
        startAngle: 180,
        sizeAdjustment: 1.15 // wider than tall canvas compensation (2232x1920)
    },
    {
        id: 'unione',
        name: 'UNIONE',
        src: '/uni/one.png',
        logoSrc: '/uni/unione.png',
        tagline: 'Phát triển con người',
        description: 'Đào tạo kĩ năng, giáo dục, tài chính, phát triển lãnh đạo và cài đặt tâm thức.',
        sizeClass: 'w-16 h-16 sm:w-26 sm:h-26 md:w-28 md:h-28',
        orbitSize: '75%',
        duration: 48,
        glow: 'rgba(239, 68, 68, 0.8)', // red-500 glow
        textColor: 'text-red-400',
        borderColor: 'border-red-500/40',
        startAngle: 270,
        sizeAdjustment: 1.22 // taller than wide canvas compensation (1760x2378)
    },
];

const PlanetNode = ({ 
    planet, 
    hoveredPlanet, 
    setHoveredPlanet, 
    activePlanet, 
    setActivePlanet 
}: any) => {
    const isHovered = hoveredPlanet === planet.id;
    const isActive = activePlanet === planet.id;
    const isOtherHovered = hoveredPlanet !== null && hoveredPlanet !== planet.id;

    // Create a high-performance continuous Motion Value for the orbit angle
    const angle = useMotionValue(planet.startAngle);

    useEffect(() => {
        // Animate the orbit angle seamlessly from start to loop end at 120 FPS
        const controls = animate(angle, planet.startAngle + 360, {
            duration: planet.duration,
            ease: 'linear',
            repeat: Infinity,
        });
        return () => controls.stop();
    }, [angle, planet.startAngle, planet.duration]);

    // Mapped rotation and upright counter-rotation
    const orbitRotation = angle;
    const counterRotation = useTransform(angle, (val) => -val);

    const scale = useTransform(angle, (val) => {
        const normAngle = ((val % 360) + 360) % 360;
        const rad = (normAngle * Math.PI) / 180;
        return 0.65 - 0.3 * Math.cos(rad);
    });

    // opacity: ranges from 0.75x (slightly hazy/faint in distance) to 1.0x (crisp, clear in foreground)
    const opacity = useTransform(angle, (val) => {
        const normAngle = ((val % 360) + 360) % 360;
        const rad = (normAngle * Math.PI) / 180;
        return 0.87 - 0.13 * Math.cos(rad); // 0.74 to 1.0 opacity depth haze
    });

    // zIndex: ranges from 10 (furthest back, rotating behind central logo) to 30 (front, rotating in front of logo)
    const zIndex = useTransform(angle, (val) => {
        const normAngle = ((val % 360) + 360) % 360;
        const rad = (normAngle * Math.PI) / 180;
        return Math.round(20 - 10 * Math.cos(rad)); // 10 to 30 depth sorting
    });

    return (
        <motion.div
            className="absolute flex items-center justify-center pointer-events-none"
            style={{ 
                width: planet.orbitSize, 
                height: planet.orbitSize, 
                transformStyle: 'preserve-3d',
                zIndex: zIndex // Hardware-accelerated 3D Depth Sorting!
            }}
        >
            <motion.div
                className="absolute w-full h-full"
                style={{ 
                    transformStyle: 'preserve-3d',
                    rotateZ: orbitRotation
                }}
            >
                {/* Visual trail point */}
                <div
                    className="absolute w-full h-full z-10"
                    style={{ transform: 'rotateZ(-24deg)', transformStyle: 'preserve-3d' }}
                >
                    <div
                        className="absolute top-0 left-1/2"
                        style={{ transform: 'translate(-50%, -50%)', transformStyle: 'preserve-3d' }}
                    >
                        <div style={{ transform: `rotateX(${-TILT}deg) translateZ(8px)`, transformStyle: 'preserve-3d' }}>
                            <motion.div
                                className="w-1.5 h-1.5 sm:w-2.5 sm:h-2.5 rounded-full"
                                style={{
                                    backgroundColor: planet.glow,
                                    boxShadow: `0 0 15px ${planet.glow}, 0 0 25px ${planet.glow}, 0 0 40px ${planet.glow}`
                                }}
                                animate={{ scale: [0.8, 1.3, 0.8] }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                            />
                        </div>
                    </div>
                </div>

                {/* Planet Sphere Node */}
                <div
                    className="absolute top-0 left-1/2 z-20"
                    style={{ transform: 'translate(-50%, -50%)', transformStyle: 'preserve-3d' }}
                >
                    <motion.div
                        style={{ 
                            transformStyle: 'preserve-3d',
                            rotateZ: counterRotation
                        }}
                    >
                        <div style={{ transform: `rotateX(${-TILT}deg) translateZ(18px)`, transformStyle: 'preserve-3d' }}>
                            {/* Perspective scaling layer */}
                            <motion.div
                                style={{
                                    scale: scale, // Dynamic orbital size based on 3D depth
                                    opacity: opacity, // Dynamic distance mist haze
                                }}
                            >
                                {/* Size Normalization Compensation Layer */}
                                <div
                                    style={{
                                        transform: `scale(${planet.sizeAdjustment})`,
                                        transformStyle: 'preserve-3d'
                                    }}
                                    className="w-full h-full flex items-center justify-center"
                                >
                                    {/* Hover / Click interaction scale layer */}
                                    <motion.div
                                        className={`relative ${planet.sizeClass} pointer-events-auto flex items-center justify-center cursor-pointer rounded-full`}
                                        onMouseEnter={() => setHoveredPlanet(planet.id)}
                                        onMouseLeave={() => setHoveredPlanet(null)}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setActivePlanet(isActive ? null : planet.id);
                                        }}
                                        animate={{
                                            scale: (isHovered || isActive) ? 1.15 : 1.0,
                                            opacity: isOtherHovered ? 0.45 : 1.0,
                                            filter: (isHovered || isActive) ? `drop-shadow(0 0 30px ${planet.glow})` : 'drop-shadow(0 0 8px rgba(255,255,255,0.05))'
                                        }}
                                        transition={{ duration: 0.25 }}
                                    >
                                        <motion.div
                                            className="absolute inset-[-15%] rounded-full pointer-events-none z-0"
                                            style={{
                                                background: `radial-gradient(circle at center, ${planet.glow} 0%, rgba(255,255,255,0) 65%)`,
                                                filter: 'blur(6px)',
                                            }}
                                            animate={{
                                                opacity: (isHovered || isActive) ? [0.8, 1.1, 0.8] : [0.45, 0.65, 0.45],
                                                scale: (isHovered || isActive) ? [1.02, 1.12, 1.02] : [0.96, 1.03, 0.96]
                                            }}
                                            transition={{
                                                duration: 3 + Math.random() * 2,
                                                repeat: Infinity,
                                                ease: "easeInOut"
                                            }}
                                        />
                                        <img
                                            src={planet.src}
                                            alt={planet.name}
                                            className="w-full h-full object-contain relative z-10"
                                        />
                                        
                                        {/* Always-visible Planet Name Label */}
                                        <motion.div
                                            className="absolute -bottom-9 whitespace-nowrap px-3.5 py-1.5 bg-[#020408]/85 border rounded-full text-white text-[10px] sm:text-xs font-bold tracking-widest pointer-events-none z-40"
                                            animate={{
                                                opacity: isOtherHovered ? 0.4 : 1,
                                                borderColor: (isHovered || isActive) ? planet.glow : 'rgba(255,255,255,0.15)',
                                                boxShadow: (isHovered || isActive) ? `0 0 15px ${planet.glow}` : '0 4px 10px rgba(0,0,0,0.3)',
                                                scale: (isHovered || isActive) ? 1.08 : 1.0,
                                                y: (isHovered || isActive) ? 4 : 0
                                            }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            {planet.name}
                                        </motion.div>
                                    </motion.div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </motion.div>
    );
};

interface EcosystemOrbitProps {
    hoveredPlanet: string | null;
    setHoveredPlanet: (id: string | null) => void;
    activePlanet: string | null;
    setActivePlanet: (id: string | null) => void;
}

export function EcosystemOrbit({
    hoveredPlanet: parentHoveredPlanet,
    setHoveredPlanet: parentSetHoveredPlanet,
    activePlanet: parentActivePlanet,
    setActivePlanet: parentSetActivePlanet
}: EcosystemOrbitProps) {
    // Fallback to local state if props are not provided
    const [localHovered, setLocalHovered] = useState<string | null>(null);
    const [localActive, setLocalActive] = useState<string | null>(null);

    const hoveredPlanet = parentHoveredPlanet !== undefined ? parentHoveredPlanet : localHovered;
    const setHoveredPlanet = parentSetHoveredPlanet || setLocalHovered;
    const activePlanet = parentActivePlanet !== undefined ? parentActivePlanet : localActive;
    const setActivePlanet = parentSetActivePlanet || setLocalActive;

    const displayedPlanetId = hoveredPlanet || activePlanet;
    const displayedPlanet = PLANETS.find(p => p.id === displayedPlanetId);

    return (
        <div 
            className="relative w-full max-w-[500px] sm:max-w-[700px] md:max-w-[1000px] aspect-[1.1/1] sm:aspect-[16/7] flex items-center justify-center mx-auto mt-0 mb-2 sm:mt-0 sm:mb-4 z-20 overflow-visible perspective-[1500px]"
            onClick={() => setActivePlanet(null)} // Clear active on clicking parent empty space
        >
            <motion.div
                className="absolute w-[110%] sm:w-[100%] aspect-square flex items-center justify-center bg-transparent"
                style={{ transformStyle: 'preserve-3d', transform: `rotateX(${TILT}deg)` }}
            >
                {/* Orbit track */}
                <motion.div
                    className="absolute rounded-full border-[8.5px] border-white/30"
                    style={{
                        width: '75%',
                        height: '75%',
                    }}
                    animate={{
                        boxShadow: [
                            '0 0 20px rgba(255, 255, 255, 0.15), inset 0 0 20px rgba(255, 255, 255, 0.15)',
                            '0 0 40px rgba(255, 255, 255, 0.35), inset 0 0 30px rgba(255, 255, 255, 0.3)',
                            '0 0 20px rgba(255, 255, 255, 0.15), inset 0 0 20px rgba(255, 255, 255, 0.15)'
                        ],
                        borderColor: [
                            'rgba(255, 255, 255, 0.25)',
                            'rgba(255, 255, 255, 0.45)',
                            'rgba(255, 255, 255, 0.25)'
                        ]
                    }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                />
                <div
                    className="absolute rounded-full border border-dashed border-white/10"
                    style={{
                        width: '78%',
                        height: '78%',
                        boxShadow: '0 0 15px rgba(255, 255, 255, 0.05)'
                    }}
                />
                
                {/* Central Star Core / Hover Details Card - Fixed on top with z-index 50! */}
                <div
                    className="absolute flex items-center justify-center pointer-events-none"
                    style={{ transformStyle: 'preserve-3d', zIndex: 50 }}
                >
                    <motion.div
                        style={{ transform: `rotateX(${-TILT}deg)`, transformStyle: 'preserve-3d' }}
                        className="relative w-36 h-36 sm:w-56 sm:h-56 flex items-center justify-center"
                    >
                        {/* 1. Ambient Glow Backlight based on displayed planet's glow color */}
                        <motion.div
                            className="absolute inset-[-15%] rounded-full pointer-events-none z-0"
                            style={{
                                background: displayedPlanet 
                                    ? `radial-gradient(circle, ${displayedPlanet.glow} 0%, rgba(0,0,0,0) 70%)` 
                                    : 'radial-gradient(circle, rgba(212,168,67,0.22) 0%, rgba(0,0,0,0) 70%)',
                                filter: 'blur(12px)',
                            }}
                            animate={{
                                scale: [1, 1.1, 1],
                                opacity: [0.6, 0.8, 0.6]
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        />

                        {/* 2. Glassmorphic Central Circle Container */}
                        <div
                            className={`relative w-full h-full rounded-full flex flex-col items-center justify-center z-10 border p-3.5 sm:p-5 text-center transition-all duration-500 bg-[#02040a]/90 backdrop-blur-md ${
                                displayedPlanet 
                                    ? displayedPlanet.borderColor 
                                    : 'border-white/15'
                            }`}
                            style={{
                                boxShadow: displayedPlanet 
                                    ? `0 0 35px ${displayedPlanet.glow}, inset 0 0 15px ${displayedPlanet.glow}` 
                                    : '0 10px 40px rgba(0, 0, 0, 0.6), inset 0 0 10px rgba(255,255,255,0.05)',
                            }}
                        >
                            {/* Inner content switcher with smooth fade in/out */}
                            <AnimatePresence mode="wait">
                                {!displayedPlanet ? (
                                    /* DEFAULT CORE: Univision Global Logo */
                                    <motion.div
                                        key="default-core"
                                        initial={{ opacity: 0, scale: 0.85 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.85 }}
                                        transition={{ duration: 0.3 }}
                                        className="w-24 h-24 sm:w-40 sm:h-40 flex items-center justify-center"
                                    >
                                        <img
                                            src="/uni/global.png"
                                            alt="Star Core"
                                            className="w-full h-full object-contain filter drop-shadow-[0_0_15px_rgba(212,168,67,0.3)] animate-pulse"
                                        />
                                    </motion.div>
                                ) : (
                                    /* ACTIVE PLANET DETAIL */
                                    <motion.div
                                        key={displayedPlanet.id}
                                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: -10, scale: 0.9 }}
                                        transition={{ duration: 0.3, ease: 'easeOut' }}
                                        className="flex flex-col items-center justify-center w-full h-full"
                                    >
                                        {/* Planet Icon */}
                                        <motion.div
                                            className="w-12 h-12 sm:w-20 sm:h-20 flex items-center justify-center mb-1 sm:mb-2"
                                            animate={{ y: [0, -4, 0] }}
                                            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                                        >
                                            <img
                                                src={displayedPlanet.logoSrc}
                                                alt={displayedPlanet.name}
                                                className="w-full h-full object-contain filter drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)]"
                                            />
                                        </motion.div>

                                        {/* Planet Name */}
                                        <h4 className={`text-xs sm:text-base font-bold font-barlow tracking-widest uppercase mb-0.5 sm:mb-1 ${displayedPlanet.textColor}`}>
                                            {displayedPlanet.name}
                                        </h4>

                                        {/* Planet Tagline */}
                                        <span className="text-[8px] sm:text-[11px] font-montserrat font-bold text-white tracking-wide max-w-[95%] uppercase leading-tight">
                                            {displayedPlanet.tagline}
                                        </span>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>

                {/* Orbiting Planet Nodes */}
                <div className="absolute inset-0 flex items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
                    {PLANETS.map((planet) => (
                        <PlanetNode
                            key={planet.id}
                            planet={planet}
                            hoveredPlanet={hoveredPlanet}
                            setHoveredPlanet={setHoveredPlanet}
                            activePlanet={activePlanet}
                            setActivePlanet={setActivePlanet}
                        />
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
