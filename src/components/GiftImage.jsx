import { useEffect, useState } from "react";

function RandomGiftImage() {
  const [img, setImg] = useState("");
  const accessKey = import.meta.env.VITE_ACCESS_KEY;
  useEffect(() => {
    fetch(
      `https://api.unsplash.com/photos/random?query=gift&client_id=${accessKey}`
    )
      .then(res => res.json())
      .then(data => setImg(data.urls.small));
  }, []);

  return (
    <img src={img} alt="gift" className="w-full rounded-lg" />
  );
}

export default RandomGiftImage;
