
import { useState } from "react";

export default function ImageSlideShow(props) {
    const images = props.images;
    const [activeImage, setActiveImage] = useState(0);

    // Change the border colour of the active image
    function getClasses(index) {
        if (index === activeImage) {
            return "w-[80px] h-[80px] object-contain rounded-[10px] border-4 border-secondary cursor-pointer";
        } else {
            return "w-[80px] h-[80px] object-contain rounded-[10px] border-2 border-accent cursor-pointer";
        }
    }

    return (
        <div className="w-full max-w-[500px] h-[450px] flex flex-col justify-center items-center m-2">

            {/* Main Product Image */}
            <div className="w-full h-[350px] flex justify-center items-center p-2">
                <img
                    src={images[activeImage]}
                    alt="Product"
                    className="w-full h-full object-contain"
                />
            </div>

            {/* Thumbnail Images */}
            <div className="w-full h-[100px] flex flex-row justify-center items-center p-2 gap-2 overflow-x-auto">

                {images.map((img, index) => {
                    return (
                        <img
                            onClick={() => {
                                setActiveImage(index);
                            }}
                            key={index}
                            src={img}
                            alt={`Product image ${index + 1}`}
                            className={getClasses(index)}
                        />
                    );
                })}

            </div>
        </div>
    );
}
