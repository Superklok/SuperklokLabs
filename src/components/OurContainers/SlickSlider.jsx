"use client";

import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Image from 'next/image';
import { ContainerData } from '@/src/Utils/data';

const SlickSlider = () => {
	// Dynamically calculate the precise slide layout alignment
	const handleAlignmentSetting = React.useCallback((viewSize, snapSize) => {
		if (typeof window !== 'undefined') {
			// Center slot alignment layout for desktop 3-column view
			if (window.innerWidth >= 1024) return (viewSize - snapSize) / 2;
			// Aligns the active targeted slide to the left for tablet view
			if (window.innerWidth >= 769 && window.innerWidth <= 1023) return 0;
			// Centers the single card layout for mobile view
			return (viewSize - snapSize) / 2;
		}
		return (viewSize - snapSize) / 2;
	}, []);

	const total = ContainerData.length;

	const [emblaRef, emblaApi] = useEmblaCarousel({
		loop: true,
		align: handleAlignmentSetting,
		containScroll: false,
		startIndex: total,
		skipSnaps: false,
		duration: 45
	});
	
	const [currentSlide, setCurrentSlide] = React.useState(0);
	const [mounted, setMounted] = React.useState(false);

	const onSelect = React.useCallback(() => {
		if (!emblaApi) return;
		const baseLength = ContainerData.length;
		const activeSnap = emblaApi.selectedScrollSnap();
		setCurrentSlide(activeSnap % baseLength);
	}, [emblaApi]);

	React.useEffect(() => {
		setMounted(true);
		if (!emblaApi) return;
		onSelect();
		emblaApi.on('select', onSelect);
		emblaApi.on('reInit', onSelect);
	}, [emblaApi, onSelect]);

	// Custom step handler that makes the tracker physically spin through all projects one-by-one
	const handleScrollTo = (targetIndex) => {
		if (!emblaApi) return;

		const total = ContainerData.length;
		const activeSnap = emblaApi.selectedScrollSnap();
		const currentBaseChunk = Math.floor(activeSnap / total) * total;
		
		// Calculates precise absolute target index within buffered tracking rows
		const targetSnap = currentBaseChunk + targetIndex;

		if (Math.abs(targetSnap - activeSnap) > 1) {
			// Modify fluid speed based on target slide index distance
			const steps = Math.abs(targetSnap - activeSnap);
			const velocity = Math.max(12, 45 - steps * 2);
			
			// Updates fluid speed and smoothly scrolls to the target slide
			emblaApi.reInit({ duration: velocity });
			emblaApi.scrollTo(targetSnap);

			// Restores original fluid speed after target slide settles completely
			const handleTransitionEnd = () => {
				if (emblaApi) {
					emblaApi.reInit({ duration: 45 });
				}
				emblaApi.off('settle', handleTransitionEnd);
			};

			emblaApi.on('settle', handleTransitionEnd);
		} else {
			emblaApi.scrollTo(targetSnap);
		}
	};

	const renderPaginationNumbers = () => {
		const paginationNumbers = [];

		paginationNumbers.push(
			<li
				key={0}
				className={currentSlide === 0 ? 'active' : ''}
				onClick={() => handleScrollTo(0)}
			>
				1
			</li>
		);

		for (let i = 1; i < ContainerData.length - 1; i++) {
			if (i >= currentSlide - 1 && i <= currentSlide + 1) {
				paginationNumbers.push(
					<li
						key={i}
						className={currentSlide === i ? 'active' : ''}
						onClick={() => handleScrollTo(i)}
					>
						{i + 1}
					</li>
				);
			} else if (i === currentSlide - 2 || i === currentSlide + 2) {
				paginationNumbers.push(
					<li key={i} className="ellipsis">
						...
					</li>
				);
			}
		}

		if (ContainerData.length > 1) {
			const lastIdx = ContainerData.length - 1;
			paginationNumbers.push(
				<li
					key={lastIdx}
					className={currentSlide === lastIdx ? 'active' : ''}
					onClick={() => handleScrollTo(lastIdx)}
				>
					{ContainerData.length}
				</li>
			);
		}

		return paginationNumbers;
	};

	if (!mounted) {
		return <div className="slider-skeleton" style={{ minHeight: '400px' }} />;
	}

	// Structural Cloned Buffer: Blends three array frames seamlessly to feed Embla's timeline queue
	const tripleBufferData = [...ContainerData, ...ContainerData, ...ContainerData];

	return (
		<div className="embla-wrapper" style={{ width: '100%', position: 'relative' }}>
			<div className="embla__viewport" ref={emblaRef} style={{ overflow: 'hidden', width: '100%', padding: '30px 0' }}>
				<div className="embla__container" style={{ marginTop: '-30px', marginBottom: '-30px' }}>
					{tripleBufferData.map((container, index) => {
						const realIndex = index % ContainerData.length;
						const isCurrent = realIndex === currentSlide;

						return (
							<div 
								key={index} 
								className={`embla__slide ${isCurrent ? 'embla-active-slide embla-highlight-target' : ''}`}
							>
								<div className="embla__slide__inner">
									<div className="slide-container">
										{/* Top Half */}
										<div className="slide-top">
											<div className="slide-title">{container.title}</div>
											<Image
												className="oc-screenshot"
												alt="screenshot"
												width={300}
												height={169}
												src={container.icon}
												loading="eager"
											/>
											<span className="desc">{container.desc}</span>
										</div>
										{/* Bottom Half */}
										<div className="slide-bottom">
											<div className="slide-docker">
												<a target="_blank" rel="noreferrer" href={container.docker}>
													<Image
														alt="docker"
														width={90}
														height={90}
														src={container.dockerImg}
													/>
												</a>
											</div>
											<div className="slide-github">
												<a target="_blank" rel="noreferrer" href={container.github}>
													<Image
														alt="github"
														width={90}
														height={90}
														src={container.githubImg}
													/>
								                </a>
											</div>
										</div>
									</div>
								</div>
							</div>
						);
					})}
				</div>
			</div>

			<ul className="pagination-numbers">{renderPaginationNumbers()}</ul>
		</div>
	);
};

export default SlickSlider;