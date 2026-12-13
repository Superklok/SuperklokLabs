import React from 'react';
import Image from 'next/image';
import PromoButton from '../PromoButton/PromoButton';
import './Footer.css';

const Footer = () => {
	return (
		<div className='f-wrapper'>
			<div className="container">
				<div className="f-container">
					<div className='f-promo'>
						<span className='f-arrow'>⤵︎</span>
						<span>100% Commercially Usable</span>
						<span>⤵︎</span>
					</div>
					<div className='f-button'>
						<PromoButton/>
					</div>
					<div className='f-icon'>
						<a target='_blank' href='https://www.pond5.com/artist/superklok'>
							<Image 
							src='/superklok.png'
							width={315} 
							height={75}
							alt='superklok'
							loading="eager"/>
						</a>
					</div>
					<span className='text'>Copyright {(new Date().getFullYear())} Superklok Labs</span>
				</div>
			</div>
		</div>
	)
}

export default Footer;