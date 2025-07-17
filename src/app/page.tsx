import Image from "next/image";
// Import a selection of shadcn/ui components for demo
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Alert } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ThemeToggle } from "@/components/theme";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Generic Web FE Setup</h1>
          <p className="text-muted-foreground max-w-xl">
            This is a generic Next.js 15 + Tailwind CSS v4 frontend setup with
            shadcn/ui components and dark/light mode support. Use this as a
            starting point for your next project!
          </p>
        </div>
        <ThemeToggle />
      </div>
      <Separator className="mb-8" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Button */}
        <Card className="p-6 flex flex-col gap-4 items-start">
          <h2 className="font-semibold text-lg">Button</h2>
          <Button>Default Button</Button>
          <Button variant="outline">Outline Button</Button>
        </Card>
        {/* Input */}
        <Card className="p-6 flex flex-col gap-4 items-start">
          <h2 className="font-semibold text-lg">Input</h2>
          <Input placeholder="Type here..." />
        </Card>
        {/* Switch */}
        <Card className="p-6 flex flex-col gap-4 items-start">
          <h2 className="font-semibold text-lg">Switch</h2>
          <Switch />
        </Card>
        {/* Checkbox */}
        <Card className="p-6 flex flex-col gap-4 items-start">
          <h2 className="font-semibold text-lg">Checkbox</h2>
          <Checkbox />
        </Card>
        {/* Select */}
        <Card className="p-6 flex flex-col gap-4 items-start">
          <h2 className="font-semibold text-lg">Select</h2>
          <Select>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select an option" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="one">One</SelectItem>
              <SelectItem value="two">Two</SelectItem>
              <SelectItem value="three">Three</SelectItem>
            </SelectContent>
          </Select>
        </Card>
        {/* Slider */}
        <Card className="p-6 flex flex-col gap-4 items-start">
          <h2 className="font-semibold text-lg">Slider</h2>
          <Slider defaultValue={[50]} max={100} step={1} className="w-40" />
        </Card>
        {/* Badge */}
        <Card className="p-6 flex flex-col gap-4 items-start">
          <h2 className="font-semibold text-lg">Badge</h2>
          <Badge>Badge Example</Badge>
        </Card>
        {/* Alert */}
        <Card className="p-6 flex flex-col gap-4 items-start">
          <h2 className="font-semibold text-lg">Alert</h2>
          <Alert>This is an alert!</Alert>
        </Card>
        {/* Tooltip */}
        <Card className="p-6 flex flex-col gap-4 items-start">
          <h2 className="font-semibold text-lg">Tooltip</h2>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline">Hover me</Button>
              </TooltipTrigger>
              <TooltipContent>Tooltip content</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </Card>
      </div>
    </div>
  );
}
