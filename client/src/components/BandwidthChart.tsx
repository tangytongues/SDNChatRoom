import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity } from "lucide-react";

export default function BandwidthChart() {
  const data = [
    { time: "00:00", room1: 2.3, room2: 1.8, room3: 3.2 },
    { time: "00:05", room1: 3.1, room2: 2.2, room3: 2.8 },
    { time: "00:10", room1: 4.5, room2: 3.0, room3: 3.5 },
    { time: "00:15", room1: 3.8, room2: 2.5, room3: 4.1 },
    { time: "00:20", room1: 5.2, room2: 3.8, room3: 3.9 },
    { time: "00:25", room1: 6.2, room2: 4.2, room3: 4.5 },
  ];

  const maxValue = 10;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="w-5 h-5" />
          Real-Time Bandwidth Usage
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="h-64 flex items-end justify-between gap-2">
            {data.map((point, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex flex-col gap-1">
                  <div
                    className="w-full bg-chart-1 rounded-t transition-all"
                    style={{
                      height: `${(point.room1 / maxValue) * 200}px`,
                    }}
                    data-testid={`bar-room1-${index}`}
                  />
                  <div
                    className="w-full bg-chart-2 transition-all"
                    style={{
                      height: `${(point.room2 / maxValue) * 200}px`,
                    }}
                    data-testid={`bar-room2-${index}`}
                  />
                  <div
                    className="w-full bg-chart-3 rounded-b transition-all"
                    style={{
                      height: `${(point.room3 / maxValue) * 200}px`,
                    }}
                    data-testid={`bar-room3-${index}`}
                  />
                </div>
                <span className="text-xs text-muted-foreground font-mono">
                  {point.time}
                </span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 justify-center pt-4 border-t">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-chart-1" />
              <span className="text-sm text-muted-foreground">General Discussion</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-chart-2" />
              <span className="text-sm text-muted-foreground">Technical Support</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-chart-3" />
              <span className="text-sm text-muted-foreground">Random Chat</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
