"use client";



import React, { useState, useEffect } from 'react'
import { FaStar } from "react-icons/fa"
import '../../css/HomeComponentsCss/HomeBanner.css'
import GhostFibers from './GhostFibers'


export default function HomeBanner() {
    const words = ['Brilliance', 'Business', 'Boost']
    const [wordIndex, setWordIndex] = useState(0)
    const [animKey, setAnimKey] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setWordIndex(prev => (prev + 1) % words.length)
            setAnimKey(prev => prev + 1)
        }, 2500)
        return () => clearInterval(interval)
    }, [])

    const currentWord = words[wordIndex]

    const [canPlayVideo, setCanPlayVideo] = useState(false)

    useEffect(() => {
        if (document.readyState === 'complete') {
            setCanPlayVideo(true)
            return
        }
        const onLoad = () => setCanPlayVideo(true)
        window.addEventListener('load', onLoad)
        return () => window.removeEventListener('load', onLoad)
    }, [])

  return (
    <div className='hero_container'>
        <div className="hero-bg">
            <GhostFibers
                lineColor="#140E35"
                glowColor="#3437A0"
                speed={0.2}
                scale={2}
                rotation={0}
                rotationSpeed={0.25}
                layers={1}
                waveAmplitude={0.015}
                waveFrequency={4.15}
                waveSpeed={0.15}
                layerSpeed={0.08}
                twist={0.1}
                twistFrequency={5}
                twistSpeed={1.2}
                lineFrequency={5}
                lineSpacing={2}
                lineSharpness={16}
                glowFalloff={10}
                glowIntensity={1.6}
                brightness={2}
                blueBoost={1.25}
                vignette={0.8}
                grain={0.05}
                dpr={0.75}
                lightMode={false}
                fps={60}
                paused={false}
            />
        </div>
        <div className="hero">
            <div className="topHero">
                <span className='sub-heading-white'>Welcome To Business Anatomy</span>
                <h1 className='head-text-white hero-banner-heading'>
                    Building *&nbsp;
                    <span className='animatedWord' key={animKey}>
                        {currentWord.split('').map((letter, i) => (
                            <span key={i} className='letter' style={{ animationDelay: `${i * 0.07}s` }}>
                                {letter}
                            </span>
                        ))}
                    </span>
                </h1>
                <span className='para-text-white'>A place where ambition meets structure and ideas turn into impact. We build the frameworks, strategies, and systems that help businesses grow stronger and smarter. Together, we shape the anatomy of lasting success.</span>
            </div>

            <div className="bottomHero">
                    <div className="video">
                    {canPlayVideo && (
                        <video autoPlay muted loop playsInline>
                            <source src="/videos/homeBanner/banner.mp4" type="video/mp4" />
                        </video>
                    )}
                </div>
            </div>
        </div>
    </div>
  )
}