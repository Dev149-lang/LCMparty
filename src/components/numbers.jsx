import React from 'react';


export const NumberCharacter = ({ number, size, baseBg, textClass, isLcmHighlight }) => {
    const isLarge = size === 'large';

    
    const containerSize = isLarge ? 'h-32 w-24' : 'h-16 w-12';
    const headSize = isLarge ? 'h-16 w-16' : 'h-8 w-8';
    const eyeSize = isLarge ? 'h-2 w-2' : 'h-1 w-1';
    const eyeGap = isLarge ? 'gap-3' : 'gap-1.5';
    const bodySize = isLarge ? 'h-20 w-24' : 'h-10 w-12';
    const bodyTop = isLarge ? 'top-12' : 'top-6';
    const textSize = isLarge ? 'text-4xl' : 'text-lg';

    // Classes for the highlight effect when an LCM is found
    const highlightRingClasses = isLcmHighlight ? 'ring-4 ring-yellow-500 scale-110' : '';
    const shirtHighlightClasses = isLcmHighlight ? 'bg-yellow-400 text-black' : `${baseBg} ${textClass}`;

    return (
        <div className={`relative ${containerSize} transition-all duration-300 transform ${highlightRingClasses} rounded-xl flex-shrink-0`}>
            {/* Doll Head */}
            <div className={`absolute left-1/2 -translate-x-1/2 ${headSize} top-0 bg-orange-200 rounded-full border-2 border-slate-700 z-10 flex justify-center items-center`}>
                <div className={`flex ${eyeGap}`}>
                    <div className={`${eyeSize} bg-slate-800 rounded-full`}></div>
                    <div className={`${eyeSize} bg-slate-800 rounded-full`}></div>
                </div>
            </div>
            {/* Doll Body (Shirt) */}
            <div className={`absolute left-1/2 -translate-x-1/2 ${bodySize} ${bodyTop} ${shirtHighlightClasses} rounded-lg flex justify-center items-center font-bold shadow-md`}>
                <span className={textSize}>{number}</span>
            </div>
        </div>
    );
};