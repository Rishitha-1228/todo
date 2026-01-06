import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const images = [
  "https://via.placeholder.com/400x200?text=Image+1",
  "https://via.placeholder.com/400x200?text=Image+2",
  "https://via.placeholder.com/400x200?text=Image+3",
];

export default function ImageSlideshow() {
  const [index, setIndex] = useState(0);

  return (
    <Card className="max-w-md mx-auto">
      <CardContent className="p-4 space-y-3 text-center">
        <img src={images[index]} alt="slideshow" />
        <div className="flex justify-between">
          <Button
            onClick={() => setIndex((index - 1 + images.length) % images.length)}
          >
            Previous
          </Button>
          <Button
            onClick={() => setIndex((index + 1) % images.length)}
          >
            Next
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
