import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Monitor, Server, Network, Users } from "lucide-react";

export default function NetworkTopology() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Network className="w-5 h-5" />
          Network Topology
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative min-h-96 flex items-center justify-center">
          <svg className="w-full h-96" viewBox="0 0 800 400">
            <defs>
              <marker
                id="arrowhead"
                markerWidth="10"
                markerHeight="10"
                refX="9"
                refY="3"
                orient="auto"
              >
                <polygon
                  points="0 0, 10 3, 0 6"
                  className="fill-primary"
                />
              </marker>
            </defs>
            
            <line
              x1="150"
              y1="200"
              x2="300"
              y2="200"
              className="stroke-primary"
              strokeWidth="2"
              strokeDasharray="5,5"
              markerEnd="url(#arrowhead)"
            >
              <animate
                attributeName="stroke-dashoffset"
                from="10"
                to="0"
                dur="1s"
                repeatCount="indefinite"
              />
            </line>
            
            <line
              x1="350"
              y1="200"
              x2="500"
              y2="200"
              className="stroke-primary"
              strokeWidth="2"
              strokeDasharray="5,5"
              markerEnd="url(#arrowhead)"
            >
              <animate
                attributeName="stroke-dashoffset"
                from="10"
                to="0"
                dur="1s"
                repeatCount="indefinite"
              />
            </line>
            
            <line
              x1="550"
              y1="200"
              x2="650"
              y2="200"
              className="stroke-primary"
              strokeWidth="2"
              strokeDasharray="5,5"
              markerEnd="url(#arrowhead)"
            >
              <animate
                attributeName="stroke-dashoffset"
                from="10"
                to="0"
                dur="1s"
                repeatCount="indefinite"
              />
            </line>
            
            <g transform="translate(100, 180)">
              <circle cx="0" cy="0" r="40" className="fill-card stroke-primary" strokeWidth="2" />
              <foreignObject x="-35" y="-35" width="70" height="70">
                <div className="w-full h-full flex items-center justify-center">
                  <Monitor className="w-8 h-8 text-primary" />
                </div>
              </foreignObject>
            </g>
            
            <g transform="translate(325, 180)">
              <circle cx="0" cy="0" r="40" className="fill-card stroke-chart-3" strokeWidth="2" />
              <foreignObject x="-35" y="-35" width="70" height="70">
                <div className="w-full h-full flex items-center justify-center">
                  <Server className="w-8 h-8 text-chart-3" />
                </div>
              </foreignObject>
            </g>
            
            <g transform="translate(525, 180)">
              <circle cx="0" cy="0" r="40" className="fill-card stroke-chart-4" strokeWidth="2" />
              <foreignObject x="-35" y="-35" width="70" height="70">
                <div className="w-full h-full flex items-center justify-center">
                  <Network className="w-8 h-8 text-chart-4" />
                </div>
              </foreignObject>
            </g>
            
            <g transform="translate(700, 180)">
              <circle cx="0" cy="0" r="40" className="fill-card stroke-chart-2" strokeWidth="2" />
              <foreignObject x="-35" y="-35" width="70" height="70">
                <div className="w-full h-full flex items-center justify-center">
                  <Users className="w-8 h-8 text-chart-2" />
                </div>
              </foreignObject>
            </g>
            
            <text x="100" y="250" textAnchor="middle" className="fill-foreground text-xs font-medium">
              Browser
            </text>
            <text x="325" y="250" textAnchor="middle" className="fill-foreground text-xs font-medium">
              Chat Server
            </text>
            <text x="525" y="250" textAnchor="middle" className="fill-foreground text-xs font-medium">
              SDN Controller
            </text>
            <text x="700" y="250" textAnchor="middle" className="fill-foreground text-xs font-medium">
              Hosts
            </text>
          </svg>
          
          <div className="absolute bottom-4 left-4 flex flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary" />
              <span className="text-xs text-muted-foreground">Data Flow</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full border-2 border-primary" />
              <span className="text-xs text-muted-foreground">Active Connection</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
