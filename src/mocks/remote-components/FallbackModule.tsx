import { Box } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function FallbackModule() {
  return (
    <Card className="border-dashed">
      <CardContent className="flex flex-col items-center justify-center py-16 text-center">
        <Box className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold">Remote Module Loaded</h3>
        <p className="text-sm text-muted-foreground mt-1">
          This is a dynamically registered app. In production, the actual remote module would render here.
        </p>
      </CardContent>
    </Card>
  );
}
