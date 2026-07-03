"use client"

import { useCallback, useMemo, useState } from "react"
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  type NodeProps,
  type Node,
  Handle,
  Position,
} from "@xyflow/react"
import "@xyflow/react/dist/style.css"
import { Input } from "@/components/ui/input"
import { Search, CheckCircle2, Circle } from "lucide-react"
import { initialNodes } from "./nodes"
import { initialEdges } from "./edges"
import { NodeDrawer } from "./node-drawer"

const STORAGE_KEY = "roadmap-progress"

function getProgress(): string[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as string[]) : []
  } catch {
    return []
  }
}

function TierNode({ data }: NodeProps) {
  const color = data.color as string
  return (
    <div
      className={`rounded-lg bg-gradient-to-r ${color} px-6 py-3 font-bold text-white shadow-lg`}
    >
      <Handle type="source" position={Position.Bottom} className="opacity-0" />
      {data.label as string}
    </div>
  )
}

function TopicNode({ data, id }: NodeProps) {
  const completed = getProgress().includes(id)
  return (
    <div className="cursor-pointer rounded-lg border bg-card px-4 py-2 shadow-sm transition-all hover:shadow-md">
      <Handle type="target" position={Position.Top} className="opacity-0" />
      <div className="flex items-center gap-2">
        {completed ? (
          <CheckCircle2 className="size-4 shrink-0 text-green-500" />
        ) : (
          <Circle className="size-4 shrink-0 text-muted-foreground" />
        )}
        <span className="text-sm font-medium">{data.label as string}</span>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">{data.description as string}</p>
      <Handle type="source" position={Position.Bottom} className="opacity-0" />
    </div>
  )
}

const nodeTypes = { tier: TierNode, topic: TopicNode }

export function RoadmapPage() {
  const [nodes, , onNodesChange] = useNodesState(initialNodes)
  const [edges, , onEdgesChange] = useEdgesState(initialEdges)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [selectedNode, setSelectedNode] = useState<string | null>(null)
  const [search, setSearch] = useState("")

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedNode(node.id)
    setDrawerOpen(true)
  }, [])

  const filteredNodes = useMemo(() => {
    if (!search.trim()) return nodes
    const q = search.toLowerCase()
    return nodes.filter((n) =>
      String(n.data?.label ?? "")
        .toLowerCase()
        .includes(q),
    )
  }, [search, nodes])

  return (
    <div className="relative h-[calc(100vh-3.5rem)] w-full">
      <div className="absolute left-4 top-4 z-10 w-72">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search topics..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>
      <ReactFlow
        nodes={search.trim() ? filteredNodes : nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        nodeTypes={nodeTypes}
        fitView
        attributionPosition="bottom-left"
        minZoom={0.3}
        maxZoom={1.5}
      >
        <Background />
        <Controls />
        <MiniMap pannable zoomable />
      </ReactFlow>
      <NodeDrawer open={drawerOpen} onOpenChange={setDrawerOpen} nodeId={selectedNode} />
    </div>
  )
}
