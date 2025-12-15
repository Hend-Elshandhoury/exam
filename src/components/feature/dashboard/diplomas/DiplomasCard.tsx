// src/components/course-card.tsx

import { CardContent } from "@/components/ui/card";
import { Card } from "@/components/ui/card";


interface DiplomasCardProps {
  title: string;
  image?: string;
}

export function DiplomasCard({ title, image }: DiplomasCardProps) {
  return (
    <Card className="cursor-pointer  relative w-full h-[448px]">
    {image && (
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover "
      />
    )}
    <CardContent className="absolute bottom-0 left-0 w-full bg-blue-500 bg-opacity-80 text-white  p-4">
      <h3 className="text-lg font-semibold">{title}</h3>
    </CardContent>
  </Card>
  
  );
}
