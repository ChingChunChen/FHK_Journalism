
import React from 'react';
import { ArrowDownIcon } from './icons';

export const CareerMap: React.FC = () => {
    return (
        <>
            <div className="mb-16">
                <h3 className="text-2xl font-bold text-center text-gray-800 mb-8">課程設計 VS 部隊崗位 (無縫接軌)</h3>
                <div className="max-w-4xl mx-auto p-6 bg-gray-50 rounded-lg shadow-inner">
                    <div className="text-center mb-6">
                        <span className="inline-block bg-blue-800 text-white font-bold text-xl px-6 py-2 rounded-full shadow-lg">國防大學 新聞學系</span>
                    </div>
                    <div className="flex justify-center items-center mb-6">
                        <ArrowDownIcon className="w-8 h-8 text-blue-400" />
                    </div>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-white p-6 rounded-lg border-l-4 border-red-600 shadow-md">
                            <h4 className="text-xl font-bold text-red-700 mb-3">文宣傳播組</h4>
                            <p className="text-gray-600 mb-4">學習：影音敘事、新聞編採、社群經營、<strong className="text-red-700">AI內容產製</strong></p>
                            <ArrowDownIcon className="w-6 h-6 text-gray-400 mx-auto my-3" />
                            <p className="font-bold text-gray-800">未來崗位：</p>
                            <ul className="list-disc list-inside text-gray-700 mt-2 space-y-2">
                                <li><strong>軍事媒體單位 (軍聞社、漢聲電台、青年日報)</strong></li>
                                <li><strong>國防部文宣心戰處、各軍種文宣心戰部門</strong></li>
                            </ul>
                        </div>
                        <div className="bg-white p-6 rounded-lg border-l-4 border-blue-600 shadow-md">
                            <h4 className="text-xl font-bold text-blue-700 mb-3">公共事務組</h4>
                            <p className="text-gray-600 mb-4">學習：公關策略、危機管理、整合行銷、<strong className="text-blue-700">數據輿情分析</strong></p>
                            <ArrowDownIcon className="w-6 h-6 text-gray-400 mx-auto my-3" />
                            <p className="font-bold text-gray-800">未來崗位：</p>
                            <ul className="list-disc list-inside text-gray-700 mt-2 space-y-2">
                                <li><strong>國防部軍事新聞處</strong></li>
                                <li><strong>各軍種公共事務部門</strong></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            
            <div>
                <h3 className="text-2xl font-bold text-center text-gray-800 mb-12">清晰透明的職涯藍圖 (1-22+ 年)</h3>
                <div className="relative">
                    <div className="absolute w-full h-1 bg-blue-300 top-1/2 -translate-y-1/2 left-0 hidden md:block" aria-hidden="true"></div>
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4 w-full relative">
                        <div className="text-center p-2">
                            <div className="w-full h-40 md:h-44 bg-white border-4 border-blue-600 rounded-lg flex flex-col justify-center items-center shadow-lg p-2">
                                <span className="text-xs text-gray-600">1-4年</span>
                                <span className="font-bold text-lg text-blue-700 my-1">少尉/中尉</span>
                                <span className="text-sm">擔任排長、輔導長</span>
                            </div>
                        </div>
                        <div className="text-center p-2">
                            <div className="w-full h-40 md:h-44 bg-white border-4 border-blue-600 rounded-lg flex flex-col justify-center items-center shadow-lg p-2">
                                <span className="text-xs text-gray-600">4-8年</span>
                                <span className="font-bold text-lg text-blue-700 my-1">上尉</span>
                                <span className="text-sm">擔任政戰官、新聞官、心戰官</span>
                            </div>
                        </div>
                        <div className="text-center p-2">
                            <div className="w-full h-40 md:h-44 bg-white border-4 border-blue-600 rounded-lg flex flex-col justify-center items-center shadow-lg p-2">
                                <span className="text-xs text-gray-600">8-12年</span>
                                <span className="font-bold text-lg text-blue-700 my-1">少校</span>
                                <span className="text-sm">擔任營輔導長、政戰官等</span>
                            </div>
                        </div>
                        <div className="text-center p-2">
                            <div className="w-full h-40 md:h-44 bg-white border-4 border-blue-600 rounded-lg flex flex-col justify-center items-center shadow-lg p-2">
                                <span className="text-xs text-gray-600">12-22年</span>
                                <span className="font-bold text-lg text-blue-700 my-1">中校/上校</span>
                                <span className="text-sm">擔任旅處長、組長等領導職務</span>
                            </div>
                        </div>
                        <div className="text-center p-2">
                            <div className="w-full h-40 md:h-44 bg-white border-4 border-yellow-500 rounded-lg flex flex-col justify-center items-center shadow-xl p-2">
                                <span className="text-xs text-gray-600">22年+</span>
                                <span className="font-bold text-lg text-yellow-700 my-1">少將/中將</span>
                                <span className="text-sm">擔任軍團主任、發言人、高階幕僚等職務</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};
