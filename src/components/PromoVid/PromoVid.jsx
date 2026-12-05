'use client'

import React, {useRef} from 'react';
import {motion, useScroll, useTransform} from 'framer-motion';
import './PromoVid.css';

const PromoVid = () => {
	const ref = useRef(null);
	const {scrollYProgress} = useScroll({
		target: ref,
		offset: ['start end', 'end end']
	});
	const scale = useTransform(scrollYProgress, [0,1], [0.6, 1]);

	return (
		<div className='pv-container'>
			<div className='container'>
				<a
					className='pv-link'
					target='_blank'
					href='https://youtu.be/zl8n6uWK3uo'
				>
					<motion.video 
					ref={ref}
					className='pv-video'
					loop 
					muted 
					autoPlay 
					controls=''
					webkit-playsinline="true"
					playsInline
					style={{scale}}>
						<source src='/promo.mp4' type='video/mp4'/>
					</motion.video>
				</a>
			</div>
		</div>
	);
}

export default PromoVid;