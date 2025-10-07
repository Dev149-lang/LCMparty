import { useState, useEffect, useMemo } from 'react';
import ConfettiPiece from './components/confetti.jsx';
import { NumberCharacter } from './components/numbers.jsx';

export default function App() {
    const [num1, setNum1] = useState(3);
    const [num2, setNum2] = useState(4);
    
    const [friends1, setFriends1] = useState([]);
    const [friends2, setFriends2] = useState([]);

    const [lcm, setLcm] = useState(null);
    const [isLcmFound, setIsLcmFound] = useState(false);

    const calculatedLcm = useMemo(() => {
        if (!friends1.length || !friends2.length) return null;
        
        const friends2Set = new Set(friends2);
        const commonFriend = friends1.find(friend => friends2Set.has(friend));
        
        return commonFriend || null;
    }, [friends1, friends2]);

    useEffect(() => {
        if (calculatedLcm && !isLcmFound) {
            setLcm(calculatedLcm);
            setIsLcmFound(true);
        }
    }, [calculatedLcm, isLcmFound]);

    const handleInvite = () => {
        if (isLcmFound || num1 <= 0 || num2 <= 0) return;

        const nextFriend1 = num1 * (friends1.length + 1);
        const nextFriend2 = num2 * (friends2.length + 1);

        setFriends1(prevFriends => [...prevFriends, nextFriend1]);
        setFriends2(prevFriends => [...prevFriends, nextFriend2]);
    };

    const handleReset = () => {
        setFriends1([]);
        setFriends2([]);
        setLcm(null);
        setIsLcmFound(false);
    };

    const handleNum1Change = (e) => {
        const value = parseInt(e.target.value, 10);
        if (value > 0 && value < 100) {
            setNum1(value);
            handleReset();
        }
    };

    const handleNum2Change = (e) => {
        const value = parseInt(e.target.value, 10);
        if (value > 0 && value < 100) {
            setNum2(value);
            handleReset();
        }
    };
    
    const confetti = useMemo(() => {
        if (!isLcmFound) return [];
        const pieces = [];
        const colors = ['#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4', '#009688', '#4caf50', '#8bc34a', '#cddc39', '#ffeb3b', '#ffc107', '#ff9800'];
        for (let i = 0; i < 100; i++) {
            pieces.push({
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100 - 100}%`,
                backgroundColor: colors[Math.floor(Math.random() * colors.length)],
                animation: `fall ${Math.random() * 2 + 3}s linear ${Math.random() * 2}s infinite`
            });
        }
        return pieces;
    }, [isLcmFound]);

    return (
        <div className="min-h-screen bg-sky-100 flex flex-col items-center p-4 sm:p-8 font-sans transition-all duration-500">
            <div className="text-center mb-6">
                <h1 className="text-4xl sm:text-5xl font-bold text-sky-800">LCM Party Quest</h1>
                <p className="text-slate-600 mt-2">Find the first friend the numbers have in common!</p>
            </div>

            <div className="flex gap-4 mb-6 bg-white p-4 rounded-xl shadow-md">
                <div>
                    <label htmlFor="num1" className="block text-center font-semibold text-slate-700">Number 1</label>
                    <input 
                        type="number" 
                        id="num1"
                        value={num1}
                        onChange={handleNum1Change}
                        className="w-24 text-center text-2xl font-bold p-2 border-2 border-teal-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
                        min="1"
                        max="99"
                    />
                </div>
                <div>
                    <label htmlFor="num2" className="block text-center font-semibold text-slate-700">Number 2</label>
                    <input 
                        type="number" 
                        id="num2"
                        value={num2}
                        onChange={handleNum2Change}
                        className="w-24 text-center text-2xl font-bold p-2 border-2 border-pink-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:outline-none"
                        min="1"
                        max="99"
                    />
                </div>
            </div>

            <div className="w-full max-w-4xl grid grid-cols-3 gap-4 items-start">
                <div className="bg-teal-100 p-4 rounded-xl shadow-lg h-full">
                    <div className="flex justify-center mb-4 h-32 items-center">
                       <NumberCharacter number={num1} size="large" baseBg="bg-teal-500" textClass="text-white" />
                    </div>
                    <h3 className="text-center text-teal-800 font-bold mb-2">Friends of {num1}</h3>
                    <div className="flex flex-wrap justify-center items-start gap-2 min-h-[80px]">
                        {friends1.map(friend => (
                            <NumberCharacter key={friend} number={friend} size="small" baseBg="bg-white" textClass="text-teal-800" isLcmHighlight={lcm === friend} />
                        ))}
                    </div>
                </div>

                <div className="bg-white p-4 rounded-xl shadow-lg h-full flex flex-col justify-center items-center min-h-[200px] relative overflow-hidden">
                    <h2 className="text-2xl font-bold text-slate-700 text-center mb-4">Party Zone</h2>
                     {isLcmFound && confetti.map((style, index) => <ConfettiPiece key={index} style={style} />)}
                    {isLcmFound ? (
                        <div className="text-center animate-bounce">
                            <p className="text-slate-600">Common Friend!</p>
                            <div className="text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-yellow-500">{lcm}</div>
                            <p className="mt-2 text-sm font-semibold text-slate-800">The LCM is {lcm}!</p>
                        </div>
                    ) : (
                        <div className="text-center text-slate-400">
                           <p>Waiting for a common friend...</p>
                        </div>
                    )}
                </div>

                <div className="bg-pink-100 p-4 rounded-xl shadow-lg h-full">
                    <div className="flex justify-center mb-4 h-32 items-center">
                        <NumberCharacter number={num2} size="large" baseBg="bg-pink-500" textClass="text-white" />
                    </div>
                    <h3 className="text-center text-pink-800 font-bold mb-2">Friends of {num2}</h3>
                    <div className="flex flex-wrap justify-center items-start gap-2 min-h-[80px]">
                        {friends2.map(friend => (
                           <NumberCharacter key={friend} number={friend} size="small" baseBg="bg-white" textClass="text-pink-800" isLcmHighlight={lcm === friend} />
                        ))}
                    </div>
                </div>
            </div>

            <div className="mt-8 flex gap-4">
                <button 
                    onClick={handleInvite} 
                    disabled={isLcmFound || num1 <= 0 || num2 <= 0}
                    className="px-8 py-3 bg-gradient-to-r from-green-400 to-blue-500 text-white font-bold text-lg rounded-full shadow-lg transform hover:scale-105 transition-transform duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
                >
                    Invite Friends
                </button>
                <button 
                    onClick={handleReset}
                    className="px-8 py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold text-lg rounded-full shadow-lg transform hover:scale-105 transition-transform duration-200"
                >
                    New Party
                </button>
            </div>
            
             <style>{`
                 @keyframes fall {
                     to {
                         transform: translateY(150vh) rotate(360deg);
                     }
                 }
                 .animate-bounce {
                     animation: bounce 1s infinite;
                 }
             `}</style>
        </div>
    );
}