import React from 'react';
import Image from 'next/image';
import {ConnectFeatures} from '@/src/Utils/data';
import {motion} from 'framer-motion';
import {containerVariants, descVariants, tagVariants, titleVariants} from '@/src/Utils/animation';
import './Connect.css';

const Connect = () => {
	return (
		<div className='c-wrapper'>
			<div className='container'>
				<div className='c-container'>

					{/* Head */}
					<div className='c-head'>
						<motion.span 
						variants={tagVariants}
						initial='offscreen'
						whileInView={'onscreen'}
						className='tag'>Connect With Us</motion.span>
						<motion.span 
						initial='offscreen'
						whileInView={'onscreen'}
						variants={titleVariants}
						className='c-latest'>For The Latest<br className='c-break'/> Superklok Labs Releases</motion.span>
						<motion.span 
						initial='offscreen'
						whileInView={'onscreen'}
						variants={descVariants}
						className='c-text'>Fresh content is constantly being uploaded to all Superklok Labs social media pages. Download the highest quality 
						<a
							target='_blank'
							className='c-link'
							href='https://superklok.bandcamp.com'
						> Superklok Music Tracks FREE </a>of charge and use them as background music in all your projects. Try our creations, like  
						<a
							target='_blank'
							className='c-link'
							href='https://github.com/Superklok/UltraMPV'
						> UltraMPV </a> — the best video player in the world. Let's get connected!</motion.span>
					</div>

					{/* Features */}
					<div className='c-features'>
						{
							ConnectFeatures.map((feature, i)=> (
								<motion.div 
								initial='offscreen'
								whileInView='onscreen'
								variants={containerVariants((i+1)*0.1)}
								key={i} 
								className='c-feature'>
									<a target='_blank' href={feature.link}>
										<Image 
										className='c-icon'
										src={feature.icon} 
										alt='feature' 
										width={128} 
										height={128}
										style={{ width: "100%", height: "auto" }}/>
									</a>
									<a className='c-title' target='_blank' href={feature.link}>{feature.title}</a>
									<span className='text'>{feature.desc}</span>
								</motion.div>
							))
						}
					</div>
				</div>
			</div>
		</div>
	)
}

export default Connect;