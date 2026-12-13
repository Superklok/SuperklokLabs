import React from 'react';
import Image from 'next/image';
import './PromoButton.css';

const PromoButton = () => {
	return (
		<div>		
			{/* Button Text */}
			<a 
			className='p-link'
			target='_blank'
			href='https://github.com/Superklok/TrenchPetals'>
				<div className='p-container'>
					<span>FREE Game Boilerplate</span>

					{/* Superklok Icon */}
					<Image 
					className='p-icon'
					src='/PromoButton/SuperklokIcon.jpg' 
					alt='FREE Game Boilerplate' 
					width={55} 
					height={55}/>
				</div>
			</a>
		</div>
	);
}

export default PromoButton;