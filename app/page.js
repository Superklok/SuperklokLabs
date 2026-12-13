'use client'

import dynamic from 'next/dynamic';
import {Navbar} from '@/src/components/Navbar/Navbar';
import Landing from '@/src/components/Landing/Landing';
import PromoVid from '@/src/components/PromoVid/PromoVid';
import OurServices from '@/src/components/OurServices/OurServices';
import Connect from '@/src/components/Connect/Connect';
import Specialties from '@/src/components/Specialties/Specialties';
import About from '@/src/components/About/About';
import Footer from '@/src/components/Footer/Footer';
import {motion, useAnimation} from 'framer-motion';
import './page.css';

const Products = dynamic(
	() => import('@/src/components/Products/Products'),
	{
		ssr: false,
		loading: () => <div className="slider-skeleton" style={{ minHeight: '400px' }} />
	}
);

export default function Home() {
	const controls = useAnimation();

	return (
		<motion.div className='app' animate={controls}>
			<Navbar/>
			<Landing/>
			<PromoVid/>
			<OurServices/>
			<motion.div
			onViewportEnter={()=> controls.start({
				backgroundColor: 'var(--secondary-color)'
			})}
			onViewportLeave={()=> controls.start({
				backgroundColor: 'var(--background)'
			})}
			viewport={{amount: 0.4}}
			>
				<Connect/>
			</motion.div>
			<Specialties/>
			<motion.div
			onViewportEnter={()=> controls.start({
				backgroundColor: 'var(--primary-color)'
			})}
			onViewportLeave={()=> controls.start({
				backgroundColor: 'var(--background)'
			})}
			viewport={{amount: 0.4}}
			>
				<About/>
			</motion.div>
			<Products/>
			<Footer/>
		</motion.div>
	);
}