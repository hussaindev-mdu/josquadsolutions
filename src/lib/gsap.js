import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)
ScrollTrigger.config({ ignoreMobileResize: true })

export const EASE = 'expo.out' // closest GSAP ease to cubic-bezier(0.16, 1, 0.3, 1)
export { gsap, ScrollTrigger, useGSAP }
