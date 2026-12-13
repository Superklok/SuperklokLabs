import React from 'react';
import SlickSlider from './SlickSlider';
import {motion} from 'framer-motion';
import {descVariants, tagVariants, titleVariants} from '@/src/Utils/animation';
import './Products.css';

const Products = () => {
	return (
		<div className='oc-wrapper'>
			<div className='container'>
				<div className='oc-container'>
					<div className='oc-head'>
						<motion.span 
						variants={tagVariants}
						initial='offscreen'
						whileInView={'onscreen'}
						className='tag'>Products</motion.span>
						<motion.span 
						initial='offscreen'
						whileInView={'onscreen'}
						variants={titleVariants}
						className='title'>Take a peek at our experiments!</motion.span>
						<motion.span 
						initial='offscreen'
						whileInView={'onscreen'}
						variants={descVariants}
						className='desc'>
						<div className='oc-desc'>
							<span>Bespoke versions available on</span>
							<span>&nbsp;</span>
							<span><a
								target='_blank'
								className='oc-link'
								href='https://www.upwork.com/freelancers/~01a2b86360ffeb733e'
							>Upwork</a></span>
						</div>
						</motion.span>
					</div>
				</div>

				{/* Slick Slider */}
				<motion.div
				variants={tagVariants}
				initial='offscreen'
				whileInView={'onscreen'}>
					<SlickSlider/>
				</motion.div>
			</div>
		</div>
	)
}

export default Products;