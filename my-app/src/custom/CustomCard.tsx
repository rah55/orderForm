import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface CustomCardProps {
  title: string;
  children: React.ReactNode;
  heading?: string;
}

function CustomCard({ title, children, heading }: CustomCardProps) {
  return (
    // <Card className="mx-auto w-full rounded-none  mt-4">
      <CardContent className="px-5">
        <h1 className="font-bold">{heading}</h1>

        {children}
      </CardContent>
    // </Card>
  );
}

export default CustomCard;
