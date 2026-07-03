"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { ChevronRight, File, Folder } from "lucide-react"

interface TreeNode {
  id: string
  label: string
  icon?: React.ComponentType<{ size?: number; className?: string }>
  children?: TreeNode[]
}

interface TreeViewProps {
  nodes: TreeNode[]
  className?: string
  onSelect?: (node: TreeNode) => void
}

function TreeNodeItem({
  node,
  depth = 0,
  onSelect,
}: {
  node: TreeNode
  depth?: number
  onSelect?: (node: TreeNode) => void
}) {
  const [expanded, setExpanded] = React.useState(true)
  const hasChildren = node.children && node.children.length > 0
  const Icon = node.icon ?? (hasChildren ? Folder : File)

  return (
    <div>
      <button
        onClick={() => {
          if (hasChildren) setExpanded(!expanded)
          onSelect?.(node)
        }}
        className={cn(
          "flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left text-sm transition-colors hover:bg-accent hover:text-accent-foreground",
          "text-foreground",
        )}
        style={{ paddingLeft: `${depth * 16 + 8}px` }}
      >
        {hasChildren ? (
          <ChevronRight
            size={14}
            className={cn(
              "shrink-0 text-muted-foreground transition-transform",
              expanded && "rotate-90",
            )}
          />
        ) : (
          <span className="w-3.5" />
        )}
        <Icon size={14} className="shrink-0 text-muted-foreground" />
        <span className="truncate">{node.label}</span>
      </button>
      {hasChildren && expanded && (
        <div>
          {node.children!.map((child) => (
            <TreeNodeItem key={child.id} node={child} depth={depth + 1} onSelect={onSelect} />
          ))}
        </div>
      )}
    </div>
  )
}

const TreeView = React.forwardRef<HTMLDivElement, TreeViewProps>(
  ({ nodes, className, onSelect }, ref) => {
    return (
      <div ref={ref} className={cn("space-y-0.5", className)}>
        {nodes.map((node) => (
          <TreeNodeItem key={node.id} node={node} onSelect={onSelect} />
        ))}
      </div>
    )
  },
)
TreeView.displayName = "TreeView"

export { TreeView, type TreeNode }
