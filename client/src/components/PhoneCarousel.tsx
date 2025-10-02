import { useState, useEffect } from 'react';
import feedImage from '@assets/generated_images/Instagram_feed_mobile_screenshot_bc863890.png';
import storiesImage from '@assets/generated_images/Instagram_stories_interface_screenshot_f4462260.png';
import reelsImage from '@assets/generated_images/Instagram_reels_feed_screenshot_29d48986.png';
import profileImage from '@assets/generated_images/Instagram_profile_page_screenshot_769ceeaf.png';

const screenshots = [feedImage, storiesImage, reelsImage, profileImage];

export default function PhoneCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % screenshots.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-[280px] mx-auto" data-testid="carousel-phone">
      <div className="relative aspect-[9/19.5] rounded-[3rem] border-[12px] border-black bg-black shadow-2xl overflow-hidden">
        <div className="absolute inset-0 bg-white rounded-[2rem] overflow-hidden">
          {screenshots.map((screenshot, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-500 ${
                index === currentIndex ? 'opacity-100' : 'opacity-0'
              }`}
              data-testid={`image-screenshot-${index}`}
            >
              <img
                src={screenshot}
                alt={`Screenshot ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
