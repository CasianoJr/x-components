export interface ComponentProp {
  name: string
  type: string
  default: string
  description: string
}

export interface PropTableGroup {
  title: string
  props: ComponentProp[]
}

export interface Tip {
  title: string
  body: string
}

export interface RealWorldExample {
  title: string
  description: string
  code: string
}

export interface ComponentEntry {
  id: string
  name: string
  description: string
  category: string
  badges: string[]
  props: ComponentProp[]
  propGroups?: PropTableGroup[]
  usage: string
  examples: RealWorldExample[]
  useCases: string[]
  tips: Tip[]
  dependencies: string[]
}

export function getEffectivePropGroups(entry: ComponentEntry): PropTableGroup[] {
  if (entry.propGroups && entry.propGroups.length > 0) return entry.propGroups
  return [{ title: `${entry.name}`, props: entry.props }]
}

export const componentRegistry: ComponentEntry[] = [
  {
    id: "accordion",
    name: "Accordion",
    description:
      "A vertically stacked set of interactive headings that each reveal an associated section of content.",
    category: "Layout",
    badges: ["Radix"],
    props: [],
    propGroups: [
      {
        title: "Accordion (Root)",
        props: [
          {
            name: "type",
            type: '"single" | "multiple"',
            default: '"multiple"',
            description: "Whether one or multiple items can be open at once.",
          },
          {
            name: "collapsible",
            type: "boolean",
            default: "true",
            description: "Whether the opened item can be collapsed.",
          },
          {
            name: "value",
            type: "string | string[]",
            default: "—",
            description: "Controlled open value(s).",
          },
          {
            name: "defaultValue",
            type: "string | string[]",
            default: "—",
            description: "Initial open value(s).",
          },
          {
            name: "onValueChange",
            type: "(value) => void",
            default: "—",
            description: "Callback when open value changes.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Disables all accordion items.",
          },
          {
            name: "asChild",
            type: "boolean",
            default: "false",
            description: "Merge props onto the child element.",
          },
        ],
      },
      {
        title: "AccordionItem",
        props: [
          {
            name: "value",
            type: "string",
            default: "—",
            description: "Unique identifier for the item (required).",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Prevents the item from opening.",
          },
          {
            name: "asChild",
            type: "boolean",
            default: "false",
            description: "Merge props onto the child element.",
          },
        ],
      },
      {
        title: "AccordionTrigger",
        props: [
          {
            name: "asChild",
            type: "boolean",
            default: "false",
            description: "Merge props onto the child element.",
          },
        ],
      },
      {
        title: "AccordionContent",
        props: [
          {
            name: "forceMount",
            type: "boolean",
            default: "false",
            description: "Force mount content even when collapsed.",
          },
          {
            name: "asChild",
            type: "boolean",
            default: "false",
            description: "Merge props onto the child element.",
          },
        ],
      },
    ],
    usage: `<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Section 1</AccordionTrigger>
    <AccordionContent>Content 1</AccordionContent>
  </AccordionItem>
</Accordion>`,
    examples: [
      {
        title: "Single-select FAQ",
        description: "A FAQ section where only one question opens at a time.",
        code: `<Accordion type="single" collapsible>
  <AccordionItem value="faq-1">
    <AccordionTrigger>What is x-components?</AccordionTrigger>
    <AccordionContent>A React component library with 175+ components.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="faq-2">
    <AccordionTrigger>How do I install it?</AccordionTrigger>
    <AccordionContent>Run npm install x-components.</AccordionContent>
  </AccordionItem>
</Accordion>`,
      },
      {
        title: "Settings panel",
        description: "Multiple sections open simultaneously for a settings page.",
        code: `<Accordion type="multiple" defaultValue={["notifications", "privacy"]}>
  <AccordionItem value="notifications">
    <AccordionTrigger>Notifications</AccordionTrigger>
    <AccordionContent>Configure email and push notification preferences.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="privacy">
    <AccordionTrigger>Privacy</AccordionTrigger>
    <AccordionContent>Manage your data sharing settings.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="appearance">
    <AccordionTrigger>Appearance</AccordionTrigger>
    <AccordionContent>Customize the theme and layout options.</AccordionContent>
  </AccordionItem>
</Accordion>`,
      },
      {
        title: "Controlled accordion",
        description: "Manually control which item is open with state.",
        code: `const [value, setValue] = useState("item-1")
return (
  <Accordion value={value} onValueChange={setValue} type="single">
    <AccordionItem value="item-1">
      <AccordionTrigger>First</AccordionTrigger>
      <AccordionContent>Content A</AccordionContent>
    </AccordionItem>
    <AccordionItem value="item-2">
      <AccordionTrigger>Second</AccordionTrigger>
      <AccordionContent>Content B</AccordionContent>
    </AccordionItem>
  </Accordion>
)`,
      },
    ],
    useCases: ["FAQ sections", "Settings panels", "Documentation navigation"],
    tips: [
      {
        title: "Nested accordions",
        body: "Avoid nesting accordions for accessibility reasons. Use tree or tabs instead.",
      },
    ],
    dependencies: ["@radix-ui/react-accordion"],
  },
  {
    id: "alert",
    name: "Alert",
    description:
      "Displays a callout for user attention with optional icon, title, and description.",
    category: "Feedback",
    badges: [],
    props: [
      {
        name: "variant",
        type: '"default" | "destructive"',
        default: '"default"',
        description: "Visual variant of the alert.",
      },
    ],
    usage: `<Alert variant="default">
  <AlertTitle>Heads up!</AlertTitle>
  <AlertDescription>This is an info alert.</AlertDescription>
</Alert>`,
    examples: [
      {
        title: "Info notification",
        description: "A default info alert to draw attention to a message.",
        code: `<Alert variant="default">
  <AlertTitle>Heads up!</AlertTitle>
  <AlertDescription>Your account has been updated successfully.</AlertDescription>
</Alert>`,
      },
      {
        title: "Error feedback",
        description: "A destructive alert for critical errors.",
        code: `<Alert variant="destructive">
  <AlertTitle>Error</AlertTitle>
  <AlertDescription>Something went wrong. Please try again later.</AlertDescription>
</Alert>`,
      },
      {
        title: "Inline form validation",
        description: "Using alerts inside a form for validation feedback.",
        code: `<form onSubmit={handleSubmit}>
  <Input name="email" placeholder="Email" />
  {error && (
    <Alert variant="destructive" className="mt-2">
      <AlertTitle>Invalid email</AlertTitle>
      <AlertDescription>Please enter a valid email address.</AlertDescription>
    </Alert>
  )}
  <Button type="submit">Submit</Button>
</form>`,
      },
    ],
    useCases: ["Form validation messages", "System notifications", "Success/error feedback"],
    tips: [
      {
        title: "Dismissible alerts",
        body: "Use the AlertDialog component for dismissible alerts instead.",
      },
    ],
    dependencies: [],
  },
  {
    id: "avatar",
    name: "Avatar",
    description:
      "An image element with a fallback for displaying the user's profile picture or initials.",
    category: "Data Display",
    badges: ["Radix"],
    props: [
      { name: "src", type: "string", default: "-", description: "Image source URL." },
      { name: "alt", type: "string", default: '""', description: "Alt text for the image." },
      {
        name: "fallback",
        type: "ReactNode",
        default: "-",
        description: "Fallback content when image fails to load.",
      },
    ],
    usage: `<Avatar>
  <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
  <AvatarFallback>CN</AvatarFallback>
</Avatar>`,
    examples: [
      {
        title: "User profile avatar",
        description: "Display a user profile picture with fallback initials.",
        code: `<Avatar>
  <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
  <AvatarFallback>CN</AvatarFallback>
</Avatar>`,
      },
      {
        title: "Team member list",
        description: "A horizontal list of team member avatars.",
        code: `<div className="flex -space-x-2">
  {members.map((m) => (
    <Avatar key={m.id} className="border-2 border-background">
      <AvatarImage src={m.avatar} alt={m.name} />
      <AvatarFallback>{m.initials}</AvatarFallback>
    </Avatar>
  ))}
</div>`,
      },
      {
        title: "Comment avatar",
        description: "Avatar used in a comment thread alongside author details.",
        code: `<div className="flex gap-3">
  <Avatar className="size-8">
    <AvatarImage src={comment.author.avatar} />
    <AvatarFallback>{comment.author.name[0]}</AvatarFallback>
  </Avatar>
  <div>
    <p className="text-sm font-medium">{comment.author.name}</p>
    <p className="text-sm text-muted-foreground">{comment.text}</p>
  </div>
</div>`,
      },
    ],
    useCases: ["User profiles", "Team member lists", "Comment sections"],
    tips: [
      {
        title: "Size",
        body: "Control size via className or wrap in a container with fixed dimensions.",
      },
    ],
    dependencies: ["@radix-ui/react-avatar"],
  },
  {
    id: "badge",
    name: "Badge",
    description: "A small label for statuses, categories, or counts.",
    category: "Data Display",
    badges: [],
    props: [
      {
        name: "variant",
        type: '"default" | "secondary" | "destructive" | "outline"',
        default: '"default"',
        description: "Visual variant.",
      },
    ],
    usage: `<Badge variant="outline">New</Badge>`,
    examples: [
      {
        title: "Status indicator",
        description: "Badges showing different status states.",
        code: `<div className="flex gap-2">
  <Badge variant="default">Active</Badge>
  <Badge variant="secondary">Pending</Badge>
  <Badge variant="destructive">Inactive</Badge>
</div>`,
      },
      {
        title: "Category labels",
        description: "Outline badges as category tags on a blog post.",
        code: `<div className="flex flex-wrap gap-1">
  <Badge variant="outline">React</Badge>
  <Badge variant="outline">TypeScript</Badge>
  <Badge variant="outline">Tailwind CSS</Badge>
</div>`,
      },
      {
        title: "Notification count",
        description: "A badge overlaid on an icon to show notification count.",
        code: `<Button variant="ghost" size="icon" className="relative">
  <Bell className="size-5" />
  <Badge className="absolute -right-1 -top-1 size-4 p-0 text-[10px]">3</Badge>
</Button>`,
      },
    ],
    useCases: ["Status indicators", "Category labels", "Notification counts"],
    tips: [
      {
        title: "Clickable badges",
        body: "Wrap the badge in a button or link to make it interactive.",
      },
    ],
    dependencies: [],
  },
  {
    id: "button",
    name: "Button",
    description:
      "A styled button component with multiple variants and sizes, supporting asChild for polymorphic rendering.",
    category: "Forms",
    badges: ["Radix Slot"],
    props: [
      {
        name: "variant",
        type: '"default" | "destructive" | "outline" | "secondary" | "ghost" | "link"',
        default: '"default"',
        description: "Visual variant.",
      },
      {
        name: "size",
        type: '"default" | "sm" | "lg" | "icon"',
        default: '"default"',
        description: "Button size.",
      },
      {
        name: "asChild",
        type: "boolean",
        default: "false",
        description: "Merge props onto the child element.",
      },
    ],
    usage: `<Button variant="outline" size="sm">Click me</Button>`,
    examples: [
      {
        title: "Form actions",
        description: "Primary and secondary buttons in a form footer.",
        code: `<div className="flex justify-end gap-3">
  <Button variant="outline" onClick={onCancel}>Cancel</Button>
  <Button type="submit">Save Changes</Button>
</div>`,
      },
      {
        title: "Icon button with tooltip",
        description: "A ghost icon button with a tooltip.",
        code: `<Tooltip content="Delete item">
  <Button variant="ghost" size="icon">
    <Trash2 className="size-4" />
  </Button>
</Tooltip>`,
      },
      {
        title: "Link button using asChild",
        description: "Using asChild to render a button as a Next.js Link.",
        code: `<Button variant="link" asChild>
  <Link href="/dashboard">Go to Dashboard</Link>
</Button>`,
      },
    ],
    useCases: ["Form submission", "Call to action", "Triggering modals"],
    tips: [
      {
        title: "As Child",
        body: "Use asChild to render the button as a different element like Link.",
      },
    ],
    dependencies: ["@radix-ui/react-slot"],
  },
  {
    id: "card",
    name: "Card",
    description: "A flexible content container used for grouping related information.",
    category: "Layout",
    badges: [],
    props: [
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>Content</CardContent>
  <CardFooter>Footer</CardFooter>
</Card>`,
    examples: [
      {
        title: "Product card",
        description: "A product card with image, title, price, and action.",
        code: `<Card className="w-72">
  <CardHeader>
    <img src="/product.jpg" alt="Product" className="rounded-lg" />
  </CardHeader>
  <CardContent>
    <CardTitle>Wireless Headphones</CardTitle>
    <CardDescription>Noise-canceling Bluetooth headphones</CardDescription>
    <p className="mt-2 text-lg font-bold">$79.99</p>
  </CardContent>
  <CardFooter>
    <Button className="w-full">Add to Cart</Button>
  </CardFooter>
</Card>`,
      },
      {
        title: "Dashboard stat card",
        description: "A compact analytics stat card used in dashboards.",
        code: `<Card>
  <CardHeader className="flex flex-row items-center justify-between pb-2">
    <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
    <DollarSign className="size-4 text-muted-foreground" />
  </CardHeader>
  <CardContent>
    <div className="text-2xl font-bold">$45,231.89</div>
    <p className="text-xs text-muted-foreground">+20.1% from last month</p>
  </CardContent>
</Card>`,
      },
      {
        title: "Settings card group",
        description: "Grouped settings cards for a preferences page.",
        code: `<div className="space-y-4">
  <Card>
    <CardHeader>
      <CardTitle>Profile</CardTitle>
      <CardDescription>Manage your public profile information</CardDescription>
    </CardHeader>
    <CardContent>
      <Input placeholder="Display name" />
    </CardContent>
  </Card>
  <Card>
    <CardHeader>
      <CardTitle>Security</CardTitle>
      <CardDescription>Update your password and security settings</CardDescription>
    </CardHeader>
    <CardContent>
      <Input type="password" placeholder="New password" />
    </CardContent>
  </Card>
</div>`,
      },
    ],
    useCases: ["Dashboard widgets", "Product cards", "Settings panels"],
    tips: [
      {
        title: "Composition",
        body: "Use CardHeader, CardContent, and CardFooter for structured layouts.",
      },
    ],
    dependencies: [],
  },
  {
    id: "checkbox",
    name: "Checkbox",
    description: "A control that allows the user to toggle between checked and unchecked states.",
    category: "Forms",
    badges: ["Radix"],
    props: [
      {
        name: "checked",
        type: "boolean",
        default: "false",
        description: "Controlled checked state.",
      },
      {
        name: "onCheckedChange",
        type: "(checked: boolean) => void",
        default: "-",
        description: "Callback when checked state changes.",
      },
    ],
    usage: `<Checkbox />`,
    examples: [
      {
        title: "Terms agreement",
        description: "A controlled checkbox for agreeing to terms.",
        code: `<div className="flex items-center gap-2">
  <Checkbox id="terms" checked={agreed} onCheckedChange={setAgreed} />
  <Label htmlFor="terms">I agree to the terms and conditions</Label>
</div>`,
      },
      {
        title: "Filter list",
        description: "Multiple checkboxes for filtering a product list by category.",
        code: `<div className="space-y-2">
  {categories.map((cat) => (
    <label key={cat} className="flex items-center gap-2">
      <Checkbox
        checked={selected.includes(cat)}
        onCheckedChange={() => toggleCategory(cat)}
      />
      <span className="text-sm">{cat}</span>
    </label>
  ))}
</div>`,
      },
      {
        title: "Indeterminate tree",
        description:
          "Parent checkbox with indeterminate state when children are partially checked.",
        code: `const [checked, setChecked] = useState([false, false])
const allChecked = checked.every(Boolean)
const indeterminate = checked.some(Boolean) && !allChecked
return (
  <div>
    <div className="flex items-center gap-2">
      <Checkbox
        checked={allChecked ? true : indeterminate ? "indeterminate" : false}
        onCheckedChange={(v) => setChecked([v, v])}
      />
      <span>All items</span>
    </div>
    {items.map((item, i) => (
      <div key={i} className="ml-6 flex items-center gap-2">
        <Checkbox
          checked={checked[i]}
          onCheckedChange={(v) => {
            const next = [...checked]
            next[i] = v
            setChecked(next)
          }}
        />
        <span>{item}</span>
      </div>
    ))}
  </div>
)`,
      },
    ],
    useCases: ["Form inputs", "Filter lists", "Terms and conditions agreements"],
    tips: [
      {
        title: "Indeterminate",
        body: "Set checked to 'indeterminate' for partial selection in tree views.",
      },
    ],
    dependencies: ["@radix-ui/react-checkbox"],
  },
  {
    id: "collapsible",
    name: "Collapsible",
    description: "An expandable section that can show or hide content on demand.",
    category: "Layout",
    badges: ["Radix"],
    props: [
      { name: "open", type: "boolean", default: "-", description: "Controlled open state." },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        default: "-",
        description: "Callback when open state changes.",
      },
    ],
    usage: `<Collapsible>
  <CollapsibleTrigger>Toggle</CollapsibleTrigger>
  <CollapsibleContent>Content</CollapsibleContent>
</Collapsible>`,
    examples: [
      {
        title: "FAQ item",
        description: "A single FAQ question with expandable answer.",
        code: `<Collapsible>
  <CollapsibleTrigger className="flex w-full items-center justify-between rounded-lg border p-3">
    <span>How do I reset my password?</span>
    <ChevronDown className="size-4 transition-transform ui-open:rotate-180" />
  </CollapsibleTrigger>
  <CollapsibleContent className="p-3 text-sm text-muted-foreground">
    Go to Settings > Security > Reset Password.
  </CollapsibleContent>
</Collapsible>`,
      },
      {
        title: "Filter panel",
        description: "Collapsible filter groups on a product listing page.",
        code: `<div className="space-y-2">
  <Collapsible defaultOpen>
    <CollapsibleTrigger className="flex w-full items-center justify-between text-sm font-medium">
      Price Range <ChevronDown className="size-4" />
    </CollapsibleTrigger>
    <CollapsibleContent className="pt-2">
      <Slider defaultValue={[50]} max={200} />
    </CollapsibleContent>
  </Collapsible>
  <Collapsible>
    <CollapsibleTrigger className="flex w-full items-center justify-between text-sm font-medium">
      Brand <ChevronDown className="size-4" />
    </CollapsibleTrigger>
    <CollapsibleContent className="space-y-1 pt-2">
      {brands.map((b) => (
        <label key={b} className="flex items-center gap-2 text-sm">
          <Checkbox /> {b}
        </label>
      ))}
    </CollapsibleContent>
  </Collapsible>
</div>`,
      },
      {
        title: "Sidebar menu group",
        description: "Collapsible navigation groups in a sidebar.",
        code: `<Collapsible>
  <CollapsibleTrigger className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-accent">
    <Folder className="size-4" />
    Projects
    <ChevronDown className="ml-auto size-4" />
  </CollapsibleTrigger>
  <CollapsibleContent>
    <div className="ml-4 space-y-1">
      <a href="/projects/1" className="block rounded-md px-3 py-1.5 text-sm hover:bg-accent">Project Alpha</a>
      <a href="/projects/2" className="block rounded-md px-3 py-1.5 text-sm hover:bg-accent">Project Beta</a>
    </div>
  </CollapsibleContent>
</Collapsible>`,
      },
    ],
    useCases: ["FAQ items", "Filter panels", "Sidebar menus"],
    tips: [
      {
        title: "Animation",
        body: "Wrap CollapsibleContent with AnimatePresence for smooth transitions.",
      },
    ],
    dependencies: ["@radix-ui/react-collapsible"],
  },
  {
    id: "dialog",
    name: "Dialog",
    description: "A modal dialog that interrupts the user with important content.",
    category: "Overlay",
    badges: ["Radix"],
    props: [
      { name: "open", type: "boolean", default: "-", description: "Controlled open state." },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        default: "-",
        description: "Callback when open state changes.",
      },
    ],
    usage: `<Dialog>
  <DialogTrigger>Open</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Title</DialogTitle>
    </DialogHeader>
    Content
  </DialogContent>
</Dialog>`,
    examples: [
      {
        title: "Delete confirmation",
        description: "A confirmation dialog before destructive actions.",
        code: `<Dialog>
  <DialogTrigger asChild>
    <Button variant="destructive">Delete Account</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Are you sure?</DialogTitle>
      <DialogDescription>This action cannot be undone.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <Button variant="outline" onClick={close}>Cancel</Button>
      <Button variant="destructive">Delete</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
      },
      {
        title: "Form in dialog",
        description: "A login form inside a modal dialog.",
        code: `<Dialog open={open} onOpenChange={setOpen}>
  <DialogTrigger asChild>
    <Button>Sign In</Button>
  </DialogTrigger>
  <DialogContent className="sm:max-w-md">
    <DialogHeader>
      <DialogTitle>Sign In</DialogTitle>
      <DialogDescription>Enter your credentials to continue.</DialogDescription>
    </DialogHeader>
    <form onSubmit={handleLogin} className="space-y-4">
      <Input placeholder="Email" type="email" />
      <Input placeholder="Password" type="password" />
      <Button type="submit" className="w-full">Sign In</Button>
    </form>
  </DialogContent>
</Dialog>`,
      },
      {
        title: "Controlled dialog state",
        description: "Opening a dialog programmatically.",
        code: `const [open, setOpen] = useState(false)
return (
  <div>
    <Button onClick={() => setOpen(true)}>Open Modal</Button>
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Controlled Dialog</DialogTitle>
        </DialogHeader>
        <p className="text-sm text-muted-foreground">This dialog is controlled via state.</p>
        <DialogFooter>
          <Button onClick={() => setOpen(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
)`,
      },
    ],
    useCases: ["Confirmations", "Forms in a modal", "Image previews"],
    tips: [
      {
        title: "Accessibility",
        body: "Ensure focus is trapped inside the dialog and can be closed with Escape.",
      },
    ],
    dependencies: ["@radix-ui/react-dialog"],
  },
  {
    id: "dropdown-menu",
    name: "DropdownMenu",
    description: "A menu of actions displayed when the user interacts with a trigger element.",
    category: "Overlay",
    badges: ["Radix"],
    props: [
      { name: "open", type: "boolean", default: "-", description: "Controlled open state." },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        default: "-",
        description: "Callback when open state changes.",
      },
    ],
    usage: `<DropdownMenu>
  <DropdownMenuTrigger>Open</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>Item</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
    examples: [
      {
        title: "User account menu",
        description: "A dropdown menu for user profile actions.",
        code: `<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="ghost" className="flex items-center gap-2">
      <Avatar className="size-6"><AvatarFallback>JD</AvatarFallback></Avatar>
      John Doe
    </Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent align="end">
    <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem>Profile</DropdownMenuItem>
    <DropdownMenuItem>Settings</DropdownMenuItem>
    <DropdownMenuItem>Billing</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem className="text-destructive">Log out</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
      },
      {
        title: "Action overflow",
        description: "A kebab menu for actions on a table row.",
        code: `<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="ghost" size="icon">
      <MoreHorizontal className="size-4" />
    </Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent align="end">
    <DropdownMenuItem onClick={() => handleEdit(item.id)}>
      <Pencil className="mr-2 size-4" /> Edit
    </DropdownMenuItem>
    <DropdownMenuItem onClick={() => handleDuplicate(item.id)}>
      <Copy className="mr-2 size-4" /> Duplicate
    </DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem onClick={() => handleDelete(item.id)} className="text-destructive">
      <Trash2 className="mr-2 size-4" /> Delete
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
      },
      {
        title: "Nested submenu",
        description: "Cascading submenus for hierarchical actions.",
        code: `<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Share</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>Copy Link</DropdownMenuItem>
    <DropdownMenuSub>
      <DropdownMenuSubTrigger>Share to</DropdownMenuSubTrigger>
      <DropdownMenuSubContent>
        <DropdownMenuItem>Slack</DropdownMenuItem>
        <DropdownMenuItem>Email</DropdownMenuItem>
        <DropdownMenuItem>Notion</DropdownMenuItem>
      </DropdownMenuSubContent>
    </DropdownMenuSub>
    <DropdownMenuSeparator />
    <DropdownMenuItem>Manage Access</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
      },
    ],
    useCases: ["User menus", "Action overflow", "Context menus"],
    tips: [{ title: "Nested menus", body: "Use DropdownMenuSub for cascading submenus." }],
    dependencies: ["@radix-ui/react-dropdown-menu"],
  },
  {
    id: "form",
    name: "Form",
    description: "A form component with built-in validation, error display, and label association.",
    category: "Forms",
    badges: [],
    props: [
      {
        name: "schema",
        type: "ZodSchema",
        default: "-",
        description: "Zod schema for validation.",
      },
      {
        name: "onSubmit",
        type: "(values) => void",
        default: "-",
        description: "Submit handler with validated values.",
      },
    ],
    usage: `<Form schema={schema} onSubmit={handleSubmit}>
  <FormField name="email" render={...} />
  <Button type="submit">Submit</Button>
</Form>`,
    examples: [
      {
        title: "Login form",
        description: "A login form with email and password using Zod validation.",
        code: `const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
})
return (
  <Form schema={schema} onSubmit={(values) => login(values)}>
    <FormField name="email" render={({ field }) => (
      <FormItem>
        <FormLabel>Email</FormLabel>
        <FormControl><Input placeholder="john@example.com" {...field} /></FormControl>
        <FormMessage />
      </FormItem>
    )} />
    <FormField name="password" render={({ field }) => (
      <FormItem>
        <FormLabel>Password</FormLabel>
        <FormControl><Input type="password" {...field} /></FormControl>
        <FormMessage />
      </FormItem>
    )} />
    <Button type="submit">Sign In</Button>
  </Form>
)`,
      },
      {
        title: "Registration form",
        description: "A registration form with validation.",
        code: `const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
})
return (
  <Form schema={registerSchema} onSubmit={handleRegister}>
    <FormField name="name" render={({ field }) => (
      <FormItem>
        <FormLabel>Name</FormLabel>
        <FormControl><Input {...field} /></FormControl>
        <FormMessage />
      </FormItem>
    )} />
    <FormField name="email" render={({ field }) => (
      <FormItem>
        <FormLabel>Email</FormLabel>
        <FormControl><Input type="email" {...field} /></FormControl>
        <FormMessage />
      </FormItem>
    )} />
    <FormField name="password" render={({ field }) => (
      <FormItem>
        <FormLabel>Password</FormLabel>
        <FormControl><Input type="password" {...field} /></FormControl>
        <FormMessage />
      </FormItem>
    )} />
    <Button type="submit">Create Account</Button>
  </Form>
)`,
      },
      {
        title: "Inline field validation",
        description: "Individual form field with custom validation feedback.",
        code: `<FormField name="username" render={({ field }) => (
  <FormItem>
    <FormLabel>Username</FormLabel>
    <FormControl>
      <Input placeholder="Choose a username" {...field} />
    </FormControl>
    <FormDescription>This will be your public display name.</FormDescription>
    <FormMessage />
  </FormItem>
)} />`,
      },
    ],
    useCases: ["Registration forms", "Login forms", "Data entry"],
    tips: [
      {
        title: "Validation",
        body: "Use Zod schemas for type-safe validation with descriptive error messages.",
      },
    ],
    dependencies: ["react-hook-form", "zod"],
  },
  {
    id: "input",
    name: "Input",
    description: "A styled text input field with support for various types and states.",
    category: "Forms",
    badges: [],
    props: [
      { name: "type", type: "string", default: '"text"', description: "HTML input type." },
      { name: "placeholder", type: "string", default: "-", description: "Placeholder text." },
    ],
    usage: `<Input placeholder="Enter your name" />`,
    examples: [
      {
        title: "Basic text input",
        description: "A standard text input with placeholder.",
        code: `<div className="space-y-2">
  <Label htmlFor="name">Full Name</Label>
  <Input id="name" placeholder="Enter your name" />
</div>`,
      },
      {
        title: "Search bar with icon",
        description: "A search input with a leading search icon.",
        code: `<div className="relative">
  <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
  <Input placeholder="Search..." value={query} onChange={(e) => setQuery(e.target.value)} className="pl-9" />
</div>`,
      },
      {
        title: "File input field",
        description: "A file upload input for documents.",
        code: `<div className="grid gap-2">
  <Label htmlFor="resume">Upload Resume</Label>
  <Input id="resume" type="file" accept=".pdf,.docx" onChange={(e) => handleFile(e.target.files?.[0])} />
  <p className="text-xs text-muted-foreground">Accepted formats: PDF, DOCX (max 5MB)</p>
</div>`,
      },
    ],
    useCases: ["Text fields", "Search bars", "Form inputs"],
    tips: [
      {
        title: "File input",
        body: "Use type='file' for file uploads. Pair with FileUpload component for better UX.",
      },
    ],
    dependencies: [],
  },
  {
    id: "label",
    name: "Label",
    description: "A form label element that associates with form controls via htmlFor or radix id.",
    category: "Forms",
    badges: ["Radix"],
    props: [
      {
        name: "htmlFor",
        type: "string",
        default: "-",
        description: "ID of the associated form control.",
      },
    ],
    usage: `<Label htmlFor="email">Email</Label>`,
    examples: [
      {
        title: "Associated with input",
        description: "A label linked to an input via htmlFor.",
        code: `<div className="grid gap-2">
  <Label htmlFor="email">Email Address</Label>
  <Input id="email" type="email" placeholder="you@example.com" />
</div>`,
      },
      {
        title: "Checkbox label",
        description: "A clickable label that toggles a checkbox.",
        code: `<div className="flex items-center gap-2">
  <Checkbox id="newsletter" />
  <Label htmlFor="newsletter">Subscribe to our newsletter</Label>
</div>`,
      },
      {
        title: "Radio group labels",
        description: "Labels associated with radio group items.",
        code: `<RadioGroup defaultValue="monthly">
  <div className="flex items-center gap-2">
    <RadioGroupItem value="monthly" id="monthly" />
    <Label htmlFor="monthly">Monthly ($9.99/mo)</Label>
  </div>
  <div className="flex items-center gap-2">
    <RadioGroupItem value="yearly" id="yearly" />
    <Label htmlFor="yearly">Yearly ($99.99/yr)</Label>
  </div>
</RadioGroup>`,
      },
    ],
    useCases: ["Form field labels", "Accessible form controls"],
    tips: [
      {
        title: "Clickable",
        body: "Clicking the label focuses the associated input automatically.",
      },
    ],
    dependencies: ["@radix-ui/react-label"],
  },
  {
    id: "popover",
    name: "Popover",
    description: "A floating card that appears near a trigger element for secondary content.",
    category: "Overlay",
    badges: ["Radix"],
    props: [
      { name: "open", type: "boolean", default: "-", description: "Controlled open state." },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        default: "-",
        description: "Callback when open state changes.",
      },
    ],
    usage: `<Popover>
  <PopoverTrigger>Info</PopoverTrigger>
  <PopoverContent>Content</PopoverContent>
</Popover>`,
    examples: [
      {
        title: "Inline help",
        description: "A popover providing contextual help.",
        code: `<Popover>
  <PopoverTrigger asChild>
    <Button variant="ghost" size="icon"><HelpCircle className="size-4" /></Button>
  </PopoverTrigger>
  <PopoverContent side="right" className="w-72">
    <h4 className="mb-1 text-sm font-semibold">API Key</h4>
    <p className="text-sm text-muted-foreground">Your API key is used to authenticate requests.</p>
  </PopoverContent>
</Popover>`,
      },
      {
        title: "Date picker container",
        description: "A popover wrapping a calendar component.",
        code: `const [date, setDate] = useState()
return (
  <Popover>
    <PopoverTrigger asChild>
      <Button variant="outline" className="justify-start text-left font-normal">
        <CalendarIcon className="mr-2 size-4" />
        {date ? format(date, "PPP") : <span>Pick a date</span>}
      </Button>
    </PopoverTrigger>
    <PopoverContent className="w-auto p-0" align="start">
      <Calendar mode="single" selected={date} onSelect={setDate} />
    </PopoverContent>
  </Popover>
)`,
      },
      {
        title: "Form popover",
        description: "A popover containing a quick-action form.",
        code: `<Popover open={open} onOpenChange={setOpen}>
  <PopoverTrigger asChild>
    <Button>Add Member</Button>
  </PopoverTrigger>
  <PopoverContent className="w-80">
    <div className="grid gap-4">
      <h4 className="font-medium">Invite Member</h4>
      <Input placeholder="Email address" />
      <Button onClick={() => { invite(); setOpen(false) }}>Send Invite</Button>
    </div>
  </PopoverContent>
</Popover>`,
      },
    ],
    useCases: ["Tooltips with rich content", "Inline help", "Date picker containers"],
    tips: [{ title: "Placement", body: "Use side and align props to control popover placement." }],
    dependencies: ["@radix-ui/react-popover"],
  },
  {
    id: "progress",
    name: "Progress",
    description: "A horizontal progress bar to indicate the completion status of a task.",
    category: "Feedback",
    badges: ["Radix"],
    props: [
      { name: "value", type: "number", default: "0", description: "Progress value (0-100)." },
    ],
    usage: `<Progress value={75} />`,
    examples: [
      {
        title: "Upload progress",
        description: "A progress bar showing file upload percentage.",
        code: `<div className="space-y-2">
  <div className="flex justify-between text-sm">
    <span>Uploading...</span>
    <span>{uploadProgress}%</span>
  </div>
  <Progress value={uploadProgress} />
  {uploadProgress === 100 && <p className="text-sm text-green-600">Upload complete!</p>}
</div>`,
      },
      {
        title: "Multi-step form",
        description: "Step progress indicator for a form wizard.",
        code: `<div className="space-y-2">
  <Progress value={(currentStep / totalSteps) * 100} />
  <p className="text-center text-sm text-muted-foreground">Step {currentStep} of {totalSteps}</p>
</div>`,
      },
      {
        title: "Indeterminate loading",
        description: "An indeterminate progress bar.",
        code: `<div className="space-y-4">
  <Progress />
  <p className="text-center text-sm text-muted-foreground">Processing your request...</p>
</div>`,
      },
    ],
    useCases: ["File upload progress", "Form completion steps", "Loading indicators"],
    tips: [
      {
        title: "Indeterminate",
        body: "Omit the value prop for an indeterminate loading animation.",
      },
    ],
    dependencies: ["@radix-ui/react-progress"],
  },
  {
    id: "radio-group",
    name: "RadioGroup",
    description: "A set of radio buttons where only one option can be selected at a time.",
    category: "Forms",
    badges: ["Radix"],
    props: [
      { name: "value", type: "string", default: "-", description: "Controlled selected value." },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        default: "-",
        description: "Callback when selection changes.",
      },
    ],
    usage: `<RadioGroup>
  <RadioGroupItem value="1" />
  <RadioGroupItem value="2" />
</RadioGroup>`,
    examples: [
      {
        title: "Payment method",
        description: "Radio group for selecting a payment method.",
        code: `<RadioGroup defaultValue="card">
  <div className="flex items-center gap-2">
    <RadioGroupItem value="card" id="card" />
    <Label htmlFor="card">Credit Card</Label>
  </div>
  <div className="flex items-center gap-2">
    <RadioGroupItem value="paypal" id="paypal" />
    <Label htmlFor="paypal">PayPal</Label>
  </div>
  <div className="flex items-center gap-2">
    <RadioGroupItem value="crypto" id="crypto" />
    <Label htmlFor="crypto">Cryptocurrency</Label>
  </div>
</RadioGroup>`,
      },
      {
        title: "Settings preference",
        description: "A preference selector for app theme.",
        code: `<RadioGroup defaultValue="system" onValueChange={setTheme}>
  <div className="flex items-center gap-2">
    <RadioGroupItem value="light" id="light" />
    <Label htmlFor="light">Light</Label>
  </div>
  <div className="flex items-center gap-2">
    <RadioGroupItem value="dark" id="dark" />
    <Label htmlFor="dark">Dark</Label>
  </div>
  <div className="flex items-center gap-2">
    <RadioGroupItem value="system" id="system" />
    <Label htmlFor="system">System</Label>
  </div>
</RadioGroup>`,
      },
      {
        title: "Quiz question",
        description: "A radio group used in an interactive quiz.",
        code: `<div className="space-y-3">
  <p className="text-sm font-medium">What is React?</p>
  <RadioGroup value={answer} onValueChange={setAnswer}>
    {options.map((opt) => (
      <div key={opt} className="flex items-center gap-2 rounded-lg border p-3">
        <RadioGroupItem value={opt} id={opt} />
        <Label htmlFor={opt} className="flex-1 cursor-pointer">{opt}</Label>
      </div>
    ))}
  </RadioGroup>
  <Button onClick={checkAnswer}>Submit</Button>
</div>`,
      },
    ],
    useCases: ["Single-select options", "Quiz answers", "Settings preference"],
    tips: [
      {
        title: "Orientation",
        body: "Use flex layout to arrange items horizontally or vertically.",
      },
    ],
    dependencies: ["@radix-ui/react-radio-group"],
  },
  {
    id: "scroll-area",
    name: "ScrollArea",
    description: "A custom scrollbar container with consistent cross-browser styling.",
    category: "Layout",
    badges: ["Radix"],
    props: [
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<ScrollArea className="h-40">
  <div>Long content...</div>
</ScrollArea>`,
    examples: [
      {
        title: "Chat message list",
        description: "A scrollable chat message container.",
        code: `<ScrollArea className="h-96 rounded-lg border p-4">
  {messages.map((msg) => (
    <div key={msg.id} className="mb-3 flex gap-3">
      <Avatar className="size-8"><AvatarFallback>{msg.author[0]}</AvatarFallback></Avatar>
      <div>
        <p className="text-sm font-medium">{msg.author}</p>
        <p className="text-sm text-muted-foreground">{msg.text}</p>
      </div>
    </div>
  ))}
</ScrollArea>`,
      },
      {
        title: "Code editor wrapper",
        description: "Wrapping a code block for horizontal scroll.",
        code: `<ScrollArea className="h-64 w-full rounded-lg border">
  <pre className="p-4 text-sm"><code>{longCodeSnippet}</code></pre>
</ScrollArea>`,
      },
      {
        title: "Sidebar navigation",
        description: "A scrollable list of navigation links.",
        code: `<ScrollArea className="flex-1">
  <nav className="p-2">
    {navItems.map((item) => (
      <a key={item.href} href={item.href}
        className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-accent">
        {item.icon} {item.label}
      </a>
    ))}
  </nav>
</ScrollArea>`,
      },
    ],
    useCases: ["Chat message lists", "Code editors", "Sidebar navigation"],
    tips: [
      {
        title: "Height",
        body: "Always set a fixed or max height on ScrollArea for the scrollbar to appear.",
      },
    ],
    dependencies: ["@radix-ui/react-scroll-area"],
  },
  {
    id: "select",
    name: "Select",
    description: "A dropdown selector for choosing a value from a list of options.",
    category: "Forms",
    badges: ["Radix"],
    props: [
      { name: "value", type: "string", default: "-", description: "Controlled selected value." },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        default: "-",
        description: "Callback when selection changes.",
      },
    ],
    usage: `<Select>
  <SelectTrigger>
    <SelectValue placeholder="Select..." />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="1">Option 1</SelectItem>
  </SelectContent>
</Select>`,
    examples: [
      {
        title: "Country selector",
        description: "A select for choosing a country from a list.",
        code: `<Select onValueChange={setCountry}>
  <SelectTrigger className="w-64">
    <SelectValue placeholder="Select a country" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="us">United States</SelectItem>
    <SelectItem value="ca">Canada</SelectItem>
    <SelectItem value="uk">United Kingdom</SelectItem>
    <SelectItem value="de">Germany</SelectItem>
  </SelectContent>
</Select>`,
      },
      {
        title: "Sorting control",
        description: "A select used as a sort dropdown.",
        code: `<div className="flex items-center gap-2">
  <Label className="text-sm">Sort by</Label>
  <Select value={sort} onValueChange={setSort}>
    <SelectTrigger className="w-40">
      <SelectValue />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="name">Name</SelectItem>
      <SelectItem value="date">Date</SelectItem>
      <SelectItem value="price">Price</SelectItem>
      <SelectItem value="popularity">Popularity</SelectItem>
    </SelectContent>
  </Select>
</div>`,
      },
      {
        title: "Form field with validation",
        description: "A select inside a form field with error state.",
        code: `<FormField name="role" render={({ field }) => (
  <FormItem>
    <FormLabel>Role</FormLabel>
    <Select onValueChange={field.onChange} defaultValue={field.value}>
      <FormControl>
        <SelectTrigger>
          <SelectValue placeholder="Select a role" />
        </SelectTrigger>
      </FormControl>
      <SelectContent>
        <SelectItem value="admin">Admin</SelectItem>
        <SelectItem value="editor">Editor</SelectItem>
        <SelectItem value="viewer">Viewer</SelectItem>
      </SelectContent>
    </Select>
    <FormMessage />
  </FormItem>
)} />`,
      },
    ],
    useCases: ["Form dropdowns", "Sorting options", "Filter controls"],
    tips: [
      { title: "Searchable", body: "Use Combobox component for searchable select functionality." },
    ],
    dependencies: ["@radix-ui/react-select"],
  },
  {
    id: "separator",
    name: "Separator",
    description: "A horizontal or vertical visual divider between sections.",
    category: "Layout",
    badges: ["Radix"],
    props: [
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        default: '"horizontal"',
        description: "Separator orientation.",
      },
    ],
    usage: `<Separator />`,
    examples: [
      {
        title: "Horizontal section divider",
        description: "A separator dividing two sections.",
        code: `<div>
  <h2 className="text-lg font-semibold">Profile</h2>
  <p className="text-sm text-muted-foreground">Manage your account settings.</p>
  <Separator className="my-4" />
  <h2 className="text-lg font-semibold">Notifications</h2>
  <p className="text-sm text-muted-foreground">Configure notification preferences.</p>
</div>`,
      },
      {
        title: "Vertical menu separator",
        description: "A vertical separator between toolbar buttons.",
        code: `<div className="flex items-center gap-2">
  <Button variant="ghost" size="icon"><Bold className="size-4" /></Button>
  <Button variant="ghost" size="icon"><Italic className="size-4" /></Button>
  <Button variant="ghost" size="icon"><Underline className="size-4" /></Button>
  <Separator orientation="vertical" className="mx-1 h-6" />
  <Button variant="ghost" size="icon"><List className="size-4" /></Button>
  <Button variant="ghost" size="icon"><ListOrdered className="size-4" /></Button>
</div>`,
      },
      {
        title: "Form field grouping",
        description: "Separators used to group form fields.",
        code: `<div className="space-y-4">
  <h3 className="text-sm font-medium">Personal Info</h3>
  <Input placeholder="First name" />
  <Input placeholder="Last name" />
  <Separator />
  <h3 className="text-sm font-medium">Address</h3>
  <Input placeholder="Street" />
  <Input placeholder="City" />
  <Separator />
  <h3 className="text-sm font-medium">Payment</h3>
  <Input placeholder="Card number" />
</div>`,
      },
    ],
    useCases: ["Dividing page sections", "Menu item separators", "Form field grouping"],
    tips: [
      {
        title: "Decorative",
        body: "Separator is purely visual and does not affect layout semantics.",
      },
    ],
    dependencies: ["@radix-ui/react-separator"],
  },
  {
    id: "skeleton",
    name: "Skeleton",
    description: "A loading placeholder that mimics the shape of content before it loads.",
    category: "Feedback",
    badges: [],
    props: [
      {
        name: "className",
        type: "string",
        default: "-",
        description: "Additional CSS classes for shape.",
      },
    ],
    usage: `<Skeleton className="h-4 w-52" />`,
    examples: [
      {
        title: "Card placeholder",
        description: "A skeleton placeholder mimicking a card.",
        code: `<Card className="w-72">
  <CardHeader>
    <Skeleton className="h-40 w-full rounded-lg" />
  </CardHeader>
  <CardContent className="space-y-2">
    <Skeleton className="h-4 w-3/4" />
    <Skeleton className="h-3 w-1/2" />
    <Skeleton className="h-8 w-full" />
  </CardContent>
</Card>`,
      },
      {
        title: "Text line loading",
        description: "Skeleton lines for text content.",
        code: `<div className="space-y-3">
  <Skeleton className="h-5 w-2/3" />
  <Skeleton className="h-4 w-full" />
  <Skeleton className="h-4 w-full" />
  <Skeleton className="h-4 w-3/4" />
</div>`,
      },
      {
        title: "Table row skeleton",
        description: "A skeleton row during data fetch.",
        code: `<div className="space-y-3">
  {Array.from({ length: 5 }).map((_, i) => (
    <div key={i} className="flex items-center gap-4">
      <Skeleton className="size-10 rounded-full" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-1/4" />
        <Skeleton className="h-3 w-1/2" />
      </div>
      <Skeleton className="h-8 w-20" />
    </div>
  ))}
</div>`,
      },
    ],
    useCases: ["Page loading states", "Card placeholders", "Text line loading"],
    tips: [
      { title: "Animation", body: "Skeleton automatically includes a shimmer animation effect." },
    ],
    dependencies: [],
  },
  {
    id: "slider",
    name: "Slider",
    description: "A range input where users can select a value by dragging a thumb along a track.",
    category: "Forms",
    badges: ["Radix"],
    props: [
      { name: "value", type: "number[]", default: "-", description: "Controlled slider value." },
      {
        name: "onValueChange",
        type: "(value: number[]) => void",
        default: "-",
        description: "Callback when value changes.",
      },
      { name: "min", type: "number", default: "0", description: "Minimum value." },
      { name: "max", type: "number", default: "100", description: "Maximum value." },
    ],
    usage: `<Slider defaultValue={[50]} max={100} step={1} />`,
    examples: [
      {
        title: "Volume control",
        description: "A slider for adjusting audio volume.",
        code: `<div className="flex items-center gap-3">
  <Volume1 className="size-4 text-muted-foreground" />
  <Slider value={[volume]} onValueChange={([v]) => setVolume(v)} max={100} step={1} className="flex-1" />
  <Volume2 className="size-4 text-muted-foreground" />
</div>`,
      },
      {
        title: "Price range filter",
        description: "A range slider for filtering by price.",
        code: `<div className="space-y-3">
  <div className="flex items-center justify-between">
    <span className="text-sm">Price Range</span>
    <span className="text-sm text-muted-foreground">\${priceRange[0]} — \${priceRange[1]}</span>
  </div>
  <Slider value={priceRange} onValueChange={setPriceRange} min={0} max={500} step={10} />
</div>`,
      },
      {
        title: "Brightness control",
        description: "A slider controlling preview image brightness.",
        code: `<div className="space-y-4">
  <img src="/preview.jpg" alt="Preview"
    style={{ filter: \`brightness(\${brightness}%)\` }}
    className="rounded-lg" />
  <div className="flex items-center gap-3">
    <Sun className="size-4" />
    <Slider value={[brightness]} onValueChange={([v]) => setBrightness(v)} min={0} max={200} />
  </div>
</div>`,
      },
    ],
    useCases: ["Volume controls", "Price range filters", "Brightness settings"],
    tips: [
      {
        title: "Range slider",
        body: "Provide two initial values for a range slider that selects a range.",
      },
    ],
    dependencies: ["@radix-ui/react-slider"],
  },
  {
    id: "switch",
    name: "Switch",
    description: "A toggle control for binary on/off settings.",
    category: "Forms",
    badges: ["Radix"],
    props: [
      { name: "checked", type: "boolean", default: "-", description: "Controlled checked state." },
      {
        name: "onCheckedChange",
        type: "(checked: boolean) => void",
        default: "-",
        description: "Callback when checked state changes.",
      },
    ],
    usage: `<Switch />`,
    examples: [
      {
        title: "Dark mode toggle",
        description: "A switch that toggles between themes.",
        code: `<div className="flex items-center justify-between rounded-lg border p-3">
  <div>
    <p className="text-sm font-medium">Dark Mode</p>
    <p className="text-xs text-muted-foreground">Toggle dark theme</p>
  </div>
  <Switch checked={isDark} onCheckedChange={toggleTheme} />
</div>`,
      },
      {
        title: "Notification preferences",
        description: "Multiple switches for notification control.",
        code: `<div className="space-y-4">
  <div className="flex items-center justify-between">
    <Label htmlFor="email-notif">Email Notifications</Label>
    <Switch id="email-notif" checked={emailNotif} onCheckedChange={setEmailNotif} />
  </div>
  <div className="flex items-center justify-between">
    <Label htmlFor="push-notif">Push Notifications</Label>
    <Switch id="push-notif" checked={pushNotif} onCheckedChange={setPushNotif} />
  </div>
  <div className="flex items-center justify-between">
    <Label htmlFor="sms-notif">SMS Notifications</Label>
    <Switch id="sms-notif" checked={smsNotif} onCheckedChange={setSmsNotif} />
  </div>
</div>`,
      },
      {
        title: "Feature flag control",
        description: "An admin feature flag toggle.",
        code: `<div className="flex items-center justify-between rounded-lg border p-4">
  <div className="space-y-0.5">
    <p className="text-sm font-medium">Beta Features</p>
    <p className="text-xs text-muted-foreground">Enable access to upcoming features</p>
  </div>
  <Switch checked={betaEnabled} onCheckedChange={setBetaEnabled} disabled={!isAdmin} />
</div>`,
      },
    ],
    useCases: ["Dark mode toggle", "Notification preferences", "Feature flags"],
    tips: [{ title: "Label", body: "Always pair Switch with a Label for accessibility." }],
    dependencies: ["@radix-ui/react-switch"],
  },
  {
    id: "table",
    name: "Table",
    description: "A responsive data table component with semantic HTML structure.",
    category: "Data Display",
    badges: [],
    props: [],
    usage: `<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Email</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>John</TableCell>
      <TableCell>john@example.com</TableCell>
    </TableRow>
  </TableBody>
</Table>`,
    examples: [
      {
        title: "User directory",
        description: "A table displaying a list of users.",
        code: `<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Email</TableHead>
      <TableHead>Role</TableHead>
      <TableHead>Status</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {users.map((user) => (
      <TableRow key={user.id}>
        <TableCell className="font-medium">{user.name}</TableCell>
        <TableCell>{user.email}</TableCell>
        <TableCell>{user.role}</TableCell>
        <TableCell>
          <Badge variant={user.active ? "default" : "secondary"}>
            {user.active ? "Active" : "Inactive"}
          </Badge>
        </TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>`,
      },
      {
        title: "With actions column",
        description: "A table with an actions dropdown on each row.",
        code: `<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Product</TableHead>
      <TableHead>Price</TableHead>
      <TableHead>Stock</TableHead>
      <TableHead className="w-12" />
    </TableRow>
  </TableHeader>
  <TableBody>
    {products.map((p) => (
      <TableRow key={p.id}>
        <TableCell>{p.name}</TableCell>
        <TableCell>\${p.price}</TableCell>
        <TableCell>{p.stock}</TableCell>
        <TableCell>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Edit</DropdownMenuItem>
              <DropdownMenuItem>Delete</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>`,
      },
      {
        title: "Sortable header",
        description: "A table with clickable column headers for sorting.",
        code: `<Table>
  <TableHeader>
    <TableRow>
      {columns.map((col) => (
        <TableHead key={col.key} className="cursor-pointer hover:text-foreground"
          onClick={() => toggleSort(col.key)}>
          <div className="flex items-center gap-1">
            {col.label}
            {sortKey === col.key && <ArrowUpDown className="size-3" />}
          </div>
        </TableHead>
      ))}
    </TableRow>
  </TableHeader>
  <TableBody>
    {sortedData.map((row) => (
      <TableRow key={row.id}>
        {columns.map((col) => <TableCell key={col.key}>{row[col.key]}</TableCell>)}
      </TableRow>
    ))}
  </TableBody>
</Table>`,
      },
    ],
    useCases: ["Data grids", "Reporting tables", "Admin panels"],
    tips: [
      {
        title: "Responsive",
        body: "Wrap in a container with overflow-x for horizontal scroll on mobile.",
      },
    ],
    dependencies: [],
  },
  {
    id: "tabs",
    name: "Tabs",
    description: "A set of layered sections displayed one at a time via tab navigation.",
    category: "Layout",
    badges: ["Radix"],
    props: [
      { name: "value", type: "string", default: "-", description: "Controlled active tab value." },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        default: "-",
        description: "Callback when tab changes.",
      },
    ],
    usage: `<Tabs defaultValue="account">
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
  </TabsList>
  <TabsContent value="account">Account content</TabsContent>
</Tabs>`,
    examples: [
      {
        title: "Account settings",
        description: "Tabbed settings page for different sections.",
        code: `<Tabs defaultValue="profile">
  <TabsList>
    <TabsTrigger value="profile">Profile</TabsTrigger>
    <TabsTrigger value="security">Security</TabsTrigger>
    <TabsTrigger value="billing">Billing</TabsTrigger>
  </TabsList>
  <TabsContent value="profile" className="space-y-4">
    <Input placeholder="Display name" />
    <Input placeholder="Bio" />
  </TabsContent>
  <TabsContent value="security" className="space-y-4">
    <Input type="password" placeholder="Current password" />
    <Input type="password" placeholder="New password" />
  </TabsContent>
  <TabsContent value="billing">
    <p className="text-sm text-muted-foreground">Manage your subscription and invoices.</p>
  </TabsContent>
</Tabs>`,
      },
      {
        title: "Code documentation tabs",
        description: "Tabs switching between code snippets.",
        code: `<Tabs defaultValue="tsx">
  <TabsList>
    <TabsTrigger value="tsx">TSX</TabsTrigger>
    <TabsTrigger value="js">JavaScript</TabsTrigger>
    <TabsTrigger value="css">CSS</TabsTrigger>
  </TabsList>
  <TabsContent value="tsx">
    <pre className="rounded-lg bg-muted p-4 text-sm"><code>{tsxCode}</code></pre>
  </TabsContent>
  <TabsContent value="js">
    <pre className="rounded-lg bg-muted p-4 text-sm"><code>{jsCode}</code></pre>
  </TabsContent>
  <TabsContent value="css">
    <pre className="rounded-lg bg-muted p-4 text-sm"><code>{cssCode}</code></pre>
  </TabsContent>
</Tabs>`,
      },
      {
        title: "Controlled tabs",
        description: "Tabs controlled externally with React state.",
        code: `const [activeTab, setActiveTab] = useState("overview")
return (
  <div>
    <Tabs value={activeTab} onValueChange={setActiveTab}>
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="analytics">Analytics</TabsTrigger>
        <TabsTrigger value="reports">Reports</TabsTrigger>
      </TabsList>
      <TabsContent value="overview"><p>Dashboard overview content</p></TabsContent>
      <TabsContent value="analytics"><p>Analytics charts and data</p></TabsContent>
      <TabsContent value="reports"><p>Downloadable reports</p></TabsContent>
    </Tabs>
    <Button onClick={() => setActiveTab("reports")} className="mt-4">Go to Reports</Button>
  </div>
)`,
      },
    ],
    useCases: ["Settings panels", "Profile sections", "Documentation pages"],
    tips: [
      {
        title: "Keyboard",
        body: "Arrow keys navigate between tabs when a tab trigger is focused.",
      },
    ],
    dependencies: ["@radix-ui/react-tabs"],
  },
  {
    id: "textarea",
    name: "Textarea",
    description: "A multi-line text input field for larger amounts of content.",
    category: "Forms",
    badges: [],
    props: [
      { name: "placeholder", type: "string", default: "-", description: "Placeholder text." },
    ],
    usage: `<Textarea placeholder="Write your message..." />`,
    examples: [
      {
        title: "Message composition",
        description: "A textarea for composing a message.",
        code: `<div className="space-y-2">
  <Label htmlFor="message">Message</Label>
  <Textarea id="message" placeholder="Write your message..." className="min-h-24" />
  <p className="text-xs text-muted-foreground">{message.length}/500 characters</p>
</div>`,
      },
      {
        title: "Description field",
        description: "A textarea for product descriptions.",
        code: `<FormField name="description" render={({ field }) => (
  <FormItem>
    <FormLabel>Description</FormLabel>
    <FormControl>
      <Textarea placeholder="Describe your product in detail..." className="min-h-32 resize-y" {...field} />
    </FormControl>
    <FormDescription>Provide a thorough description for better search results.</FormDescription>
    <FormMessage />
  </FormItem>
)} />`,
      },
      {
        title: "Code input area",
        description: "A textarea for pasting code snippets.",
        code: `<div className="space-y-2">
  <div className="flex items-center justify-between">
    <Label htmlFor="code">Paste your code</Label>
    <Button variant="ghost" size="sm" onClick={formatCode}>Format</Button>
  </div>
  <Textarea id="code" value={code} onChange={(e) => setCode(e.target.value)}
    className="min-h-48 font-mono text-sm" placeholder="// Paste or type your code here..." />
</div>`,
      },
    ],
    useCases: ["Message composition", "Description fields", "Code input"],
    tips: [
      {
        title: "Resize",
        body: "Control resizing via CSS with resize-none, resize-y, or resize-both.",
      },
    ],
    dependencies: [],
  },
  {
    id: "tooltip",
    name: "Tooltip",
    description: "A floating text label that appears on hover or focus to explain an element.",
    category: "Overlay",
    badges: ["Radix"],
    props: [
      { name: "content", type: "ReactNode", default: "-", description: "Tooltip content." },
      {
        name: "delayDuration",
        type: "number",
        default: "700",
        description: "Delay in ms before tooltip appears.",
      },
    ],
    usage: `<Tooltip content="Helpful info">
  <Button>Hover me</Button>
</Tooltip>`,
    examples: [
      {
        title: "Icon explanation",
        description: "A tooltip explaining an icon button.",
        code: `<Tooltip content="Add to Favorites">
  <Button variant="ghost" size="icon">
    <Heart className="size-4" />
  </Button>
</Tooltip>`,
      },
      {
        title: "Truncated text label",
        description: "A tooltip showing the full truncated text.",
        code: `<Tooltip content="Ultra HD 4K Wireless Bluetooth Headphones with Noise Cancellation">
  <span className="max-w-48 truncate text-sm">
    Ultra HD 4K Wireless Bluetooth Headphones with Noise Cancellation
  </span>
</Tooltip>`,
      },
      {
        title: "Keyboard shortcut hint",
        description: "A tooltip showing a keyboard shortcut.",
        code: `<Tooltip content="Save (Ctrl+S)">
  <Button variant="outline" size="sm" onClick={handleSave}>
    <Save className="mr-2 size-4" /> Save
  </Button>
</Tooltip>`,
      },
    ],
    useCases: ["Icon explanations", "Truncated text labels", "Shortcut hints"],
    tips: [
      { title: "Delay", body: "Adjust delayDuration to control how quickly the tooltip appears." },
    ],
    dependencies: ["@radix-ui/react-tooltip"],
  },
  {
    id: "calendar",
    name: "Calendar",
    description:
      "A date picker calendar component built on react-day-picker with support for single, multi, and range selection.",
    category: "Data Display",
    badges: [],
    props: [
      {
        name: "mode",
        type: '"single" | "multiple" | "range"',
        default: "-",
        description: "Selection mode.",
      },
      {
        name: "selected",
        type: "Date | Date[] | DateRange",
        default: "-",
        description: "Selected date(s).",
      },
      {
        name: "onSelect",
        type: "(date) => void",
        default: "-",
        description: "Callback when a date is selected.",
      },
      {
        name: "showOutsideDays",
        type: "boolean",
        default: "true",
        description: "Show days from adjacent months.",
      },
      {
        name: "initialFocus",
        type: "boolean",
        default: "false",
        description: "Focus the calendar on mount.",
      },
    ],
    usage: `<Calendar mode="single" selected={date} onSelect={setDate} />`,
    examples: [
      {
        title: "Single date select",
        description: "Basic single date picker with controlled state.",
        code: `const [date, setDate] = useState()
return <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-md border" />`,
      },
      {
        title: "Date range picker",
        description: "Select a start and end date range.",
        code: `const [range, setRange] = useState()
return <Calendar mode="range" selected={range} onSelect={setRange} className="rounded-md border" />`,
      },
      {
        title: "With initial focus",
        description: "Calendar with initialFocus for popover integration.",
        code: `<Calendar mode="single" selected={date} onSelect={setDate} initialFocus />`,
      },
    ],
    useCases: ["Date picker popovers", "Event calendars", "Booking date selection"],
    tips: [
      {
        title: "react-day-picker props",
        body: "Calendar accepts all react-day-picker DayPicker props.",
      },
      {
        title: "Range mode",
        body: "Use mode='range' with selected as { from, to } for range selection.",
      },
    ],
    dependencies: ["react-day-picker", "date-fns"],
  },
  {
    id: "carousel",
    name: "Carousel",
    description:
      "A slideshow carousel built on Embla, supporting horizontal and vertical orientations with navigation controls.",
    category: "Data Display",
    badges: [],
    props: [
      {
        name: "opts",
        type: "CarouselOptions",
        default: "-",
        description: "Embla carousel options.",
      },
      {
        name: "plugins",
        type: "CarouselPlugin[]",
        default: "-",
        description: "Embla carousel plugins.",
      },
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        default: '"horizontal"',
        description: "Scroll direction.",
      },
      {
        name: "setApi",
        type: "(api: CarouselApi) => void",
        default: "-",
        description: "Callback with the Embla API.",
      },
    ],
    usage: `<Carousel className="w-full max-w-sm">
  <CarouselContent>
    <CarouselItem>Slide 1</CarouselItem>
    <CarouselItem>Slide 2</CarouselItem>
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>`,
    examples: [
      {
        title: "Image gallery",
        description: "A carousel displaying product images.",
        code: `<Carousel className="w-full max-w-md mx-auto">
  <CarouselContent>
    {images.map((src, i) => (
      <CarouselItem key={i}>
        <img src={src} alt={\`Slide \${i + 1}\`} className="rounded-lg object-cover" />
      </CarouselItem>
    ))}
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>`,
      },
      {
        title: "Vertical carousel",
        description: "A vertically oriented carousel for testimonials.",
        code: `<Carousel orientation="vertical" className="h-64 w-full">
  <CarouselContent className="-mt-4 h-full">
    {items.map((item, i) => (
      <CarouselItem key={i} className="pt-4 basis-full">
        <div className="rounded-lg border p-4">{item.content}</div>
      </CarouselItem>
    ))}
  </CarouselContent>
</Carousel>`,
      },
      {
        title: "Controlled API",
        description: "Using setApi to control the carousel externally.",
        code: `const [api, setApi] = useState()
useEffect(() => { if (!api) return; api.on("select", () => setCount(api.selectedScrollSnap())) }, [api])
return <Carousel setApi={setApi}><CarouselContent>...</CarouselContent></Carousel>`,
      },
    ],
    useCases: ["Image galleries", "Product showcases", "Testimonial sliders"],
    tips: [
      {
        title: "Auto-play",
        body: "Use Embla plugins or setInterval with api.scrollNext() for auto-play.",
      },
      { title: "Thumbnails", body: "Connect two carousels via setApi to sync a thumbnail strip." },
    ],
    dependencies: ["embla-carousel-react"],
  },
  {
    id: "chart",
    name: "Chart",
    description:
      "A chart container built on Recharts with config-driven theming, tooltips, and legends.",
    category: "Data Display",
    badges: [],
    props: [
      {
        name: "config",
        type: "ChartConfig",
        default: "-",
        description: "Configuration for chart colors and labels.",
      },
      {
        name: "children",
        type: "ReactNode",
        default: "-",
        description: "Recharts chart elements.",
      },
    ],
    usage: `<ChartContainer config={config}>
  <LineChart data={data}>
    <XAxis dataKey="month" />
    <ChartTooltip content={<ChartTooltipContent />} />
    <Line dataKey="value" />
  </LineChart>
</ChartContainer>`,
    examples: [
      {
        title: "Line chart",
        description: "A line chart with tooltip and legend.",
        code: `const config = { views: { label: "Page Views", color: "hsl(var(--primary))" } }
return (
  <ChartContainer config={config} className="h-64 w-full">
    <LineChart data={pageData}>
      <XAxis dataKey="date" />
      <ChartTooltip content={<ChartTooltipContent />} />
      <Line dataKey="views" stroke="var(--color-views)" />
    </LineChart>
  </ChartContainer>
)`,
      },
      {
        title: "Bar chart with legend",
        description: "A bar chart showing revenue breakdown.",
        code: `const config = { revenue: { label: "Revenue", color: "#10b981" } }
return (
  <ChartContainer config={config} className="h-64 w-full">
    <BarChart data={revenueData}>
      <XAxis dataKey="month" />
      <ChartTooltip content={<ChartTooltipContent />} />
      <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
    </BarChart>
  </ChartContainer>
)`,
      },
      {
        title: "Pie chart",
        description: "A pie chart with custom legend.",
        code: `const config = { browsers: { label: "Browsers" } }
return (
  <ChartContainer config={config} className="h-64 w-full">
    <PieChart>
      <Pie data={browserData} dataKey="value" nameKey="name" />
      <ChartLegend content={<ChartLegendContent />} />
    </PieChart>
  </ChartContainer>
)`,
      },
    ],
    useCases: ["Dashboard analytics", "Sales reporting", "Data visualization"],
    tips: [
      {
        title: "Theme support",
        body: "Use theme in ChartConfig for light/dark color values automatically.",
      },
      {
        title: "Aspect ratio",
        body: "Control chart size via className; aspect-video is the default.",
      },
    ],
    dependencies: ["recharts"],
  },
  {
    id: "code",
    name: "Code",
    description: "An inline code element styled with a monospace font and muted background.",
    category: "Data Display",
    badges: [],
    props: [
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `The <Code>npm install</Code> command installs dependencies.`,
    examples: [
      {
        title: "Inline code in text",
        description: "Use Code inline within paragraphs.",
        code: `<p className="text-sm text-muted-foreground">
  Run <Code>npm run dev</Code> to start the development server.
</p>`,
      },
      {
        title: "Code in documentation",
        description: "Highlighting a prop type in docs.",
        code: `<p>The <Code>variant</Code> prop accepts <Code>"default" | "destructive"</Code>.</p>`,
      },
      {
        title: "List of commands",
        description: "Multiple inline code items in a list.",
        code: `<ul className="space-y-1 list-disc list-inside text-sm">
  <li><Code>git add .</Code> — stage changes</li>
  <li><Code>git commit -m "msg"</Code> — commit</li>
  <li><Code>git push</Code> — push to remote</li>
</ul>`,
      },
    ],
    useCases: ["Inline code in docs", "Keyboard shortcuts", "Command references"],
    tips: [
      {
        title: "Semantic",
        body: "Renders as <code> element, which is semantically correct for code.",
      },
    ],
    dependencies: [],
  },
  {
    id: "code-block",
    name: "CodeBlock",
    description: "A code block with syntax language label and a copy-to-clipboard button.",
    category: "Data Display",
    badges: [],
    props: [
      { name: "code", type: "string", default: "-", description: "The source code to display." },
      {
        name: "language",
        type: "string",
        default: "-",
        description: "Language label shown in the header.",
      },
    ],
    usage: `<CodeBlock code="const x = 1" language="js" />`,
    examples: [
      {
        title: "JavaScript snippet",
        description: "A code block showing JS code with copy button.",
        code: `<CodeBlock code={\`function greet(name) {
  return \`Hello, \${name}!\`
}\`} language="js" />`,
      },
      {
        title: "Shell command",
        description: "A shell command block.",
        code: `<CodeBlock code="npm install x-components" language="bash" />`,
      },
      {
        title: "TypeScript example",
        description: "TypeScript code with types.",
        code: `<CodeBlock code={\`interface Props {
  title: string
  count: number
}\`} language="ts" />`,
      },
    ],
    useCases: ["Documentation code examples", "Blog post snippets", "CLI command display"],
    tips: [
      {
        title: "Copy feedback",
        body: "Shows a check icon for 2 seconds after copy to confirm success.",
      },
      {
        title: "Language label",
        body: "The language prop is displayed as a small label in the top-left.",
      },
    ],
    dependencies: [],
  },
  {
    id: "command",
    name: "Command",
    description:
      "A command palette component built on cmdk, with search input, grouped items, and optional dialog mode.",
    category: "Data Display",
    badges: [],
    props: [
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<Command>
  <CommandInput placeholder="Search..." />
  <CommandList>
    <CommandEmpty>No results.</CommandEmpty>
    <CommandGroup heading="Actions">
      <CommandItem>New File</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`,
    examples: [
      {
        title: "Dialog command palette",
        description: "A searchable command palette inside a dialog.",
        code: `<CommandDialog open={open} onOpenChange={setOpen}>
  <CommandInput placeholder="Type a command..." />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Navigation">
      <CommandItem onSelect={() => router.push("/")}>Home</CommandItem>
      <CommandItem onSelect={() => router.push("/settings")}>Settings</CommandItem>
    </CommandGroup>
  </CommandList>
</CommandDialog>`,
      },
      {
        title: "Search with icons",
        description: "Command items with leading icons.",
        code: `<Command>
  <CommandInput placeholder="Search actions..." />
  <CommandList>
    <CommandItem><File className="mr-2" /> New File</CommandItem>
    <CommandItem><Search className="mr-2" /> Find</CommandItem>
    <CommandItem><Settings className="mr-2" /> Settings</CommandItem>
  </CommandList>
</Command>`,
      },
      {
        title: "Grouped results",
        description: "Commands grouped by category.",
        code: `<Command>
  <CommandInput placeholder="Search..." />
  <CommandList>
    <CommandGroup heading="Pages">
      <CommandItem>Dashboard</CommandItem>
      <CommandItem>Analytics</CommandItem>
    </CommandGroup>
    <CommandSeparator />
    <CommandGroup heading="Actions">
      <CommandItem>Export</CommandItem>
      <CommandItem>Print</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`,
      },
    ],
    useCases: ["Command palettes", "Searchable menus", "Keyboard-first navigation"],
    tips: [
      {
        title: "Dialog mode",
        body: "Use CommandDialog for an overlay command palette experience.",
      },
      {
        title: "Filtering",
        body: "cmdk handles filtering automatically via the CommandInput value.",
      },
    ],
    dependencies: ["cmdk"],
  },
  {
    id: "description-list",
    name: "DescriptionList",
    description:
      "A semantic description list component for displaying key-value pairs in a structured layout.",
    category: "Data Display",
    badges: [],
    props: [
      {
        name: "items",
        type: "DescriptionItem[]",
        default: "-",
        description: "Array of term/description pairs.",
      },
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<DescriptionList
  items={[
    { term: "Email", description: "john@example.com" },
    { term: "Role", description: "Admin" },
  ]}
/>`,
    examples: [
      {
        title: "User profile details",
        description: "Displaying user profile information.",
        code: `<DescriptionList
  items={[
    { term: "Full Name", description: "John Doe" },
    { term: "Email", description: "john@example.com" },
    { term: "Location", description: "San Francisco, CA" },
    { term: "Member Since", description: "Jan 2024" },
  ]}
/>`,
      },
      {
        title: "Product specifications",
        description: "Technical specs displayed in a description list.",
        code: `<DescriptionList
  items={[
    { term: "Processor", description: "Intel Core i7" },
    { term: "Memory", description: "16GB DDR5" },
    { term: "Storage", description: "512GB SSD" },
    { term: "Display", description: "15.6\" 4K OLED" },
  ]}
/>`,
      },
      {
        title: "Order summary",
        description: "Key-value pairs for an order confirmation.",
        code: `<DescriptionList
  items={[
    { term: "Order ID", description: "#ORD-2024-001" },
    { term: "Status", description: <Badge variant="secondary">Processing</Badge> },
    { term: "Total", description: <span className="font-bold">$129.99</span> },
  ]}
/>`,
      },
    ],
    useCases: ["User profiles", "Product specifications", "Order summaries"],
    tips: [
      { title: "Semantic HTML", body: "Renders as <dl> / <dt> / <dd> for proper accessibility." },
    ],
    dependencies: [],
  },
  {
    id: "gauge",
    name: "Gauge",
    description: "A circular gauge / speedometer chart showing a percentage value with an arc.",
    category: "Data Display",
    badges: [],
    props: [
      {
        name: "value",
        type: "number",
        default: "-",
        description: "Current value (clamped between min and max).",
      },
      { name: "min", type: "number", default: "0", description: "Minimum value." },
      { name: "max", type: "number", default: "100", description: "Maximum value." },
      { name: "size", type: "number", default: "120", description: "SVG dimension in pixels." },
      { name: "strokeWidth", type: "number", default: "8", description: "Thickness of the arc." },
    ],
    usage: `<Gauge value={75} size={120} strokeWidth={8} />`,
    examples: [
      {
        title: "CPU usage",
        description: "A gauge showing current CPU utilization.",
        code: `<div className="flex flex-col items-center gap-2">
  <Gauge value={cpuUsage} size={140} strokeWidth={10} />
  <span className="text-sm text-muted-foreground">CPU Usage</span>
</div>`,
      },
      {
        title: "Battery level",
        description: "Battery percentage displayed as a gauge.",
        code: `<Gauge value={batteryLevel} min={0} max={100} size={100} strokeWidth={6} />`,
      },
      {
        title: "Dashboard metric",
        description: "A gauge used in an analytics dashboard.",
        code: `<div className="grid grid-cols-3 gap-4">
  <div className="flex flex-col items-center"><Gauge value={85} size={100} /><span className="text-xs">Memory</span></div>
  <div className="flex flex-col items-center"><Gauge value={62} size={100} /><span className="text-xs">Disk</span></div>
  <div className="flex flex-col items-center"><Gauge value={45} size={100} /><span className="text-xs">Network</span></div>
</div>`,
      },
    ],
    useCases: ["Dashboard KPIs", "Resource utilization", "Progress visualization"],
    tips: [
      {
        title: "Custom sizing",
        body: "Adjust size and strokeWidth to fit different layout contexts.",
      },
    ],
    dependencies: [],
  },
  {
    id: "image",
    name: "Image",
    description: "An enhanced image component with lazy loading and a fallback UI on error.",
    category: "Data Display",
    badges: [],
    props: [
      { name: "src", type: "string", default: "-", description: "Image source URL." },
      { name: "alt", type: "string", default: '""', description: "Alt text for the image." },
      {
        name: "fallback",
        type: "string",
        default: "-",
        description: "Fallback text shown when the image fails to load.",
      },
    ],
    usage: `<Image src="/photo.jpg" alt="Photo" fallback="No image" className="h-48 w-full" />`,
    examples: [
      {
        title: "Profile photo",
        description: "User profile image with fallback text.",
        code: `<Image src={user.avatar} alt={user.name} fallback={user.initials} className="size-12 rounded-full" />`,
      },
      {
        title: "Gallery grid",
        description: "A responsive image grid.",
        code: `<div className="grid grid-cols-3 gap-4">
  {photos.map((p, i) => (
    <Image key={i} src={p.url} alt={p.caption} fallback="Failed" className="h-32 w-full object-cover rounded-lg" />
  ))}
</div>`,
      },
      {
        title: "Banner image",
        description: "Full-width hero banner with lazy loading.",
        code: `<Image src="/banner.jpg" alt="Hero banner" className="h-64 w-full object-cover rounded-xl" />`,
      },
    ],
    useCases: ["User avatars", "Photo galleries", "Hero banners"],
    tips: [
      {
        title: "Fallback display",
        body: "When the image fails, a centered fallback div replaces the img tag.",
      },
    ],
    dependencies: [],
  },
  {
    id: "sparkline",
    name: "Sparkline",
    description: "A mini inline chart for visualizing trends in a compact footprint.",
    category: "Data Display",
    badges: [],
    props: [
      { name: "data", type: "number[]", default: "-", description: "Array of data points." },
      { name: "width", type: "number", default: "120", description: "SVG width in pixels." },
      { name: "height", type: "number", default: "32", description: "SVG height in pixels." },
      {
        name: "color",
        type: "string",
        default: '"hsl(var(--primary))"',
        description: "Stroke color of the line.",
      },
    ],
    usage: `<Sparkline data={[10, 25, 15, 40, 30, 55]} />`,
    examples: [
      {
        title: "Revenue trend",
        description: "A sparkline showing daily revenue fluctuations.",
        code: `<div className="flex items-center gap-3">
  <span className="text-sm font-medium">Revenue</span>
  <Sparkline data={dailyRevenue} width={160} height={40} color="hsl(var(--primary))" />
</div>`,
      },
      {
        title: "Multiple metrics",
        description: "Sparkline next to each stat card.",
        code: `<div className="space-y-3">
  <div className="flex items-center justify-between"><span>Page Views</span><Sparkline data={views} width={100} /></div>
  <div className="flex items-center justify-between"><span>Users</span><Sparkline data={users} width={100} color="#10b981" /></div>
</div>`,
      },
      {
        title: "Custom colored sparkline",
        description: "A sparkline using a custom hex color for negative trends.",
        code: `<Sparkline data={decliningData} color="#ef4444" width={200} height={48} />`,
      },
    ],
    useCases: ["Inline trend visualization", "Dashboard mini-charts", "Metric sparklines"],
    tips: [
      {
        title: "Auto-scale",
        body: "Sparkline auto-scales to fit the data within the given dimensions.",
      },
    ],
    dependencies: [],
  },
  {
    id: "stat-card",
    name: "StatCard",
    description: "A statistics card displaying a title, value, optional trend indicator, and icon.",
    category: "Data Display",
    badges: [],
    props: [
      { name: "title", type: "string", default: "-", description: "Card title label." },
      {
        name: "value",
        type: "string | number",
        default: "-",
        description: "The main statistic value.",
      },
      {
        name: "description",
        type: "string",
        default: "-",
        description: "Additional context below the value.",
      },
      {
        name: "icon",
        type: "ComponentType<{ size?: number }>",
        default: "-",
        description: "Icon component displayed in the header.",
      },
      {
        name: "trend",
        type: '"up" | "down" | "neutral"',
        default: "-",
        description: "Trend direction indicator.",
      },
      {
        name: "trendValue",
        type: "string",
        default: "-",
        description: "Text next to the trend icon.",
      },
    ],
    usage: `<StatCard
  title="Total Revenue"
  value="$45,231"
  description="+20.1% from last month"
  icon={DollarSign}
  trend="up"
  trendValue="+20.1%"
/>`,
    examples: [
      {
        title: "Sales dashboard",
        description: "A row of stat cards for key metrics.",
        code: `<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
  <StatCard title="Revenue" value="$89,452" icon={DollarSign} trend="up" trendValue="+12.5%" />
  <StatCard title="Orders" value="2,341" icon={ShoppingCart} trend="up" trendValue="+8.2%" />
  <StatCard title="Customers" value="1,892" icon={Users} trend="down" trendValue="-3.1%" />
</div>`,
      },
      {
        title: "Without trend",
        description: "A simple stat card with no trend indicator.",
        code: `<StatCard title="Total Users" value="12,340" description="All registered users" icon={Users} />`,
      },
      {
        title: "Neutral trend",
        description: "Stat card with a neutral trend.",
        code: `<StatCard title="Bounce Rate" value="32.1%" trend="neutral" trendValue="0%" />`,
      },
    ],
    useCases: ["Dashboard KPIs", "Analytics overview", "Admin metrics"],
    tips: [
      {
        title: "Icon sizing",
        body: "Icon is rendered at 18px size inside a primary/10 rounded container.",
      },
    ],
    dependencies: [],
  },
  {
    id: "trend",
    name: "Trend",
    description:
      "A compact inline trend indicator showing a numeric change with an up/down/neutral icon.",
    category: "Data Display",
    badges: [],
    props: [
      { name: "value", type: "number", default: "-", description: "The numeric change value." },
      {
        name: "format",
        type: '"percentage" | "number"',
        default: '"percentage"',
        description: "How the value is displayed.",
      },
    ],
    usage: `<Trend value={12.5} format="percentage" />`,
    examples: [
      {
        title: "Percentage increase",
        description: "A positive percentage change.",
        code: `<div className="flex items-center gap-2">
  <span className="text-sm">Revenue</span>
  <Trend value={15.3} format="percentage" />
</div>`,
      },
      {
        title: "Number decrease",
        description: "A negative numeric change.",
        code: `<Trend value={-42} format="number" />`,
      },
      {
        title: "Neutral value",
        description: "No change displayed.",
        code: `<Trend value={0} format="percentage" />`,
      },
    ],
    useCases: ["Dashboard indicators", "Metric comparisons", "Change labeling"],
    tips: [
      {
        title: "Color coding",
        body: "Positive values show green, negative red, and neutral shows muted.",
      },
    ],
    dependencies: [],
  },
  {
    id: "banner",
    name: "Banner",
    description:
      "A full-width notification banner at the top of a page with optional dismiss button.",
    category: "Feedback",
    badges: [],
    props: [
      {
        name: "variant",
        type: '"info" | "success" | "warning" | "danger"',
        default: '"info"',
        description: "Visual variant.",
      },
      {
        name: "dismissible",
        type: "boolean",
        default: "true",
        description: "Show a dismiss button.",
      },
      {
        name: "onDismiss",
        type: "() => void",
        default: "-",
        description: "Callback when dismissed.",
      },
      { name: "children", type: "ReactNode", default: "-", description: "Banner content." },
    ],
    usage: `<Banner variant="warning">Your trial ends in 3 days.</Banner>`,
    examples: [
      {
        title: "Success banner",
        description: "A success notification banner.",
        code: `<Banner variant="success">Your account has been upgraded to Pro!</Banner>`,
      },
      {
        title: "Dismissible warning",
        description: "A warning banner the user can dismiss.",
        code: `<Banner variant="warning" dismissible onDismiss={() => analytics.track("banner-dismissed")}>
  Your payment method is expiring soon.
</Banner>`,
      },
      {
        title: "Danger alert",
        description: "A critical error banner.",
        code: `<Banner variant="danger">We're experiencing a service outage. We apologize for the inconvenience.</Banner>`,
      },
    ],
    useCases: ["System announcements", "Trial expiry notices", "Maintenance alerts"],
    tips: [
      {
        title: "Dismiss",
        body: "Set onDismiss to run a callback when the user closes the banner.",
      },
    ],
    dependencies: [],
  },
  {
    id: "callout",
    name: "Callout",
    description:
      "A highlighted inline callout box with optional icon for info, success, warning, or danger messages.",
    category: "Feedback",
    badges: [],
    props: [
      {
        name: "variant",
        type: '"info" | "success" | "warning" | "danger"',
        default: '"info"',
        description: "Visual variant.",
      },
      {
        name: "icon",
        type: "ComponentType<{ size?: number }>",
        default: "-",
        description: "Icon component displayed on the left.",
      },
      { name: "children", type: "ReactNode", default: "-", description: "Callout content." },
    ],
    usage: `<Callout variant="info" icon={Info}>
  This is an informational message.
</Callout>`,
    examples: [
      {
        title: "Info tip",
        description: "An informational callout with icon.",
        code: `<Callout variant="info" icon={Info}>
  <p className="font-medium">Heads up!</p>
  <p className="text-muted-foreground">We just released a new version. Check the changelog.</p>
</Callout>`,
      },
      {
        title: "Success message",
        description: "A success callout without icon.",
        code: `<Callout variant="success">
  Your changes have been saved successfully.
</Callout>`,
      },
      {
        title: "Warning caution",
        description: "A warning callout for destructive actions.",
        code: `<Callout variant="warning" icon={AlertTriangle}>
  This action cannot be undone. Are you sure you want to proceed?
</Callout>`,
      },
    ],
    useCases: ["Form hints", "API documentation", "Alert messages"],
    tips: [
      {
        title: "Dark mode",
        body: "Callout automatically adjusts colors for dark mode using Tailwind classes.",
      },
    ],
    dependencies: [],
  },
  {
    id: "confirm-dialog",
    name: "ConfirmDialog",
    description:
      "A pre-built confirmation dialog wrapping AlertDialog for destructive or important actions.",
    category: "Feedback",
    badges: [],
    props: [
      { name: "title", type: "string", default: "-", description: "Dialog title." },
      { name: "description", type: "string", default: "-", description: "Dialog description." },
      {
        name: "confirmLabel",
        type: "string",
        default: '"Confirm"',
        description: "Confirm button label.",
      },
      {
        name: "cancelLabel",
        type: "string",
        default: '"Cancel"',
        description: "Cancel button label.",
      },
      {
        name: "variant",
        type: '"default" | "destructive" | "outline" | "secondary" | "ghost" | "link"',
        default: '"destructive"',
        description: "Confirm button variant.",
      },
      {
        name: "onConfirm",
        type: "() => void",
        default: "-",
        description: "Callback when confirmed.",
      },
      { name: "children", type: "ReactNode", default: "-", description: "Trigger element." },
    ],
    usage: `<ConfirmDialog
  title="Delete item?"
  description="This action cannot be undone."
  onConfirm={handleDelete}
>
  <Button variant="destructive">Delete</Button>
</ConfirmDialog>`,
    examples: [
      {
        title: "Delete account",
        description: "Confirm before deleting a user account.",
        code: `<ConfirmDialog
  title="Delete account"
  description="All your data will be permanently removed."
  confirmLabel="Delete"
  variant="destructive"
  onConfirm={deleteAccount}
>
  <Button variant="destructive">Delete Account</Button>
</ConfirmDialog>`,
      },
      {
        title: "Logout confirmation",
        description: "Confirm before signing out.",
        code: `<ConfirmDialog
  title="Sign out?"
  description="You will need to sign in again to access your account."
  confirmLabel="Sign Out"
  variant="default"
  onConfirm={handleLogout}
>
  <Button variant="outline">Sign Out</Button>
</ConfirmDialog>`,
      },
      {
        title: "Discard changes",
        description: "Warn before discarding unsaved changes.",
        code: `<ConfirmDialog
  title="Discard changes?"
  description="You have unsaved changes that will be lost."
  confirmLabel="Discard"
  cancelLabel="Keep Editing"
  onConfirm={discardChanges}
>
  <Button variant="ghost">Go Back</Button>
</ConfirmDialog>`,
      },
    ],
    useCases: ["Delete confirmations", "Logout dialogs", "Destructive action warnings"],
    tips: [
      {
        title: "Custom button variant",
        body: "Use the variant prop to change the confirm button style.",
      },
    ],
    dependencies: ["@radix-ui/react-alert-dialog"],
  },
  {
    id: "empty-state",
    name: "EmptyState",
    description:
      "A placeholder view for when a list or section has no data, with optional action button.",
    category: "Feedback",
    badges: [],
    props: [
      {
        name: "icon",
        type: "ComponentType<{ size?: number }>",
        default: "-",
        description: "Icon component displayed above the title.",
      },
      { name: "title", type: "string", default: "-", description: "Empty state heading." },
      {
        name: "description",
        type: "string",
        default: "-",
        description: "Subtext explaining the empty state.",
      },
      {
        name: "action",
        type: "{ label: string; onClick: () => void }",
        default: "-",
        description: "Optional call-to-action button.",
      },
    ],
    usage: `<EmptyState
  title="No results found"
  description="Try adjusting your search or filters."
  action={{ label: "Clear Filters", onClick: clearFilters }}
/>`,
    examples: [
      {
        title: "No data",
        description: "A generic empty state for empty data sets.",
        code: `<EmptyState
  icon={Inbox}
  title="No messages"
  description="You haven't received any messages yet."
/>`,
      },
      {
        title: "Search no results",
        description: "Empty state when search yields no results.",
        code: `<EmptyState
  icon={SearchX}
  title="No results"
  description="No items match your search. Try different keywords."
  action={{ label: "Clear Search", onClick: () => setQuery("") }}
/>`,
      },
      {
        title: "Empty project list",
        description: "Empty state with a call to action for creating content.",
        code: `<EmptyState
  icon={FolderPlus}
  title="No projects yet"
  description="Create your first project to get started."
  action={{ label: "Create Project", onClick: () => router.push("/projects/new") }}
/>`,
      },
    ],
    useCases: ["Empty search results", "Empty inbox", "First-time user onboarding"],
    tips: [
      {
        title: "Default icon",
        body: "If no icon is provided, Inbox from lucide-react is used by default.",
      },
    ],
    dependencies: [],
  },
  {
    id: "spinner",
    name: "Spinner",
    description:
      "A CSS-based spinning loader for indicating loading states in buttons, containers, or inline.",
    category: "Feedback",
    badges: [],
    props: [
      { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Spinner size." },
    ],
    usage: `<Spinner size="md" />`,
    examples: [
      {
        title: "Loading container",
        description: "A spinner centered inside a content area.",
        code: `<div className="flex h-40 items-center justify-center">
  <Spinner size="lg" />
</div>`,
      },
      {
        title: "Inline spinner",
        description: "Small spinner next to text.",
        code: `<div className="flex items-center gap-2">
  <Spinner size="sm" />
  <span className="text-sm text-muted-foreground">Loading...</span>
</div>`,
      },
      {
        title: "Full page loader",
        description: "A full-page loading overlay.",
        code: `<div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80">
  <Spinner size="lg" />
</div>`,
      },
    ],
    useCases: ["Loading states", "Button spinners", "Full-page loaders"],
    tips: [
      {
        title: "Accessibility",
        body: "Spinner includes role='status' and aria-label='Loading' for screen readers.",
      },
    ],
    dependencies: [],
  },
  {
    id: "spinner-button",
    name: "SpinnerButton",
    description: "A button that shows a spinner while in a loading state, disabling interaction.",
    category: "Feedback",
    badges: [],
    props: [
      {
        name: "loading",
        type: "boolean",
        default: "false",
        description: "Show a spinner and disable the button.",
      },
      {
        name: "loadingText",
        type: "string",
        default: "-",
        description: "Text shown while loading (replaces children).",
      },
    ],
    usage: `<SpinnerButton loading={isLoading} loadingText="Saving...">
  Save Changes
</SpinnerButton>`,
    examples: [
      {
        title: "Form submit",
        description: "A submit button with loading state.",
        code: `<SpinnerButton loading={submitting} loadingText="Submitting..." type="submit">
  Submit
</SpinnerButton>`,
      },
      {
        title: "Async action",
        description: "Loading button for an async operation.",
        code: `<SpinnerButton loading={deleting} onClick={handleDelete} variant="destructive">
  Delete Item
</SpinnerButton>`,
      },
      {
        title: "Download button",
        description: "Loading state during file download.",
        code: `<SpinnerButton loading={downloading} onClick={handleDownload}>
  Download Report
</SpinnerButton>`,
      },
    ],
    useCases: ["Form submission", "Async operation triggers", "Import/export actions"],
    tips: [
      {
        title: "Disabled while loading",
        body: "Button is automatically disabled when loading is true.",
      },
    ],
    dependencies: [],
  },
  {
    id: "combobox",
    name: "Combobox",
    description:
      "A searchable dropdown combining a popover with a command palette for selecting from a list of options.",
    category: "Forms",
    badges: [],
    props: [
      {
        name: "options",
        type: "ComboboxOption[]",
        default: "-",
        description: "Array of { label, value } options.",
      },
      { name: "value", type: "string", default: "-", description: "Controlled selected value." },
      {
        name: "onChange",
        type: "(value: string) => void",
        default: "-",
        description: "Callback when selection changes.",
      },
      {
        name: "placeholder",
        type: "string",
        default: '"Select..."',
        description: "Trigger button placeholder.",
      },
      {
        name: "searchPlaceholder",
        type: "string",
        default: '"Search..."',
        description: "Search input placeholder.",
      },
      {
        name: "emptyText",
        type: "string",
        default: '"No results found."',
        description: "Text shown when no options match.",
      },
    ],
    usage: `<Combobox
  options={[{ label: "React", value: "react" }, { label: "Vue", value: "vue" }]}
  value={selected}
  onChange={setSelected}
/>`,
    examples: [
      {
        title: "Framework selector",
        description: "Select a framework from a searchable list.",
        code: `const frameworks = [{ label: "React", value: "react" }, { label: "Vue", value: "vue" }, { label: "Angular", value: "angular" }]
return <Combobox options={frameworks} value={framework} onChange={setFramework} placeholder="Pick a framework" />`,
      },
      {
        title: "Country picker",
        description: "A combobox for selecting a country.",
        code: `<Combobox options={countries} value={country} onChange={setCountry} searchPlaceholder="Search countries..." />`,
      },
      {
        title: "With form field",
        description: "Using combobox inside a form field.",
        code: `<FormField name="role" render={({ field }) => (
  <FormItem>
    <FormLabel>Role</FormLabel>
    <Combobox options={roles} value={field.value} onChange={field.onChange} />
  </FormItem>
)} />`,
      },
    ],
    useCases: ["Searchable select menus", "Form field pickers", "Tag selectors"],
    tips: [
      { title: "Filtering", body: "Combobox uses cmdk under the hood for client-side filtering." },
    ],
    dependencies: [],
  },
  {
    id: "date-picker",
    name: "DatePicker",
    description: "A date picker combining a popover with a calendar for single date selection.",
    category: "Forms",
    badges: [],
    props: [
      { name: "value", type: "Date", default: "-", description: "Controlled selected date." },
      {
        name: "onChange",
        type: "(date: Date | undefined) => void",
        default: "-",
        description: "Callback when date changes.",
      },
      {
        name: "placeholder",
        type: "string",
        default: '"Pick a date"',
        description: "Trigger button placeholder.",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Disable the date picker.",
      },
    ],
    usage: `<DatePicker value={date} onChange={setDate} />`,
    examples: [
      {
        title: "Birth date",
        description: "A date picker for selecting a birth date.",
        code: `const [birthDate, setBirthDate] = useState()
return <DatePicker value={birthDate} onChange={setBirthDate} placeholder="Select birth date" />`,
      },
      {
        title: "Disabled state",
        description: "A disabled date picker showing a past date.",
        code: `<DatePicker value={new Date("2024-01-15")} disabled />`,
      },
      {
        title: "Form integration",
        description: "Date picker inside a form field.",
        code: `<FormField name="startDate" render={({ field }) => (
  <FormItem>
    <FormLabel>Start Date</FormLabel>
    <DatePicker value={field.value} onChange={field.onChange} />
  </FormItem>
)} />`,
      },
    ],
    useCases: ["Form date inputs", "Birth date selection", "Booking date pickers"],
    tips: [
      {
        title: "Format",
        body: "Dates are formatted using date-fns format() with the PPP pattern.",
      },
    ],
    dependencies: ["date-fns"],
  },
  {
    id: "date-range-picker",
    name: "DateRangePicker",
    description: "A range date picker combining a popover with a calendar in range mode.",
    category: "Forms",
    badges: [],
    props: [
      {
        name: "value",
        type: "DateRange",
        default: "-",
        description: "Controlled range { from, to }.",
      },
      {
        name: "onChange",
        type: "(range: DateRange | undefined) => void",
        default: "-",
        description: "Callback when range changes.",
      },
      {
        name: "placeholder",
        type: "string",
        default: '"Pick a date range"',
        description: "Trigger button placeholder.",
      },
    ],
    usage: `<DateRangePicker value={range} onChange={setRange} />`,
    examples: [
      {
        title: "Analytics date filter",
        description: "Select a date range for dashboard analytics.",
        code: `const [range, setRange] = useState()
return <DateRangePicker value={range} onChange={setRange} />`,
      },
      {
        title: "Booking dates",
        description: "Check-in and check-out date selection.",
        code: `<DateRangePicker value={bookingRange} onChange={setBookingRange} placeholder="Select stay dates" />`,
      },
      {
        title: "With custom placeholder",
        description: "Custom placeholder text.",
        code: `<DateRangePicker value={reportRange} onChange={setReportRange} placeholder="Filter by period" />`,
      },
    ],
    useCases: ["Analytics date filtering", "Booking date ranges", "Report period selection"],
    tips: [
      {
        title: "Range type",
        body: "DateRange is { from?: Date; to?: Date } imported from the component.",
      },
    ],
    dependencies: ["date-fns"],
  },
  {
    id: "dropzone",
    name: "Dropzone",
    description:
      "A clickable drag-and-drop area for file selection with optional accept restrictions.",
    category: "Forms",
    badges: [],
    props: [
      {
        name: "onDrop",
        type: "(files: FileList) => void",
        default: "-",
        description: "Callback when files are dropped or selected.",
      },
      {
        name: "accept",
        type: "string",
        default: "-",
        description: "Accepted MIME types (e.g., 'image/*').",
      },
      { name: "disabled", type: "boolean", default: "false", description: "Disable interactions." },
      {
        name: "children",
        type: "ReactNode",
        default: "-",
        description: "Custom content inside the dropzone.",
      },
    ],
    usage: `<Dropzone onDrop={(files) => handleFiles(files)} accept="image/*" />`,
    examples: [
      {
        title: "Image upload",
        description: "A dropzone accepting only images.",
        code: `<Dropzone onDrop={(files) => setImages(files)} accept="image/*" />`,
      },
      {
        title: "Custom content",
        description: "Dropzone with custom styled children.",
        code: `<Dropzone onDrop={handleDrop} accept=".pdf,.docx">
  <Upload className="mx-auto mb-2 size-8 text-primary" />
  <p className="font-medium">Upload Documents</p>
  <p className="text-xs text-muted-foreground">PDF or DOCX, up to 10MB</p>
</Dropzone>`,
      },
      {
        title: "Disabled dropzone",
        description: "A disabled dropzone during processing.",
        code: `<Dropzone onDrop={handleDrop} disabled={uploading} />`,
      },
    ],
    useCases: ["File upload forms", "Image gallery uploads", "Document import"],
    tips: [
      {
        title: "Drag feedback",
        body: "The border color changes while dragging files over the dropzone.",
      },
    ],
    dependencies: [],
  },
  {
    id: "file-upload",
    name: "FileUpload",
    description:
      "A full file upload component with drag-and-drop, file validation, listing, and removal.",
    category: "Forms",
    badges: [],
    props: [
      {
        name: "value",
        type: "File[]",
        default: "[]",
        description: "Controlled array of selected files.",
      },
      {
        name: "onChange",
        type: "(files: File[]) => void",
        default: "-",
        description: "Callback when files change.",
      },
      { name: "accept", type: "string", default: "-", description: "Accepted MIME types." },
      { name: "multiple", type: "boolean", default: "true", description: "Allow multiple files." },
      { name: "maxSize", type: "number", default: "-", description: "Maximum file size in bytes." },
      { name: "maxFiles", type: "number", default: "-", description: "Maximum number of files." },
      { name: "disabled", type: "boolean", default: "false", description: "Disable interactions." },
    ],
    usage: `<FileUpload value={files} onChange={setFiles} accept="image/*" maxFiles={5} />`,
    examples: [
      {
        title: "Image gallery upload",
        description: "Upload multiple images with size limit.",
        code: `const [images, setImages] = useState([])
return <FileUpload value={images} onChange={setImages} accept="image/*" maxSize={5 * 1024 * 1024} maxFiles={10} />`,
      },
      {
        title: "Document upload",
        description: "Single PDF upload with validation.",
        code: `<FileUpload value={resume} onChange={setResume} accept=".pdf" multiple={false} maxSize={10 * 1024 * 1024} />`,
      },
      {
        title: "Disabled state",
        description: "File upload component disabled during submission.",
        code: `<FileUpload value={files} onChange={setFiles} disabled={submitting} />`,
      },
    ],
    useCases: ["Image uploads", "Document attachments", "Bulk file imports"],
    tips: [
      { title: "Validation", body: "File size and count are validated before onChange is called." },
    ],
    dependencies: [],
  },
  {
    id: "multi-select",
    name: "MultiSelect",
    description: "A multi-value select with search, checkboxes, badges, and removable selections.",
    category: "Forms",
    badges: [],
    props: [
      {
        name: "options",
        type: "MultiSelectOption[]",
        default: "-",
        description: "Array of { label, value } options.",
      },
      {
        name: "value",
        type: "string[]",
        default: "-",
        description: "Controlled array of selected values.",
      },
      {
        name: "onChange",
        type: "(value: string[]) => void",
        default: "-",
        description: "Callback when selection changes.",
      },
      {
        name: "placeholder",
        type: "string",
        default: '"Select items..."',
        description: "Trigger button placeholder.",
      },
    ],
    usage: `<MultiSelect
  options={[{ label: "React", value: "react" }, { label: "Vue", value: "vue" }]}
  value={selected}
  onChange={setSelected}
/>`,
    examples: [
      {
        title: "Tag filter",
        description: "Multi-select for filtering by tags.",
        code: `const tags = [{ label: "Urgent", value: "urgent" }, { label: "Bug", value: "bug" }, { label: "Feature", value: "feature" }]
return <MultiSelect options={tags} value={selectedTags} onChange={setSelectedTags} placeholder="Filter by tags" />`,
      },
      {
        title: "Role assignment",
        description: "Assign multiple roles to a user.",
        code: `<MultiSelect options={roles} value={userRoles} onChange={setUserRoles} placeholder="Select roles" />`,
      },
      {
        title: "Category selection",
        description: "Select multiple blog categories.",
        code: `<MultiSelect options={categories} value={selectedCategories} onChange={setSelectedCategories} />`,
      },
    ],
    useCases: ["Tag filters", "Role assignment", "Category selectors"],
    tips: [
      {
        title: "Removable badges",
        body: "Each selected item shows as a badge with an X button to remove it.",
      },
    ],
    dependencies: [],
  },
  {
    id: "number-input",
    name: "NumberInput",
    description:
      "A numeric input with increment and decrement buttons, supporting min, max, and step.",
    category: "Forms",
    badges: [],
    props: [
      { name: "min", type: "number", default: "-", description: "Minimum allowed value." },
      { name: "max", type: "number", default: "-", description: "Maximum allowed value." },
      {
        name: "step",
        type: "number",
        default: "1",
        description: "Step increment/decrement value.",
      },
      { name: "value", type: "number", default: "-", description: "Controlled numeric value." },
      {
        name: "onChange",
        type: "(value: number) => void",
        default: "-",
        description: "Callback with numeric value.",
      },
    ],
    usage: `<NumberInput value={quantity} onChange={setQuantity} min={1} max={99} step={1} />`,
    examples: [
      {
        title: "Quantity selector",
        description: "A quantity picker for an e-commerce cart.",
        code: `<div className="flex items-center gap-2">
  <Label>Qty</Label>
  <NumberInput value={qty} onChange={setQty} min={1} max={10} className="w-24" />
</div>`,
      },
      {
        title: "Age input",
        description: "Age field with a sensible range.",
        code: `<NumberInput value={age} onChange={setAge} min={0} max={150} />`,
      },
      {
        title: "Price adjustment",
        description: "A step input for adjusting a discount percentage.",
        code: `<div className="flex items-center gap-2">
  <Label>Discount %</Label>
  <NumberInput value={discount} onChange={setDiscount} min={0} max={100} step={5} className="w-20" />
</div>`,
      },
    ],
    useCases: ["Quantity selectors", "Age inputs", "Percentage adjustments"],
    tips: [
      {
        title: "Stepper buttons",
        body: "Use the up/down buttons or keyboard arrows to adjust the value.",
      },
    ],
    dependencies: [],
  },
  {
    id: "rating",
    name: "Rating",
    description: "A star rating component supporting interactive selection and read-only display.",
    category: "Forms",
    badges: [],
    props: [
      { name: "value", type: "number", default: "0", description: "Current rating value." },
      {
        name: "onChange",
        type: "(value: number) => void",
        default: "-",
        description: "Callback when rating changes.",
      },
      { name: "max", type: "number", default: "5", description: "Maximum number of stars." },
      { name: "size", type: "number", default: "20", description: "Star icon size in pixels." },
      { name: "readOnly", type: "boolean", default: "false", description: "Disable interaction." },
    ],
    usage: `<Rating value={4} onChange={setRating} />`,
    examples: [
      {
        title: "Interactive rating",
        description: "A product rating widget with hover effect.",
        code: `const [rating, setRating] = useState(0)
return <Rating value={rating} onChange={setRating} max={5} size={24} />`,
      },
      {
        title: "Read-only display",
        description: "Display an average rating without interaction.",
        code: `<Rating value={4.2} readOnly size={16} />`,
      },
      {
        title: "Custom max stars",
        description: "A rating out of 10.",
        code: `<Rating value={8} onChange={setScore} max={10} size={16} />`,
      },
    ],
    useCases: ["Product reviews", "Feedback forms", "Rating displays"],
    tips: [
      {
        title: "Hover preview",
        body: "Stars highlight on hover when interactive, showing the rating candidate.",
      },
    ],
    dependencies: [],
  },
  {
    id: "search-input",
    name: "SearchInput",
    description: "A search input with a leading search icon and optional clear button.",
    category: "Forms",
    badges: [],
    props: [
      { name: "value", type: "string", default: "-", description: "Controlled input value." },
      {
        name: "onChange",
        type: "(e) => void",
        default: "-",
        description: "Standard input change handler.",
      },
      {
        name: "placeholder",
        type: "string",
        default: '"Search..."',
        description: "Input placeholder.",
      },
      {
        name: "onClear",
        type: "() => void",
        default: "-",
        description: "Callback when the clear button is clicked.",
      },
    ],
    usage: `<SearchInput value={query} onChange={(e) => setQuery(e.target.value)} onClear={() => setQuery("")} />`,
    examples: [
      {
        title: "Global search",
        description: "A search bar for filtering a list.",
        code: `const [search, setSearch] = useState("")
return <SearchInput value={search} onChange={(e) => setSearch(e.target.value)} onClear={() => setSearch("")} placeholder="Search users..." />`,
      },
      {
        title: "Without clear",
        description: "Search input without the clear button.",
        code: `<SearchInput placeholder="Search documentation..." className="w-64" />`,
      },
      {
        title: "With icon only",
        description: "A compact search input for toolbars.",
        code: `<SearchInput value={query} onChange={handleSearch} placeholder="Find..." className="h-8 w-48 text-xs" />`,
      },
    ],
    useCases: ["List filtering", "Table search", "Global search bars"],
    tips: [
      {
        title: "Clear button",
        body: "The clear button only appears when both onClear is provided and value is non-empty.",
      },
    ],
    dependencies: [],
  },
  {
    id: "star-rating",
    name: "StarRating",
    description:
      "An SVG-based star rating component with half-star support and customizable sizes.",
    category: "Forms",
    badges: [],
    props: [
      {
        name: "value",
        type: "number",
        default: "-",
        description: "Rating value (supports half-stars).",
      },
      { name: "max", type: "number", default: "5", description: "Maximum number of stars." },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        default: '"md"',
        description: "Star size preset.",
      },
      {
        name: "interactive",
        type: "boolean",
        default: "false",
        description: "Allow user interaction.",
      },
      {
        name: "onChange",
        type: "(value: number) => void",
        default: "-",
        description: "Callback when rating changes.",
      },
    ],
    usage: `<StarRating value={3.5} interactive onChange={setRating} />`,
    examples: [
      {
        title: "Half-star display",
        description: "Displaying a 3.5 star rating.",
        code: `<StarRating value={3.5} size="lg" />`,
      },
      {
        title: "Review form",
        description: "Interactive star rating for a review.",
        code: `const [stars, setStars] = useState(0)
return <StarRating value={stars} interactive onChange={setStars} size="md" />`,
      },
      {
        title: "Small rating list",
        description: "Compact star ratings in a list.",
        code: `<div className="space-y-2">
  {reviews.map((r) => (
    <div key={r.id} className="flex items-center gap-2">
      <span className="text-sm">{r.author}</span>
      <StarRating value={r.rating} size="sm" />
    </div>
  ))}
</div>`,
      },
    ],
    useCases: ["Product reviews", "Average rating displays", "Feedback forms"],
    tips: [
      {
        title: "Half-stars",
        body: "Values with decimal fractions >= 0.25 display as half-filled stars.",
      },
    ],
    dependencies: [],
  },
  {
    id: "drawer",
    name: "Drawer",
    description:
      "A mobile-friendly bottom drawer panel built on vaul, with overlay, header, footer, and drag-to-dismiss.",
    category: "Overlay",
    badges: [],
    props: [
      { name: "open", type: "boolean", default: "-", description: "Controlled open state." },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        default: "-",
        description: "Callback when open state changes.",
      },
      {
        name: "shouldScaleBackground",
        type: "boolean",
        default: "true",
        description: "Scale the background when open.",
      },
    ],
    usage: `<Drawer>
  <DrawerTrigger>Open</DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Title</DrawerTitle>
    </DrawerHeader>
    <div className="p-4">Content</div>
  </DrawerContent>
</Drawer>`,
    examples: [
      {
        title: "Mobile navigation",
        description: "A bottom drawer for mobile nav links.",
        code: `<Drawer>
  <DrawerTrigger asChild><Button variant="ghost"><Menu /></Button></DrawerTrigger>
  <DrawerContent>
    <DrawerHeader><DrawerTitle>Navigation</DrawerTitle></DrawerHeader>
    <nav className="space-y-2 p-4">
      <a href="/" className="block py-2">Home</a>
      <a href="/about" className="block py-2">About</a>
      <a href="/contact" className="block py-2">Contact</a>
    </nav>
  </DrawerContent>
</Drawer>`,
      },
      {
        title: "Settings drawer",
        description: "Quick settings panel in a drawer.",
        code: `<Drawer open={open} onOpenChange={setOpen}>
  <DrawerContent>
    <DrawerHeader><DrawerTitle>Settings</DrawerTitle></DrawerHeader>
    <div className="space-y-4 p-4">
      <div className="flex items-center justify-between">
        <span>Dark Mode</span><Switch />
      </div>
      <div className="flex items-center justify-between">
        <span>Notifications</span><Switch />
      </div>
    </div>
  </DrawerContent>
</Drawer>`,
      },
      {
        title: "Confirmation drawer",
        description: "A confirm action with drawer footer.",
        code: `<Drawer>
  <DrawerTrigger asChild><Button variant="destructive">Delete</Button></DrawerTrigger>
  <DrawerContent>
    <DrawerHeader><DrawerTitle>Delete item?</DrawerTitle><DrawerDescription>This cannot be undone.</DrawerDescription></DrawerHeader>
    <DrawerFooter>
      <Button variant="destructive" onClick={handleDelete}>Delete</Button>
      <DrawerClose><Button variant="outline">Cancel</Button></DrawerClose>
    </DrawerFooter>
  </DrawerContent>
</Drawer>`,
      },
    ],
    useCases: ["Mobile menus", "Quick settings", "Bottom sheet confirmations"],
    tips: [
      { title: "Drag to dismiss", body: "Users can drag the drawer handle down to close it." },
      {
        title: "Background scaling",
        body: "Set shouldScaleBackground to false to disable the background scale effect.",
      },
    ],
    dependencies: ["vaul"],
  },
  {
    id: "sheet",
    name: "Sheet",
    description:
      "A sliding panel overlay from any side (top, bottom, left, right) for secondary content.",
    category: "Overlay",
    badges: ["Radix"],
    props: [
      { name: "open", type: "boolean", default: "-", description: "Controlled open state." },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        default: "-",
        description: "Callback when open state changes.",
      },
      {
        name: "side",
        type: '"top" | "bottom" | "left" | "right"',
        default: '"right"',
        description: "Slide-in direction.",
      },
    ],
    usage: `<Sheet>
  <SheetTrigger>Open</SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>Title</SheetTitle>
    </SheetHeader>
    Content
  </SheetContent>
</Sheet>`,
    examples: [
      {
        title: "Cart sidebar",
        description: "A shopping cart sliding in from the right.",
        code: `<Sheet>
  <SheetTrigger asChild><Button>Shopping Cart</Button></SheetTrigger>
  <SheetContent side="right">
    <SheetHeader><SheetTitle>Your Cart</SheetTitle></SheetHeader>
    <div className="space-y-4 py-4">
      {cartItems.map((item) => <p key={item.id} className="text-sm">{item.name}</p>)}
    </div>
    <SheetFooter><Button className="w-full">Checkout</Button></SheetFooter>
  </SheetContent>
</Sheet>`,
      },
      {
        title: "Left navigation",
        description: "A sidebar navigation panel from the left.",
        code: `<Sheet>
  <SheetTrigger asChild><Button variant="ghost"><Menu /></Button></SheetTrigger>
  <SheetContent side="left" className="w-64">
    <SheetHeader><SheetTitle>Menu</SheetTitle></SheetHeader>
    <nav className="space-y-2 py-4">{[{ label: "Home", href: "/" }, { label: "About", href: "/about" }].map((link) => (
      <a key={link.href} href={link.href} className="block rounded-md px-3 py-2 text-sm hover:bg-accent">{link.label}</a>
    ))}</nav>
  </SheetContent>
</Sheet>`,
      },
      {
        title: "Top notification panel",
        description: "A notification panel sliding from the top.",
        code: `<Sheet>
  <SheetTrigger asChild><Button variant="ghost"><Bell /></Button></SheetTrigger>
  <SheetContent side="top" className="h-48">
    <SheetHeader><SheetTitle>Notifications</SheetTitle></SheetHeader>
    <p className="text-sm text-muted-foreground">No new notifications.</p>
  </SheetContent>
</Sheet>`,
      },
    ],
    useCases: ["Shopping carts", "Navigation sidebars", "Notification panels"],
    tips: [
      {
        title: "Side variants",
        body: "Use the side prop to slide in from top, bottom, left, or right.",
      },
    ],
    dependencies: ["@radix-ui/react-dialog", "class-variance-authority"],
  },
  {
    id: "activity-feed",
    name: "ActivityFeed",
    description:
      "A vertical timeline of user activities with avatars, action descriptions, and timestamps.",
    category: "Data Display",
    badges: [],
    props: [
      {
        name: "items",
        type: "ActivityItem[]",
        default: "-",
        description: "Array of activity entries with user, action, target, and timestamp.",
      },
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<ActivityFeed items={activities} />`,
    examples: [
      {
        title: "Recent activity log",
        description: "A list of recent user activities on a dashboard.",
        code: `const activities = [
  { user: { name: "Alice", initials: "A" }, action: "created", target: "Project Alpha", timestamp: "2 min ago" },
  { user: { name: "Bob", initials: "B" }, action: "commented on", target: "Task #42", timestamp: "15 min ago" },
]
return <ActivityFeed items={activities} />`,
      },
      {
        title: "Team updates",
        description: "Activity feed showing team collaboration events.",
        code: `<ActivityFeed items={teamActivities} className="max-w-md" />`,
      },
      {
        title: "Empty state",
        description: "An activity feed with no items shows nothing, handle with EmptyState.",
        code: `<div>
  {activities.length === 0 ? (
    <EmptyState title="No activity" description="Recent activity will appear here." />
  ) : (
    <ActivityFeed items={activities} />
  )}
</div>`,
      },
    ],
    useCases: ["Dashboard activity logs", "Team collaboration feeds", "Audit trail displays"],
    tips: [
      { title: "Timestamps", body: "Pass relative timestamps (e.g., '2 min ago') for best UX." },
    ],
    dependencies: [],
  },
  {
    id: "alert-dialog",
    name: "AlertDialog",
    description: "A modal dialog for interrupting the user with a critical confirmation or action.",
    category: "Overlay",
    badges: ["Radix"],
    props: [
      { name: "open", type: "boolean", default: "-", description: "Controlled open state." },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        default: "-",
        description: "Callback when open state changes.",
      },
    ],
    usage: `<AlertDialog>
  <AlertDialogTrigger>Open</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Continue</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
    examples: [
      {
        title: "Delete confirmation",
        description: "Confirm before permanently deleting an item.",
        code: `<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="destructive">Delete</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Delete item?</AlertDialogTitle>
      <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">Delete</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
      },
      {
        title: "Logout dialog",
        description: "Confirm logout with a dialog.",
        code: `<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="outline">Sign Out</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Sign out?</AlertDialogTitle>
      <AlertDialogDescription>You will need to sign in again.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Stay</AlertDialogCancel>
      <AlertDialogAction onClick={handleLogout}>Sign Out</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
      },
      {
        title: "Controlled dialog",
        description: "AlertDialog controlled via state.",
        code: `const [open, setOpen] = useState(false)
return (
  <div>
    <Button onClick={() => setOpen(true)}>Discard Changes</Button>
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Discard?</AlertDialogTitle>
          <AlertDialogDescription>Unsaved changes will be lost.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep Editing</AlertDialogCancel>
          <AlertDialogAction onClick={discard}>Discard</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  </div>
)`,
      },
    ],
    useCases: ["Delete confirmations", "Logout prompts", "Destructive action warnings"],
    tips: [
      {
        title: "Focus trap",
        body: "Focus is automatically trapped inside the dialog for accessibility.",
      },
    ],
    dependencies: ["@radix-ui/react-alert-dialog"],
  },
  {
    id: "anchor-nav",
    name: "AnchorNav",
    description:
      "A sticky navigation sidebar that highlights the current section based on scroll position using IntersectionObserver.",
    category: "Navigation",
    badges: [],
    props: [
      {
        name: "items",
        type: "AnchorNavItem[]",
        default: "-",
        description: "Array of { id, label } objects matching section IDs.",
      },
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<AnchorNav items={[{ id: "intro", label: "Introduction" }, { id: "usage", label: "Usage" }]} />`,
    examples: [
      {
        title: "Documentation sidebar",
        description: "Anchor navigation for a documentation page.",
        code: `<AnchorNav items={[
  { id: "getting-started", label: "Getting Started" },
  { id: "installation", label: "Installation" },
  { id: "api", label: "API Reference" },
]} />`,
      },
      {
        title: "Long-form article",
        description: "Section navigation for a blog article.",
        code: `<div className="flex gap-8">
  <article className="flex-1">
    <section id="intro">...</section>
    <section id="body">...</section>
    <section id="conclusion">...</section>
  </article>
  <aside className="w-48">
    <AnchorNav items={sections} />
  </aside>
</div>`,
      },
      {
        title: "Custom styling",
        description: "AnchorNav accepts className for custom theming.",
        code: `<AnchorNav items={navItems} className="border-l border-border pl-3" />`,
      },
    ],
    useCases: ["Documentation sidebars", "Blog article navigation", "Landing page sections"],
    tips: [
      {
        title: "Scroll margin",
        body: "Add scroll-margin-top to section elements to account for fixed headers.",
      },
    ],
    dependencies: [],
  },
  {
    id: "app-shell",
    name: "AppShell",
    description:
      "A responsive application layout shell with optional navbar, sidebar, and main content area.",
    category: "Layout",
    badges: [],
    props: [
      {
        name: "navbar",
        type: "ReactNode",
        default: "-",
        description: "Top navigation bar content.",
      },
      {
        name: "sidebar",
        type: "ReactNode",
        default: "-",
        description: "Sidebar navigation content.",
      },
      { name: "children", type: "ReactNode", default: "-", description: "Main content area." },
      {
        name: "className",
        type: "string",
        default: "-",
        description: "Additional CSS classes for the main area.",
      },
    ],
    usage: `<AppShell navbar={<Navbar />} sidebar={<Sidebar />}>
  <div>Main content</div>
</AppShell>`,
    examples: [
      {
        title: "Dashboard layout",
        description: "A full dashboard with navbar, sidebar, and content.",
        code: `<AppShell
  navbar={<Navbar logo={<h1>MyApp</h1>} actions={<Avatar />} />}
  sidebar={<SidebarMenu items={menuItems} />}
>
  <div className="space-y-4">
    <h2 className="text-2xl font-bold">Dashboard</h2>
    <div className="grid grid-cols-3 gap-4">{stats.map(renderStat)}</div>
  </div>
</AppShell>`,
      },
      {
        title: "Without sidebar",
        description: "A simple layout with only a navbar.",
        code: `<AppShell navbar={<Navbar logo={<h1>Docs</h1>} />}>
  <article className="prose">{content}</article>
</AppShell>`,
      },
      {
        title: "Admin panel",
        description: "Admin layout with sidebar and content padding.",
        code: `<AppShell
  navbar={<Navbar logo={<h1>Admin</h1>} />}
  sidebar={<Sidebar><nav>{adminLinks}</nav></Sidebar>}
  className="p-8"
>
  {children}
</AppShell>`,
      },
    ],
    useCases: ["Dashboard layouts", "Admin panels", "Application shells"],
    tips: [
      {
        title: "Responsive sidebar",
        body: "Sidebar is hidden on mobile via md:block utility class.",
      },
    ],
    dependencies: [],
  },
  {
    id: "aspect-ratio",
    name: "AspectRatio",
    description: "A container that maintains a consistent aspect ratio for its child content.",
    category: "Data Display",
    badges: ["Radix"],
    props: [
      {
        name: "ratio",
        type: "number",
        default: "1",
        description: "Aspect ratio as width/height (e.g., 16/9).",
      },
    ],
    usage: `<AspectRatio ratio={16 / 9}>
  <img src="/photo.jpg" alt="Photo" className="object-cover" />
</AspectRatio>`,
    examples: [
      {
        title: "Video embed",
        description: "A 16:9 container for an embedded video.",
        code: `<AspectRatio ratio={16 / 9}>
  <iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ" className="h-full w-full rounded-lg" />
</AspectRatio>`,
      },
      {
        title: "Square thumbnail",
        description: "A 1:1 square image thumbnail.",
        code: `<AspectRatio ratio={1} className="w-32">
  <img src="/thumbnail.jpg" alt="Thumbnail" className="h-full w-full rounded-md object-cover" />
</AspectRatio>`,
      },
      {
        title: "Cinematic banner",
        description: "A 21:9 widescreen banner.",
        code: `<AspectRatio ratio={21 / 9} className="w-full">
  <img src="/banner.jpg" alt="Banner" className="h-full w-full rounded-xl object-cover" />
</AspectRatio>`,
      },
    ],
    useCases: ["Image containers", "Video embeds", "Responsive media"],
    tips: [
      {
        title: "CSS aspect-ratio",
        body: "Uses Radix wrapper; also natively supported via CSS aspect-ratio utility.",
      },
    ],
    dependencies: ["@radix-ui/react-aspect-ratio"],
  },
  {
    id: "auto-complete",
    name: "AutoComplete",
    description: "A searchable autocomplete input with a popover suggestion list built on Command.",
    category: "Forms",
    badges: [],
    props: [
      {
        name: "options",
        type: "AutoCompleteOption[]",
        default: "-",
        description: "Array of { label, value } options.",
      },
      { name: "value", type: "string", default: "-", description: "Controlled selected value." },
      {
        name: "onChange",
        type: "(value: string) => void",
        default: "-",
        description: "Callback when an option is selected.",
      },
      {
        name: "onInputChange",
        type: "(input: string) => void",
        default: "-",
        description: "Callback when the input text changes.",
      },
      {
        name: "placeholder",
        type: "string",
        default: '"Type to search..."',
        description: "Input placeholder.",
      },
      {
        name: "emptyText",
        type: "string",
        default: '"No results."',
        description: "Text shown when no options match.",
      },
      { name: "disabled", type: "boolean", default: "false", description: "Disable the input." },
    ],
    usage: `<AutoComplete options={options} value={value} onChange={setValue} />`,
    examples: [
      {
        title: "User search",
        description: "Search and select a user from a list.",
        code: `const users = [
  { label: "Alice Johnson", value: "alice" },
  { label: "Bob Smith", value: "bob" },
]
const [user, setUser] = useState("")
return <AutoComplete options={users} value={user} onChange={setUser} placeholder="Search users..." />`,
      },
      {
        title: "API-driven options",
        description: "Async search with onInputChange.",
        code: `const [options, setOptions] = useState([])
return <AutoComplete
  options={options}
  onChange={setValue}
  onInputChange={(q) => fetchResults(q).then(setOptions)}
  placeholder="Search..."
/>`,
      },
      {
        title: "Disabled state",
        description: "Disabled autocomplete.",
        code: `<AutoComplete options={options} value={value} onChange={setValue} disabled />`,
      },
    ],
    useCases: ["User selectors", "Search inputs", "Async autocomplete"],
    tips: [
      {
        title: "Filtering",
        body: "Pass filtered options; use onInputChange for server-side or client-side filtering.",
      },
    ],
    dependencies: [],
  },
  {
    id: "avatar-group",
    name: "AvatarGroup",
    description: "A stacked display of multiple avatars with an overflow count indicator.",
    category: "Data Display",
    badges: [],
    props: [
      {
        name: "items",
        type: "AvatarGroupItem[]",
        default: "-",
        description: "Array of { src?, alt?, fallback } items.",
      },
      {
        name: "max",
        type: "number",
        default: "4",
        description: "Maximum avatars shown before overflow.",
      },
      { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Avatar size." },
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<AvatarGroup items={[{ src: "/avatar1.png", fallback: "A" }, { fallback: "B" }]} max={3} />`,
    examples: [
      {
        title: "Team members",
        description: "A stacked avatar group showing team members.",
        code: `<AvatarGroup
  items={[
    { src: "/avatars/alice.png", fallback: "AL" },
    { src: "/avatars/bob.png", fallback: "BO" },
    { fallback: "CH" },
    { fallback: "DA" },
    { fallback: "EV" },
  ]}
  max={4}
  size="md"
/>`,
      },
      {
        title: "Small avatars",
        description: "Compact avatar group for inline display.",
        code: `<AvatarGroup items={contributors} max={3} size="sm" />`,
      },
      {
        title: "Large avatars",
        description: "Large avatars for a testimonial section.",
        code: `<AvatarGroup items={testimonials.map(t => ({ src: t.avatar, fallback: t.name[0] }))} max={3} size="lg" />`,
      },
    ],
    useCases: ["Team member displays", "Contributor lists", "Testimonial author groups"],
    tips: [
      {
        title: "Overflow count",
        body: "When items exceed max, a +N badge shows the remaining count.",
      },
    ],
    dependencies: [],
  },
  {
    id: "blockquote",
    name: "Blockquote",
    description: "A styled blockquote element for quoting content with a left accent border.",
    category: "Typography",
    badges: [],
    props: [
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<Blockquote>This is a quoted text.</Blockquote>`,
    examples: [
      {
        title: "Testimonial quote",
        description: "A customer testimonial styled as a blockquote.",
        code: `<Blockquote>
  "This component library has transformed our development workflow. Highly recommended!"
</Blockquote>`,
      },
      {
        title: "Article pull quote",
        description: "A pull quote within an article.",
        code: `<Blockquote className="my-8 text-lg">
  The best way to predict the future is to create it.
</Blockquote>`,
      },
      {
        title: "With attribution",
        description: "A blockquote with citation.",
        code: `<figure>
  <Blockquote>Less is more.</Blockquote>
  <figcaption className="mt-2 text-sm text-muted-foreground">— Ludwig Mies van der Rohe</figcaption>
</figure>`,
      },
    ],
    useCases: ["Testimonials", "Article quotes", "Pull quotes in blog posts"],
    tips: [
      { title: "Semantic", body: "Renders as a <blockquote> element for proper semantic meaning." },
    ],
    dependencies: [],
  },
  {
    id: "bottom-sheet",
    name: "BottomSheet",
    description:
      "A mobile-friendly bottom sheet component built on vaul Drawer with optional header, footer, and trigger.",
    category: "Overlay",
    badges: [],
    props: [
      { name: "title", type: "string", default: "-", description: "Sheet title." },
      { name: "description", type: "string", default: "-", description: "Sheet description." },
      { name: "open", type: "boolean", default: "-", description: "Controlled open state." },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        default: "-",
        description: "Callback when open state changes.",
      },
      { name: "children", type: "ReactNode", default: "-", description: "Sheet content." },
      { name: "footer", type: "ReactNode", default: "-", description: "Optional footer content." },
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<BottomSheet title="Actions" description="Choose an action">
  <div className="space-y-2">{actionItems}</div>
</BottomSheet>`,
    examples: [
      {
        title: "Share sheet",
        description: "A bottom sheet with share options.",
        code: `<BottomSheet title="Share" description="Share this document">
  <div className="grid grid-cols-4 gap-4">
    {shareOptions.map((opt) => (
      <button key={opt.label} onClick={opt.action} className="flex flex-col items-center gap-1">
        <opt.icon className="size-6" />
        <span className="text-xs">{opt.label}</span>
      </button>
    ))}
  </div>
</BottomSheet>`,
      },
      {
        title: "Action confirmation",
        description: "A confirm action sheet with footer buttons.",
        code: `<BottomSheet
  title="Delete message?"
  description="This message will be permanently removed."
  footer={<div className="flex gap-2"><Button variant="destructive">Delete</Button><Button variant="outline">Cancel</Button></div>}
>
  <p className="text-sm text-muted-foreground">Are you sure you want to delete this message?</p>
</BottomSheet>`,
      },
      {
        title: "Filter sheet",
        description: "A bottom sheet for filtering options on mobile.",
        code: `const [open, setOpen] = useState(false)
return (
  <div>
    <Button onClick={() => setOpen(true)}>Filters</Button>
    <BottomSheet open={open} onOpenChange={setOpen} title="Filters">
      <div className="space-y-3">{filterControls}</div>
    </BottomSheet>
  </div>
)`,
      },
    ],
    useCases: ["Mobile action sheets", "Share dialogs", "Filter panels on mobile"],
    tips: [
      {
        title: "Draggable",
        body: "BottomSheet inherits drag-to-dismiss behavior from vaul Drawer.",
      },
    ],
    dependencies: [],
  },
  {
    id: "breadcrumb",
    name: "Breadcrumb",
    description:
      "A navigation breadcrumb trail with separators, links, and an ellipsis overflow indicator.",
    category: "Navigation",
    badges: [],
    props: [
      {
        name: "separator",
        type: "ReactNode",
        default: "-",
        description: "Custom separator icon between items.",
      },
    ],
    usage: `<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>Current</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
    examples: [
      {
        title: "Page navigation",
        description: "Breadcrumb showing the current page location.",
        code: `<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbLink href="/products">Products</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>Wireless Headphones</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
      },
      {
        title: "With custom separator",
        description: "Breadcrumb using a custom separator.",
        code: `<Breadcrumb separator={<span className="text-muted-foreground">/</span>}>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>Settings</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
      },
      {
        title: "Long trail with ellipsis",
        description: "Auto-truncated breadcrumb with ellipsis.",
        code: `<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbEllipsis /></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>Current Page</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
      },
    ],
    useCases: ["Page navigation", "Settings page trails", "Product category paths"],
    tips: [
      {
        title: "asChild",
        body: "Use asChild on BreadcrumbLink to render as a framework router link.",
      },
    ],
    dependencies: [],
  },
  {
    id: "center",
    name: "Center",
    description:
      "A simple flexbox container that centers its children both horizontally and vertically.",
    category: "Layout",
    badges: [],
    props: [
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<Center>
  <div>Centered content</div>
</Center>`,
    examples: [
      {
        title: "Centered message",
        description: "A loading or empty state centered in a container.",
        code: `<Center className="h-64">
  <div className="text-center">
    <Spinner size="lg" />
    <p className="mt-2 text-sm text-muted-foreground">Loading...</p>
  </div>
</Center>`,
      },
      {
        title: "Full page center",
        description: "Centering content in the viewport.",
        code: `<Center className="min-h-screen">
  <Card><CardContent className="p-8">Welcome!</CardContent></Card>
</Center>`,
      },
      {
        title: "Icon centered in a circle",
        description: "An icon centered in a circular container.",
        code: `<Center className="size-12 rounded-full bg-primary/10">
  <Heart className="size-5 text-primary" />
</Center>`,
      },
    ],
    useCases: ["Loading states", "Empty states", "Icon containers"],
    tips: [
      {
        title: "Flexbox",
        body: "Center uses flex with items-center and justify-center for centering.",
      },
    ],
    dependencies: [],
  },
  {
    id: "comparison",
    name: "Comparison",
    description:
      "A horizontal bar chart comparison component for side-by-side value visualization.",
    category: "Data Display",
    badges: [],
    props: [
      {
        name: "items",
        type: "ComparisonItem[]",
        default: "-",
        description: "Array of { label, value, color? } items.",
      },
      {
        name: "maxValue",
        type: "number",
        default: "-",
        description: "Maximum value for scaling (auto-calculated if omitted).",
      },
      {
        name: "showValues",
        type: "boolean",
        default: "true",
        description: "Show numeric values at the end of bars.",
      },
    ],
    usage: `<Comparison items={[{ label: "React", value: 85 }, { label: "Vue", value: 65 }]} />`,
    examples: [
      {
        title: "Skill comparison",
        description: "Comparing skill proficiency levels.",
        code: `<Comparison items={[
  { label: "JavaScript", value: 90, color: "#f7df1e" },
  { label: "TypeScript", value: 80, color: "#3178c6" },
  { label: "React", value: 85, color: "#61dafb" },
  { label: "Node.js", value: 70, color: "#339933" },
]} />`,
      },
      {
        title: "Survey results",
        description: "Bar chart for survey response distribution.",
        code: `<Comparison items={surveyResults} maxValue={100} showValues={false} />`,
      },
      {
        title: "Budget allocation",
        description: "Budget distribution comparison.",
        code: `<Comparison items={[
  { label: "Engineering", value: 120000 },
  { label: "Marketing", value: 80000 },
  { label: "Operations", value: 60000 },
]} />`,
      },
    ],
    useCases: ["Skill comparisons", "Survey results", "Budget visualization"],
    tips: [
      {
        title: "Custom colors",
        body: "Set per-item colors via the color field, or default uses primary hue.",
      },
    ],
    dependencies: [],
  },
  {
    id: "container",
    name: "Container",
    description:
      "A centered, max-width layout container with responsive padding for constraining content width.",
    category: "Layout",
    badges: [],
    props: [
      {
        name: "size",
        type: '"sm" | "md" | "lg" | "xl" | "full"',
        default: '"lg"',
        description: "Maximum width preset.",
      },
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<Container size="lg">
  <div>Page content</div>
</Container>`,
    examples: [
      {
        title: "Blog post layout",
        description: "A constrained container for reading content.",
        code: `<Container size="md" className="py-8">
  <article className="prose">
    <h1>Blog Post Title</h1>
    <p>Content here...</p>
  </article>
</Container>`,
      },
      {
        title: "Full-width section",
        description: "A full-width container for hero sections.",
        code: `<Container size="full" className="px-8">
  <div className="rounded-xl bg-gradient-to-r from-primary to-primary/50 p-12">
    <h1 className="text-4xl font-bold text-white">Hero Section</h1>
  </div>
</Container>`,
      },
      {
        title: "Dashboard page",
        description: "Dashboard content with xl container.",
        code: `<Container size="xl" className="space-y-6 py-6">
  <h1 className="text-2xl font-bold">Dashboard</h1>
  <div className="grid grid-cols-3 gap-4">{widgets}</div>
</Container>`,
      },
    ],
    useCases: ["Page layouts", "Blog content", "Dashboard containers"],
    tips: [
      {
        title: "Responsive",
        body: "Container automatically applies responsive horizontal padding via px-4 sm:px-6 lg:px-8.",
      },
    ],
    dependencies: [],
  },
  {
    id: "flex",
    name: "Flex",
    description:
      "A flexbox layout utility component with props for direction, wrap, justify, align, and gap.",
    category: "Layout",
    badges: [],
    props: [
      {
        name: "direction",
        type: '"row" | "col" | "row-reverse" | "col-reverse"',
        default: "-",
        description: "Flex direction.",
      },
      {
        name: "wrap",
        type: '"wrap" | "nowrap" | "wrap-reverse"',
        default: "-",
        description: "Flex wrap behavior.",
      },
      {
        name: "justify",
        type: '"start" | "end" | "center" | "between" | "around" | "evenly"',
        default: "-",
        description: "Justify content.",
      },
      {
        name: "align",
        type: '"start" | "end" | "center" | "baseline" | "stretch"',
        default: "-",
        description: "Align items.",
      },
      {
        name: "gap",
        type: '"0" | "1" | "2" | "3" | "4" | "5" | "6" | "8" | "10"',
        default: "-",
        description: "Gap between children.",
      },
    ],
    usage: `<Flex direction="row" justify="between" align="center" gap="4">
  <div>Item 1</div>
  <div>Item 2</div>
</Flex>`,
    examples: [
      {
        title: "Toolbar layout",
        description: "A flex toolbar with left and right sections.",
        code: `<Flex justify="between" align="center" className="rounded-lg border p-3">
  <Flex gap="2">
    <Button variant="ghost" size="icon"><Bold /></Button>
    <Button variant="ghost" size="icon"><Italic /></Button>
  </Flex>
  <Flex gap="2">
    <Button size="sm">Save</Button>
    <Button variant="outline" size="sm">Cancel</Button>
  </Flex>
</Flex>`,
      },
      {
        title: "Card header",
        description: "A card header with title and action.",
        code: `<Flex justify="between" align="start">
  <div>
    <h3 className="text-lg font-semibold">Settings</h3>
    <p className="text-sm text-muted-foreground">Manage preferences</p>
  </div>
  <Switch />
</Flex>`,
      },
      {
        title: "Vertical stack",
        description: "A vertical flex column.",
        code: `<Flex direction="col" gap="4">
  <Input placeholder="Name" />
  <Input placeholder="Email" />
  <Button>Submit</Button>
</Flex>`,
      },
    ],
    useCases: ["Toolbar layouts", "Card headers", "Form layouts"],
    tips: [
      {
        title: "Composition",
        body: "Combine with Stack for more structured vertical/horizontal layouts.",
      },
    ],
    dependencies: [],
  },
  {
    id: "grid",
    name: "Grid",
    description: "A CSS Grid layout component with configurable column count and gap.",
    category: "Layout",
    badges: [],
    props: [
      {
        name: "cols",
        type: "1 | 2 | 3 | 4 | 5 | 6",
        default: "1",
        description: "Number of grid columns.",
      },
      {
        name: "gap",
        type: '"0" | "1" | "2" | "3" | "4" | "5" | "6" | "8" | "10"',
        default: '"4"',
        description: "Gap between grid items.",
      },
    ],
    usage: `<Grid cols={3} gap="4">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</Grid>`,
    examples: [
      {
        title: "Dashboard widgets",
        description: "A 3-column grid of stat cards.",
        code: `<Grid cols={3} gap="4">
  <StatCard title="Revenue" value="$45k" trend="up" />
  <StatCard title="Orders" value="1,234" trend="up" />
  <StatCard title="Customers" value="892" trend="down" />
</Grid>`,
      },
      {
        title: "Photo gallery",
        description: "A responsive gallery grid.",
        code: `<Grid cols={4} gap="2">
  {photos.map((photo) => (
    <img key={photo.id} src={photo.url} alt={photo.caption} className="aspect-square rounded-lg object-cover" />
  ))}
</Grid>`,
      },
      {
        title: "Form layout",
        description: "A 2-column form grid.",
        code: `<Grid cols={2} gap="4">
  <div className="space-y-2"><Label>First Name</Label><Input /></div>
  <div className="space-y-2"><Label>Last Name</Label><Input /></div>
  <div className="space-y-2 col-span-2"><Label>Email</Label><Input type="email" /></div>
</Grid>`,
      },
    ],
    useCases: ["Dashboard grids", "Photo galleries", "Form layouts"],
    tips: [
      {
        title: "Responsive",
        body: "For responsive grids, use className with md:grid-cols-3 utilities instead.",
      },
    ],
    dependencies: [],
  },
  {
    id: "heading",
    name: "Heading",
    description:
      "A heading component with level-based sizing from h1 to h6, supporting custom HTML tags via the as prop.",
    category: "Typography",
    badges: [],
    props: [
      {
        name: "level",
        type: '"h1" | "h2" | "h3" | "h4" | "h5" | "h6"',
        default: '"h1"',
        description: "Heading level for sizing.",
      },
      {
        name: "as",
        type: '"h1" | "h2" | "h3" | "h4" | "h5" | "h6"',
        default: "-",
        description: "HTML tag override.",
      },
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<Heading level="h1">Page Title</Heading>`,
    examples: [
      {
        title: "Page heading",
        description: "A main page heading.",
        code: `<Heading level="h1" className="mb-6">Dashboard</Heading>`,
      },
      {
        title: "Section heading",
        description: "A section heading with different HTML tag.",
        code: `<Heading level="h3" as="h2">User Settings</Heading>`,
      },
      {
        title: "Heading hierarchy",
        description: "Using multiple heading levels.",
        code: `<div className="space-y-4">
  <Heading level="h1">Documentation</Heading>
  <Heading level="h2">Getting Started</Heading>
  <Heading level="h3">Installation</Heading>
  <Heading level="h4">Prerequisites</Heading>
</div>`,
      },
    ],
    useCases: ["Page titles", "Section headers", "Documentation headings"],
    tips: [
      {
        title: "Level vs as",
        body: "Use level for sizing and as to override the semantic HTML element.",
      },
    ],
    dependencies: [],
  },
  {
    id: "hover-card",
    name: "HoverCard",
    description:
      "A floating card that appears when hovering over a trigger element, useful for previews and rich tooltips.",
    category: "Data Display",
    badges: ["Radix"],
    props: [
      { name: "open", type: "boolean", default: "-", description: "Controlled open state." },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        default: "-",
        description: "Callback when open state changes.",
      },
      {
        name: "openDelay",
        type: "number",
        default: "700",
        description: "Delay in ms before the card appears.",
      },
      {
        name: "closeDelay",
        type: "number",
        default: "300",
        description: "Delay in ms before the card closes.",
      },
    ],
    usage: `<HoverCard>
  <HoverCardTrigger>Hover me</HoverCardTrigger>
  <HoverCardContent>Content</HoverCardContent>
</HoverCard>`,
    examples: [
      {
        title: "User profile preview",
        description: "A hover card showing user details.",
        code: `<HoverCard>
  <HoverCardTrigger asChild>
    <Avatar><AvatarImage src="/alice.png" /><AvatarFallback>AL</AvatarFallback></Avatar>
  </HoverCardTrigger>
  <HoverCardContent className="w-64">
    <div className="flex gap-3">
      <Avatar><AvatarImage src="/alice.png" /><AvatarFallback>AL</AvatarFallback></Avatar>
      <div>
        <h4 className="text-sm font-semibold">Alice Johnson</h4>
        <p className="text-xs text-muted-foreground">Senior Engineer</p>
        <p className="mt-1 text-xs text-muted-foreground">Joined March 2023</p>
      </div>
    </div>
  </HoverCardContent>
</HoverCard>`,
      },
      {
        title: "Repository info",
        description: "Preview repository details on hover.",
        code: `<HoverCard>
  <HoverCardTrigger className="text-sm underline">x-components</HoverCardTrigger>
  <HoverCardContent className="w-72">
    <h4 className="text-sm font-semibold">x-components</h4>
    <p className="text-xs text-muted-foreground mt-1">A React component library with 175+ components.</p>
    <div className="flex gap-3 mt-2 text-xs text-muted-foreground">
      <span>★ 1.2k</span>
      <span>⚡ 150+ contributors</span>
    </div>
  </HoverCardContent>
</HoverCard>`,
      },
      {
        title: "Image preview",
        description: "A hover card previewing an image.",
        code: `<HoverCard>
  <HoverCardTrigger asChild>
    <Button variant="link">View thumbnail</Button>
  </HoverCardTrigger>
  <HoverCardContent className="w-48 p-0 overflow-hidden rounded-lg">
    <img src="/preview.jpg" alt="Preview" className="w-full" />
  </HoverCardContent>
</HoverCard>`,
      },
    ],
    useCases: ["User profile previews", "Link previews", "Rich tooltips"],
    tips: [
      {
        title: "Delays",
        body: "Adjust openDelay and closeDelay to control the hover responsiveness.",
      },
    ],
    dependencies: ["@radix-ui/react-hover-card"],
  },
  {
    id: "input-otp",
    name: "InputOTP",
    description:
      "A one-time password input with individual digit slots, caret animation, and separator support.",
    category: "Forms",
    badges: [],
    props: [
      { name: "value", type: "string", default: "-", description: "Controlled OTP value." },
      {
        name: "onChange",
        type: "(value: string) => void",
        default: "-",
        description: "Callback when OTP changes.",
      },
      { name: "maxLength", type: "number", default: "-", description: "Maximum number of digits." },
      {
        name: "containerClassName",
        type: "string",
        default: "-",
        description: "Classes for the container.",
      },
    ],
    usage: `<InputOTP maxLength={6} value={code} onChange={setCode}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
  </InputOTPGroup>
  <InputOTPSeparator />
  <InputOTPGroup>
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>`,
    examples: [
      {
        title: "Verification code",
        description: "A 6-digit OTP input for verification.",
        code: `<InputOTP maxLength={6} value={otp} onChange={setOtp}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>`,
      },
      {
        title: "4-digit PIN",
        description: "A short 4-digit PIN input.",
        code: `<InputOTP maxLength={4} value={pin} onChange={setPin}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
    <InputOTPSlot index={3} />
  </InputOTPGroup>
</InputOTP>`,
      },
      {
        title: "With separator",
        description: "An OTP input with a visual separator.",
        code: `<InputOTP maxLength={6} value={code} onChange={setCode}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
  </InputOTPGroup>
  <InputOTPSeparator />
  <InputOTPGroup>
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>`,
      },
    ],
    useCases: ["2FA verification", "Email/SMS code input", "PIN entry"],
    tips: [
      {
        title: "Caret animation",
        body: "An animated caret appears on the focused slot for better UX.",
      },
    ],
    dependencies: ["input-otp"],
  },
  {
    id: "kbd",
    name: "Kbd",
    description:
      "A keyboard key styling element for displaying keyboard shortcuts and key combinations.",
    category: "Typography",
    badges: [],
    props: [
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<Kbd>⌘K</Kbd>`,
    examples: [
      {
        title: "Keyboard shortcut",
        description: "Displaying a keyboard shortcut.",
        code: `<div className="flex items-center gap-2 text-sm">
  <span>Save</span>
  <Kbd>⌘S</Kbd>
</div>`,
      },
      {
        title: "Combination keys",
        description: "Multiple keys for a shortcut combination.",
        code: `<div className="flex items-center gap-1">
  <Kbd>⌘</Kbd>
  <span className="text-muted-foreground">+</span>
  <Kbd>⇧</Kbd>
  <span className="text-muted-foreground">+</span>
  <Kbd>P</Kbd>
</div>`,
      },
      {
        title: "Menu hint",
        description: "A menu item with keyboard shortcut hint.",
        code: `<div className="flex items-center justify-between px-2 py-1.5 text-sm">
  <span>New File</span>
  <Kbd>⌘N</Kbd>
</div>`,
      },
    ],
    useCases: ["Keyboard shortcuts", "Menu item hints", "Documentation references"],
    tips: [
      {
        title: "Accessibility",
        body: "Kbd uses the semantic <kbd> HTML element for screen readers.",
      },
    ],
    dependencies: [],
  },
  {
    id: "lead",
    name: "Lead",
    description: "A larger, muted paragraph text for introductory content or lead paragraphs.",
    category: "Typography",
    badges: [],
    props: [
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<Lead>This is a lead paragraph for introducing content.</Lead>`,
    examples: [
      {
        title: "Hero subtitle",
        description: "A lead paragraph below a hero heading.",
        code: `<div className="text-center space-y-4">
  <Heading level="h1">Welcome to Our Platform</Heading>
  <Lead>Build beautiful interfaces with our comprehensive component library.</Lead>
</div>`,
      },
      {
        title: "Article intro",
        description: "An introductory paragraph for an article.",
        code: `<article>
  <Heading level="h2">Getting Started with React</Heading>
  <Lead>React is a JavaScript library for building user interfaces. This guide will help you get started.</Lead>
  <p className="mt-4">Deeper content follows...</p>
</article>`,
      },
      {
        title: "Dashboard welcome",
        description: "A welcome message on a dashboard.",
        code: `<Lead className="mb-6">Welcome back, John! Here's what happened since your last visit.</Lead>`,
      },
    ],
    useCases: ["Hero sections", "Article introductions", "Dashboard welcome messages"],
    tips: [
      {
        title: "Semantic",
        body: "Renders as a <p> element with larger text-xl size and muted color.",
      },
    ],
    dependencies: [],
  },
  {
    id: "list",
    name: "List",
    description:
      "A styled list component supporting both unordered (bullet) and ordered (numbered) variants.",
    category: "Typography",
    badges: [],
    props: [
      {
        name: "variant",
        type: '"unordered" | "ordered"',
        default: '"unordered"',
        description: "List style variant.",
      },
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<List>
  <li>Item 1</li>
  <li>Item 2</li>
</List>`,
    examples: [
      {
        title: "Feature list",
        description: "An unordered list of features.",
        code: `<List>
  <li>Real-time collaboration</li>
  <li>Version control integration</li>
  <li>Customizable workflows</li>
  <li>Advanced analytics</li>
</List>`,
      },
      {
        title: "Numbered steps",
        description: "An ordered list of steps.",
        code: `<List variant="ordered">
  <li>Install the package: npm install x-components</li>
  <li>Import the components you need</li>
  <li>Add them to your JSX</li>
  <li>Customize with Tailwind classes</li>
</List>`,
      },
      {
        title: "Settings menu",
        description: "A list of settings options.",
        code: `<List className="space-y-0">
  <li className="rounded-md px-3 py-2 hover:bg-accent cursor-pointer">Account</li>
  <li className="rounded-md px-3 py-2 hover:bg-accent cursor-pointer">Security</li>
  <li className="rounded-md px-3 py-2 hover:bg-accent cursor-pointer">Notifications</li>
</List>`,
      },
    ],
    useCases: ["Feature lists", "Step-by-step instructions", "Menu lists"],
    tips: [
      {
        title: "Styling list items",
        body: "Target children li elements with [&>li] Tailwind selectors for custom styling.",
      },
    ],
    dependencies: [],
  },
  {
    id: "mark",
    name: "Mark",
    description:
      "A highlighted text element for emphasizing search matches or important inline content.",
    category: "Typography",
    badges: [],
    props: [
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `Search results: <Mark>keyword</Mark> found.`,
    examples: [
      {
        title: "Search highlighting",
        description: "Highlighting search terms in results.",
        code: `<p className="text-sm">
  Showing results for <Mark>react components</Mark> in documentation.
</p>`,
      },
      {
        title: "Inline emphasis",
        description: "Emphasizing text inline without bold or italics.",
        code: `<p className="text-sm">
  Please make sure to <Mark>save your changes</Mark> before closing.
</p>`,
      },
      {
        title: "Code annotation",
        description: "Highlighting important parts of code.",
        code: `<pre className="rounded-lg bg-muted p-4 text-sm">
  const <Mark>value</Mark> = useExample()
</pre>`,
      },
    ],
    useCases: ["Search term highlighting", "Inline emphasis", "Code annotations"],
    tips: [
      {
        title: "Accessible",
        body: "Renders as a semantic <mark> element for proper accessibility.",
      },
    ],
    dependencies: [],
  },
  {
    id: "menubar",
    name: "Menubar",
    description:
      "A horizontal menu bar with dropdown menus, checkable items, radio groups, and submenus.",
    category: "Navigation",
    badges: ["Radix"],
    props: [
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>New File</MenubarItem>
      <MenubarSeparator />
      <MenubarItem>Exit</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>`,
    examples: [
      {
        title: "Application menu",
        description: "A full application menu bar.",
        code: `<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>New Tab</MenubarItem>
      <MenubarItem>Open File</MenubarItem>
      <MenubarSeparator />
      <MenubarItem>Save</MenubarItem>
      <MenubarItem>Save As...</MenubarItem>
      <MenubarSeparator />
      <MenubarItem>Exit</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
  <MenubarMenu>
    <MenubarTrigger>Edit</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>Undo</MenubarItem>
      <MenubarItem>Redo</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>`,
      },
      {
        title: "With submenus",
        description: "Menubar with cascading submenu items.",
        code: `<MenubarMenu>
  <MenubarTrigger>View</MenubarTrigger>
  <MenubarContent>
    <MenubarMenuSub>
      <MenubarSubTrigger>Layout</MenubarSubTrigger>
      <MenubarSubContent>
        <MenubarItem>Horizontal</MenubarItem>
        <MenubarItem>Vertical</MenubarItem>
      </MenubarSubContent>
    </MenubarMenuSub>
    <MenubarSeparator />
    <MenubarItem>Full Screen</MenubarItem>
  </MenubarContent>
</MenubarMenu>`,
      },
      {
        title: "Checkable items",
        description: "Menu with checkable and radio items.",
        code: `<MenubarMenu>
  <MenubarTrigger>Options</MenubarTrigger>
  <MenubarContent>
    <MenubarCheckboxItem checked={wordWrap} onCheckedChange={setWordWrap}>Word Wrap</MenubarCheckboxItem>
    <MenubarCheckboxItem checked={minimap} onCheckedChange={setMinimap}>Minimap</MenubarCheckboxItem>
    <MenubarSeparator />
    <MenubarLabel>Theme</MenubarLabel>
    <MenubarRadioGroup value={theme} onValueChange={setTheme}>
      <MenubarRadioItem value="light">Light</MenubarRadioItem>
      <MenubarRadioItem value="dark">Dark</MenubarRadioItem>
    </MenubarRadioGroup>
  </MenubarContent>
</MenubarMenu>`,
      },
    ],
    useCases: ["Desktop application menus", "Editor toolbars", "Navigation bars"],
    tips: [
      { title: "Keyboard navigation", body: "Use arrow keys to navigate between menus and items." },
    ],
    dependencies: ["@radix-ui/react-menubar"],
  },
  {
    id: "muted",
    name: "Muted",
    description:
      "A smaller, muted paragraph text for secondary content, footnotes, and less prominent information.",
    category: "Typography",
    badges: [],
    props: [
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<Muted>This is secondary information.</Muted>`,
    examples: [
      {
        title: "Form helper text",
        description: "Muted text below a form field.",
        code: `<div className="space-y-2">
  <Label>Email</Label>
  <Input type="email" placeholder="you@example.com" />
  <Muted>We'll never share your email with anyone else.</Muted>
</div>`,
      },
      {
        title: "Metadata",
        description: "Post date and author in muted text.",
        code: `<div className="flex items-center gap-2 text-sm">
  <Muted>Posted on January 15, 2024</Muted>
  <Muted>•</Muted>
  <Muted>5 min read</Muted>
</div>`,
      },
      {
        title: "Footer note",
        description: "A footnote in the page footer.",
        code: `<footer className="border-t pt-4">
  <Muted>© 2024 Your Company. All rights reserved.</Muted>
</footer>`,
      },
    ],
    useCases: ["Helper text", "Metadata display", "Footer notes"],
    tips: [
      {
        title: "Composition",
        body: "Use Muted with Text or other typography components for consistent styling.",
      },
    ],
    dependencies: [],
  },
  {
    id: "navbar",
    name: "Navbar",
    description: "A sticky top navigation bar with logo, navigation links, and action items.",
    category: "Navigation",
    badges: [],
    props: [
      {
        name: "logo",
        type: "ReactNode",
        default: "-",
        description: "Logo or brand element on the left.",
      },
      {
        name: "children",
        type: "ReactNode",
        default: "-",
        description: "Center navigation content.",
      },
      { name: "actions", type: "ReactNode", default: "-", description: "Right-side action items." },
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<Navbar logo={<h1 className="font-bold">MyApp</h1>} actions={<Avatar />} />`,
    examples: [
      {
        title: "Simple navbar",
        description: "A basic navbar with logo and user avatar.",
        code: `<Navbar
  logo={<span className="text-lg font-bold">MyApp</span>}
  actions={<Avatar><AvatarFallback>JD</AvatarFallback></Avatar>}
/>`,
      },
      {
        title: "With navigation links",
        description: "A navbar with centered navigation links.",
        code: `<Navbar
  logo={<span className="font-bold">Acme</span>}
  actions={<div className="flex items-center gap-3"><Button variant="ghost">Sign In</Button><Button>Get Started</Button></div>}
>
  <nav className="hidden md:flex items-center gap-6">
    <a href="/" className="text-sm font-medium">Home</a>
    <a href="/pricing" className="text-sm text-muted-foreground">Pricing</a>
    <a href="/docs" className="text-sm text-muted-foreground">Docs</a>
  </nav>
</Navbar>`,
      },
      {
        title: "With search",
        description: "A navbar with a search input.",
        code: `<Navbar
  logo={<span className="font-bold">Blog</span>}
  actions={<div className="flex items-center gap-2"><Button variant="ghost" size="icon"><Bell /></Button><Avatar><AvatarFallback>U</AvatarFallback></Avatar></div>}
>
  <SearchInput placeholder="Search posts..." className="w-64" />
</Navbar>`,
      },
    ],
    useCases: ["App navigation", "Marketing site headers", "Dashboard headers"],
    tips: [
      {
        title: "Sticky",
        body: "Navbar uses sticky positioning with backdrop blur for a modern look.",
      },
    ],
    dependencies: [],
  },
  {
    id: "navigation-menu",
    name: "NavigationMenu",
    description:
      "A responsive navigation menu with dropdown content, viewport, and indicator for complex site navigation.",
    category: "Navigation",
    badges: ["Radix"],
    props: [
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Products</NavigationMenuTrigger>
      <NavigationMenuContent>
        <ul className="grid gap-3 p-4 w-64">
          <li><NavigationMenuLink href="/product-1">Product 1</NavigationMenuLink></li>
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>`,
    examples: [
      {
        title: "Mega menu",
        description: "A multi-column dropdown navigation.",
        code: `<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Products</NavigationMenuTrigger>
      <NavigationMenuContent>
        <ul className="grid w-80 gap-3 p-4 md:grid-cols-2">
          <li className="row-span-3"><NavigationMenuLink><div className="flex h-full w-full items-center justify-center rounded-md bg-gradient-to-b from-primary/50 to-primary p-6 text-lg font-medium text-white">New</div></NavigationMenuLink></li>
          <li><NavigationMenuLink href="/product-1">Product 1</NavigationMenuLink></li>
          <li><NavigationMenuLink href="/product-2">Product 2</NavigationMenuLink></li>
          <li><NavigationMenuLink href="/product-3">Product 3</NavigationMenuLink></li>
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
      <NavigationMenuContent>
        <ul className="w-48 p-3"><li><NavigationMenuLink href="/docs">Docs</NavigationMenuLink></li></ul>
      </NavigationMenuContent>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>`,
      },
      {
        title: "Simple links",
        description: "Navigation with direct links.",
        code: `<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem><NavigationMenuLink href="/">Home</NavigationMenuLink></NavigationMenuItem>
    <NavigationMenuItem><NavigationMenuLink href="/pricing">Pricing</NavigationMenuLink></NavigationMenuItem>
    <NavigationMenuItem><NavigationMenuLink href="/about">About</NavigationMenuLink></NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>`,
      },
      {
        title: "With indicator",
        description: "Navigation showing the active indicator.",
        code: `<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem><NavigationMenuTrigger>Services</NavigationMenuTrigger>
      <NavigationMenuContent><ul className="w-48 p-2"><li><NavigationMenuLink>Consulting</NavigationMenuLink></li></ul></NavigationMenuContent>
    </NavigationMenuItem>
  </NavigationMenuList>
  <NavigationMenuIndicator />
</NavigationMenu>`,
      },
    ],
    useCases: ["Site navigation", "Mega menus", "Dropdown navigation bars"],
    tips: [
      {
        title: "Viewport",
        body: "NavigationMenu automatically positions the viewport for dropdown content.",
      },
    ],
    dependencies: ["@radix-ui/react-navigation-menu"],
  },
  {
    id: "notification-bell",
    name: "NotificationBell",
    description: "A bell icon button with an unread count badge and a popover notification list.",
    category: "Data Display",
    badges: [],
    props: [
      {
        name: "notifications",
        type: "Notification[]",
        default: "-",
        description: "Array of { id, title, description?, timestamp, read? } items.",
      },
      {
        name: "onNotificationClick",
        type: "(id: string) => void",
        default: "-",
        description: "Callback when a notification is clicked.",
      },
      {
        name: "onMarkAllRead",
        type: "() => void",
        default: "-",
        description: "Callback to mark all as read.",
      },
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<NotificationBell notifications={notifs} onNotificationClick={handleClick} />`,
    examples: [
      {
        title: "Header notification bell",
        description: "Notification bell in a navbar.",
        code: `<Navbar actions={<NotificationBell notifications={notifications} onNotificationClick={handleNotifClick} />} />`,
      },
      {
        title: "With mark all read",
        description: "Notification bell with mark all read action.",
        code: `<NotificationBell
  notifications={notifications}
  onNotificationClick={(id) => markAsRead(id)}
  onMarkAllRead={() => markAllRead()}
/>`,
      },
      {
        title: "Empty state",
        description: "Notification bell with no notifications.",
        code: `<NotificationBell notifications={[]} className="mx-auto" />`,
      },
    ],
    useCases: ["Navbar notification alerts", "Real-time updates", "Activity summaries"],
    tips: [
      {
        title: "Unread badge",
        body: "The bell icon shows a red badge with the count of unread notifications.",
      },
    ],
    dependencies: [],
  },
  {
    id: "pager",
    name: "Pager",
    description:
      "A previous/next page navigation component with ghost buttons for documentation or article browsing.",
    category: "Navigation",
    badges: [],
    props: [
      {
        name: "previous",
        type: "PagerItem",
        default: "-",
        description: "Previous page { label, href }.",
      },
      { name: "next", type: "PagerItem", default: "-", description: "Next page { label, href }." },
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<Pager previous={{ label: "Installation", href: "/docs/install" }} next={{ label: "Usage", href: "/docs/usage" }} />`,
    examples: [
      {
        title: "Documentation navigation",
        description: "Pager for navigating between docs pages.",
        code: `<Pager
  previous={{ label: "Getting Started", href: "/docs/getting-started" }}
  next={{ label: "Components", href: "/docs/components" }}
/>`,
      },
      {
        title: "Blog pagination",
        description: "Previous and next blog posts.",
        code: `<Pager
  previous={{ label: "How to use Tailwind CSS", href: "/blog/tailwind" }}
  next={{ label: "React Server Components", href: "/blog/rsc" }}
/>`,
      },
      {
        title: "Single direction",
        description: "Pager with only next page.",
        code: `<Pager next={{ label: "Next: API Reference", href: "/docs/api" }} />`,
      },
    ],
    useCases: ["Documentation navigation", "Blog pagination", "Tutorial step progression"],
    tips: [
      {
        title: "Auto-hide",
        body: "Pager items automatically hide when previous or next is undefined.",
      },
    ],
    dependencies: [],
  },
  {
    id: "pagination",
    name: "Pagination",
    description:
      "A page navigation component with page links, previous/next buttons, and an ellipsis indicator.",
    category: "Navigation",
    badges: [],
    props: [
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<Pagination>
  <PaginationContent>
    <PaginationItem><PaginationPrevious href="/page/1" /></PaginationItem>
    <PaginationItem><PaginationLink href="/page/1">1</PaginationLink></PaginationItem>
    <PaginationItem><PaginationLink href="/page/2" isActive>2</PaginationLink></PaginationItem>
    <PaginationItem><PaginationNext href="/page/3" /></PaginationItem>
  </PaginationContent>
</Pagination>`,
    examples: [
      {
        title: "Basic pagination",
        description: "Standard pagination with 5 pages.",
        code: `<Pagination>
  <PaginationContent>
    <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
    <PaginationItem><PaginationLink href="#">1</PaginationLink></PaginationItem>
    <PaginationItem><PaginationLink href="#" isActive>2</PaginationLink></PaginationItem>
    <PaginationItem><PaginationLink href="#">3</PaginationLink></PaginationItem>
    <PaginationItem><PaginationEllipsis /></PaginationItem>
    <PaginationItem><PaginationLink href="#">10</PaginationLink></PaginationItem>
    <PaginationItem><PaginationNext href="#" /></PaginationItem>
  </PaginationContent>
</Pagination>`,
      },
      {
        title: "Compact pagination",
        description: "Minimal pagination with just prev/next.",
        code: `<Pagination>
  <PaginationContent>
    <PaginationItem><PaginationPrevious href="/page/1" /></PaginationItem>
    <PaginationItem><PaginationNext href="/page/3" /></PaginationItem>
  </PaginationContent>
</Pagination>`,
      },
      {
        title: "Many pages",
        description: "Pagination with ellipsis for large page counts.",
        code: `<Pagination>
  <PaginationContent>
    <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
    <PaginationItem><PaginationLink href="#">1</PaginationLink></PaginationItem>
    <PaginationItem><PaginationEllipsis /></PaginationItem>
    <PaginationItem><PaginationLink href="#">5</PaginationLink></PaginationItem>
    <PaginationItem><PaginationLink href="#" isActive>6</PaginationLink></PaginationItem>
    <PaginationItem><PaginationLink href="#">7</PaginationLink></PaginationItem>
    <PaginationItem><PaginationEllipsis /></PaginationItem>
    <PaginationItem><PaginationLink href="#">20</PaginationLink></PaginationItem>
    <PaginationItem><PaginationNext href="#" /></PaginationItem>
  </PaginationContent>
</Pagination>`,
      },
    ],
    useCases: ["Page navigation", "Search results", "Table pagination"],
    tips: [
      {
        title: "Link component",
        body: "Replace the <a> tags with your framework's Link component for client-side navigation.",
      },
    ],
    dependencies: [],
  },
  {
    id: "pre",
    name: "Pre",
    description:
      "A styled preformatted text block with a copy-to-clipboard button for code snippets.",
    category: "Typography",
    badges: [],
    props: [
      {
        name: "showCopy",
        type: "boolean",
        default: "true",
        description: "Show the copy button in the top-right.",
      },
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<Pre showCopy>
  const x = 42
</Pre>`,
    examples: [
      {
        title: "Code snippet",
        description: "A code block with copy button.",
        code: `<Pre>function greet(name) {
  return \`Hello, \${name}!\`
}</Pre>`,
      },
      {
        title: "Without copy",
        description: "A code block without a copy button.",
        code: `<Pre showCopy={false}>
npm install x-components
</Pre>`,
      },
      {
        title: "Terminal output",
        description: "Displaying terminal output.",
        code: `<Pre className="text-green-400 bg-black">
$ npm run build
> x-components@1.0.0 build
✓ Build complete
</Pre>`,
      },
    ],
    useCases: ["Code blocks", "Terminal output", "Configuration examples"],
    tips: [
      {
        title: "Copy feedback",
        body: "Shows a check icon for 2 seconds after clicking the copy button.",
      },
    ],
    dependencies: [],
  },
  {
    id: "price",
    name: "Price",
    description:
      "A formatted price display component with currency symbol, size variants, and optional strikethrough.",
    category: "Data Display",
    badges: [],
    props: [
      { name: "amount", type: "number", default: "-", description: "Numeric price value." },
      { name: "currency", type: "string", default: '"$"', description: "Currency symbol prefix." },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        default: '"md"',
        description: "Text size variant.",
      },
      {
        name: "strikeThrough",
        type: "boolean",
        default: "false",
        description: "Show strikethrough for original price.",
      },
    ],
    usage: `<Price amount={29.99} currency="$" size="lg" />`,
    examples: [
      {
        title: "Product price",
        description: "A product price with large text.",
        code: `<Price amount={49.99} size="lg" />`,
      },
      {
        title: "Sale price",
        description: "Original price crossed out with sale price.",
        code: `<div className="flex items-center gap-2">
  <Price amount={39.99} size="lg" />
  <Price amount={79.99} size="sm" strikeThrough />
</div>`,
      },
      {
        title: "Small inline price",
        description: "Compact price for a list item.",
        code: `<div className="flex items-center justify-between">
  <span className="text-sm">Basic Plan</span>
  <Price amount={9.99} size="sm" />
</div>`,
      },
    ],
    useCases: ["Product pricing", "Sale displays", "Subscription amounts"],
    tips: [
      {
        title: "Tabular numbers",
        body: "Price uses tabular-nums class for consistent digit widths.",
      },
    ],
    dependencies: [],
  },
  {
    id: "product-card",
    name: "ProductCard",
    description:
      "A product display card with image, title, price, rating, badge, and optional add-to-cart.",
    category: "Data Display",
    badges: [],
    props: [
      { name: "title", type: "string", default: "-", description: "Product name." },
      { name: "price", type: "number", default: "-", description: "Current price." },
      {
        name: "originalPrice",
        type: "number",
        default: "-",
        description: "Original price for strikethrough.",
      },
      { name: "image", type: "string", default: "-", description: "Product image URL." },
      { name: "rating", type: "number", default: "-", description: "Star rating (0-5)." },
      { name: "badge", type: "string", default: "-", description: "Badge text like 'Sale'." },
      {
        name: "onAddToCart",
        type: "() => void",
        default: "-",
        description: "Add to cart callback.",
      },
    ],
    usage: `<ProductCard title="Wireless Headphones" price={79.99} image="/headphones.jpg" rating={4.5} badge="Sale" />`,
    examples: [
      {
        title: "Basic product",
        description: "A simple product card with image and price.",
        code: `<ProductCard title="Premium Backpack" price={89.99} image="/backpack.jpg" />`,
      },
      {
        title: "With badge and rating",
        description: "Product card showing sale badge and rating.",
        code: `<ProductCard
  title="Noise-Canceling Headphones"
  price={249.99}
  originalPrice={349.99}
  image="/headphones.jpg"
  rating={4.7}
  badge="20% OFF"
/>`,
      },
      {
        title: "Product grid",
        description: "Multiple product cards in a grid.",
        code: `<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
  {products.map((p) => (
    <ProductCard key={p.id} title={p.name} price={p.price} image={p.image} rating={p.rating} />
  ))}
</div>`,
      },
    ],
    useCases: ["E-commerce listings", "Product grids", "Featured products"],
    tips: [
      {
        title: "Image fallback",
        body: "If no image is provided, a placeholder with 'No image' text is shown.",
      },
    ],
    dependencies: [],
  },
  {
    id: "progress-circular",
    name: "ProgressCircular",
    description: "A circular progress indicator with an SVG ring showing percentage completion.",
    category: "Feedback",
    badges: [],
    props: [
      { name: "value", type: "number", default: "-", description: "Progress percentage (0-100)." },
      { name: "size", type: "number", default: "64", description: "SVG dimension in pixels." },
      {
        name: "strokeWidth",
        type: "number",
        default: "6",
        description: "Thickness of the progress ring.",
      },
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<ProgressCircular value={75} size={80} />`,
    examples: [
      {
        title: "Download progress",
        description: "Circular progress for a file download.",
        code: `<div className="flex flex-col items-center gap-2">
  <ProgressCircular value={downloadProgress} size={80} strokeWidth={8} />
  <span className="text-sm text-muted-foreground">Downloading...</span>
</div>`,
      },
      {
        title: "Dashboard metric",
        description: "A circular gauge showing completion rate.",
        code: `<ProgressCircular value={completionRate} size={100} strokeWidth={10} />`,
      },
      {
        title: "Multiple progress circles",
        description: "Comparing progress across categories.",
        code: `<div className="flex gap-6">
  <ProgressCircular value={90} size={60} />
  <ProgressCircular value={65} size={60} />
  <ProgressCircular value={40} size={60} />
</div>`,
      },
    ],
    useCases: ["Download progress", "Dashboard completion", "Skill level indicators"],
    tips: [
      {
        title: "Percentage label",
        body: "The percentage value is centered inside the circle automatically.",
      },
    ],
    dependencies: [],
  },
  {
    id: "progress-steps",
    name: "ProgressSteps",
    description:
      "A vertical step progress indicator showing completed, current, and pending steps with check marks.",
    category: "Feedback",
    badges: [],
    props: [
      {
        name: "steps",
        type: "ProgressStep[]",
        default: "-",
        description: "Array of { label, description? } steps.",
      },
      {
        name: "currentStep",
        type: "number",
        default: "-",
        description: "Current active step index (0-based).",
      },
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<ProgressSteps steps={[{ label: "Cart" }, { label: "Shipping" }, { label: "Payment" }]} currentStep={1} />`,
    examples: [
      {
        title: "Checkout flow",
        description: "Multi-step checkout progress.",
        code: `<ProgressSteps
  steps={[
    { label: "Shopping Cart", description: "Review your items" },
    { label: "Shipping", description: "Enter address" },
    { label: "Payment", description: "Pay securely" },
    { label: "Confirmation", description: "Order placed" },
  ]}
  currentStep={1}
/>`,
      },
      {
        title: "Onboarding wizard",
        description: "Step progress for a user onboarding flow.",
        code: `<ProgressSteps
  steps={[
    { label: "Account Setup" },
    { label: "Profile Info" },
    { label: "Preferences" },
    { label: "Complete" },
  ]}
  currentStep={currentOnboardingStep}
/>`,
      },
      {
        title: "Form wizard",
        description: "A multi-step form indicator.",
        code: `<div className="max-w-sm">
  <ProgressSteps steps={formSteps} currentStep={step} />
  <div className="mt-6">{renderStepContent(step)}</div>
</div>`,
      },
    ],
    useCases: ["Checkout flows", "Multi-step forms", "Onboarding wizards"],
    tips: [
      {
        title: "Step indexing",
        body: "currentStep is 0-based. Completed steps show a check icon.",
      },
    ],
    dependencies: [],
  },
  {
    id: "resizable",
    name: "Resizable",
    description:
      "A split-panel layout system with draggable resizable handles, built on react-resizable-panels.",
    category: "Layout",
    badges: [],
    props: [
      {
        name: "direction",
        type: '"horizontal" | "vertical"',
        default: "horizontal",
        description: "Panel group direction.",
      },
    ],
    usage: `<ResizablePanelGroup direction="horizontal">
  <ResizablePanel defaultSize={50}>Left</ResizablePanel>
  <ResizableHandle />
  <ResizablePanel defaultSize={50}>Right</ResizablePanel>
</ResizablePanelGroup>`,
    examples: [
      {
        title: "Code editor layout",
        description: "A split pane with editor and preview.",
        code: `<ResizablePanelGroup direction="horizontal" className="h-96 rounded-lg border">
  <ResizablePanel defaultSize={50} minSize={30}>
    <div className="p-4 font-mono text-sm">// Code editor</div>
  </ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize={50} minSize={30}>
    <div className="p-4 text-sm">Preview</div>
  </ResizablePanel>
</ResizablePanelGroup>`,
      },
      {
        title: "Vertical split",
        description: "A vertical split for a terminal layout.",
        code: `<ResizablePanelGroup direction="vertical" className="h-96 rounded-lg border">
  <ResizablePanel defaultSize={70}><div className="p-4">Editor</div></ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize={30}><div className="p-4">Terminal</div></ResizablePanel>
</ResizablePanelGroup>`,
      },
      {
        title: "Three-panel layout",
        description: "A sidebar, content, and details panel.",
        code: `<ResizablePanelGroup direction="horizontal" className="h-96">
  <ResizablePanel defaultSize={20} minSize={15}><div className="p-3">Sidebar</div></ResizablePanel>
  <ResizableHandle />
  <ResizablePanel defaultSize={55}><div className="p-3">Content</div></ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize={25} minSize={15}><div className="p-3">Details</div></ResizablePanel>
</ResizablePanelGroup>`,
      },
    ],
    useCases: ["Code editors", "Dashboard layouts", "Email clients"],
    tips: [
      {
        title: "Min size",
        body: "Use minSize on panels to prevent them from collapsing completely.",
      },
      { title: "Handle", body: "Add withHandle to ResizableHandle for a visible drag grip." },
    ],
    dependencies: ["react-resizable-panels"],
  },
  {
    id: "review-card",
    name: "ReviewCard",
    description: "A review card displaying author, avatar, star rating, date, and review content.",
    category: "Data Display",
    badges: [],
    props: [
      { name: "author", type: "string", default: "-", description: "Review author name." },
      { name: "avatar", type: "string", default: "-", description: "Author avatar URL." },
      { name: "rating", type: "number", default: "-", description: "Star rating value." },
      { name: "date", type: "string", default: "-", description: "Review date string." },
      { name: "content", type: "string", default: "-", description: "Review text content." },
    ],
    usage: `<ReviewCard author="Alice" rating={5} content="Great product!" />`,
    examples: [
      {
        title: "Customer review",
        description: "A product review with avatar and star rating.",
        code: `<ReviewCard
  author="John D."
  avatar="/avatars/john.jpg"
  rating={4}
  date="2 weeks ago"
  content="Excellent quality! The build is solid and it works perfectly."
/>`,
      },
      {
        title: "Review with no avatar",
        description: "Review card showing initials fallback.",
        code: `<ReviewCard
  author="Sarah M."
  rating={5}
  date="1 day ago"
  content="Absolutely love it! Would highly recommend to anyone looking for a great product."
/>`,
      },
      {
        title: "Review list",
        description: "Multiple reviews stacked vertically.",
        code: `<div className="space-y-4">
  {reviews.map((r) => (
    <ReviewCard key={r.id} author={r.author} rating={r.rating} content={r.content} date={r.date} />
  ))}
</div>`,
      },
    ],
    useCases: ["Product reviews", "Testimonial sections", "Feedback displays"],
    tips: [
      {
        title: "Star rating",
        body: "Uses StarRating component internally for consistent star display.",
      },
    ],
    dependencies: [],
  },
  {
    id: "section",
    name: "Section",
    description: "A layout section with optional title, description, and action buttons.",
    category: "Layout",
    badges: [],
    props: [
      { name: "title", type: "string", default: "-", description: "Section heading text." },
      {
        name: "description",
        type: "string",
        default: "-",
        description: "Section description text.",
      },
      {
        name: "actions",
        type: "ReactNode",
        default: "-",
        description: "Action elements rendered on the right.",
      },
    ],
    usage: `<Section title="Settings" description="Manage your preferences.">
  <div>Content</div>
</Section>`,
    examples: [
      {
        title: "Dashboard section",
        description: "A section with header and actions.",
        code: `<Section title="Recent Orders" description="Your latest orders" actions={<Button size="sm">View All</Button>}>
  <Table>{orderRows}</Table>
</Section>`,
      },
      {
        title: "Without description",
        description: "A simple section with just a title.",
        code: `<Section title="Profile">
  <div className="space-y-4">
    <Input placeholder="Name" />
    <Input placeholder="Email" />
  </div>
</Section>`,
      },
      {
        title: "Nested sections",
        description: "Multiple sections on a settings page.",
        code: `<div className="space-y-8">
  <Section title="General" description="Basic account settings">
    <div className="flex items-center justify-between"><span>Language</span><Select>...</Select></div>
  </Section>
  <Section title="Security" description="Password and authentication">
    <div className="space-y-3"><Button>Change Password</Button></div>
  </Section>
</div>`,
      },
    ],
    useCases: ["Settings pages", "Dashboard sections", "Form grouping"],
    tips: [
      {
        title: "Semantic HTML",
        body: "Renders as a <section> element for proper document structure.",
      },
    ],
    dependencies: [],
  },
  {
    id: "sidebar",
    name: "Sidebar",
    description:
      "A comprehensive sidebar system with collapsible panels, nested menus, responsive mobile drawer, and keyboard shortcuts.",
    category: "Navigation",
    badges: [],
    props: [
      { name: "side", type: '"left" | "right"', default: '"left"', description: "Sidebar side." },
      {
        name: "variant",
        type: '"sidebar" | "floating" | "inset"',
        default: '"sidebar"',
        description: "Visual variant.",
      },
      {
        name: "collapsible",
        type: '"offcanvas" | "icon" | "none"',
        default: '"offcanvas"',
        description: "Collapse behavior.",
      },
      {
        name: "defaultOpen",
        type: "boolean",
        default: "true",
        description: "Default open state for uncontrolled mode.",
      },
      { name: "open", type: "boolean", default: "-", description: "Controlled open state." },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        default: "-",
        description: "Callback when open state changes.",
      },
    ],
    usage: `<SidebarProvider>
  <Sidebar>
    <SidebarHeader />
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>General</SidebarGroupLabel>
        <SidebarMenu>
          <SidebarMenuItem><SidebarMenuButton><Home /> Dashboard</SidebarMenuButton></SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    </SidebarContent>
  </Sidebar>
</SidebarProvider>`,
    examples: [
      {
        title: "App sidebar",
        description: "A full sidebar with navigation groups.",
        code: `<SidebarProvider defaultOpen>
  <Sidebar>
    <SidebarHeader className="p-4"><span className="text-lg font-bold">MyApp</span></SidebarHeader>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Main</SidebarGroupLabel>
        <SidebarMenu>
          <SidebarMenuItem><SidebarMenuButton isActive><LayoutDashboard /> Dashboard</SidebarMenuButton></SidebarMenuItem>
          <SidebarMenuItem><SidebarMenuButton><Users /> Team</SidebarMenuButton></SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
      <SidebarGroup>
        <SidebarGroupLabel>Settings</SidebarGroupLabel>
        <SidebarMenu>
          <SidebarMenuItem><SidebarMenuButton><Settings /> Preferences</SidebarMenuButton></SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    </SidebarContent>
  </Sidebar>
  <SidebarInset><div className="p-6">Content</div></SidebarInset>
</SidebarProvider>`,
      },
      {
        title: "Collapsible sidebar",
        description: "Sidebar that collapses to icons.",
        code: `<SidebarProvider>
  <Sidebar collapsible="icon">
    <SidebarHeader><SidebarTrigger /></SidebarHeader>
    <SidebarContent>
      <SidebarMenu>
        <SidebarMenuItem><SidebarMenuButton tooltip="Home"><Home /></SidebarMenuButton></SidebarMenuItem>
        <SidebarMenuItem><SidebarMenuButton tooltip="Search"><Search /></SidebarMenuButton></SidebarMenuItem>
        <SidebarMenuItem><SidebarMenuButton tooltip="Settings"><Settings /></SidebarMenuButton></SidebarMenuItem>
      </SidebarMenu>
    </SidebarContent>
  </Sidebar>
</SidebarProvider>`,
      },
      {
        title: "Floating sidebar",
        description: "A floating sidebar variant.",
        code: `<SidebarProvider>
  <Sidebar variant="floating" collapsible="icon">
    <SidebarHeader /><SidebarContent>{menuItems}</SidebarContent>
  </Sidebar>
  <SidebarInset><div className="p-6">Main Content</div></SidebarInset>
</SidebarProvider>`,
      },
    ],
    useCases: ["Application navigation", "Dashboard layouts", "Admin panels"],
    tips: [
      { title: "Keyboard shortcut", body: "Press Ctrl+B (or Cmd+B) to toggle the sidebar." },
      {
        title: "Submenus",
        body: "Use SidebarMenuSub and SidebarMenuSubButton for nested navigation.",
      },
    ],
    dependencies: [],
  },
  {
    id: "small",
    name: "Small",
    description:
      "A small text element for fine print, captions, and secondary labels with medium font weight.",
    category: "Typography",
    badges: [],
    props: [
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<Small>Terms and conditions apply.</Small>`,
    examples: [
      {
        title: "Legal fine print",
        description: "Small text for legal disclaimers.",
        code: `<Small>By signing up, you agree to our Terms of Service and Privacy Policy.</Small>`,
      },
      {
        title: "Input character count",
        description: "Character count below a textarea.",
        code: `<div className="space-y-2">
  <Textarea placeholder="Write a comment..." maxLength={500} />
  <Small>{comment.length}/500 characters</Small>
</div>`,
      },
      {
        title: "Image caption",
        description: "A caption below an image.",
        code: `<figure>
  <img src="/photo.jpg" alt="Sunset" className="rounded-lg" />
  <Small className="mt-1 block text-center">A beautiful sunset over the mountains</Small>
</figure>`,
      },
    ],
    useCases: ["Legal text", "Character counts", "Image captions"],
    tips: [{ title: "Semantic", body: "Renders as the semantic <small> HTML element." }],
    dependencies: [],
  },
  {
    id: "sonner",
    name: "Sonner",
    description:
      "A toaster component wrapping the Sonner library with automatic theme detection via next-themes.",
    category: "Feedback",
    badges: [],
    props: [
      {
        name: "theme",
        type: '"light" | "dark" | "system"',
        default: '"system"',
        description: "Toast theme.",
      },
      {
        name: "position",
        type: '"top-left" | "top-right" | "bottom-left" | "bottom-right" | "top-center" | "bottom-center"',
        default: '"bottom-right"',
        description: "Toast position.",
      },
      {
        name: "richColors",
        type: "boolean",
        default: "false",
        description: "Use rich colored toasts.",
      },
    ],
    usage: `<Toaster richColors />`,
    examples: [
      {
        title: "Basic setup",
        description: "Place Toaster in the root layout and use toast() anywhere.",
        code: `// Add to your root layout
<Toaster position="top-right" richColors />

// Then in any component
import { toast } from "sonner"
toast.success("Saved successfully!")`,
      },
      {
        title: "With actions",
        description: "Toast with an action button.",
        code: `toast("Message sent", {
  action: { label: "Undo", onClick: () => undo() },
})`,
      },
      {
        title: "Promise toast",
        description: "Loading toast for async operations.",
        code: `const promise = fetchData()
toast.promise(promise, {
  loading: "Loading...",
  success: "Data loaded!",
  error: "Error loading data",
})`,
      },
    ],
    useCases: ["Global toast notifications", "Success/error messages", "Async operation feedback"],
    tips: [
      {
        title: "Position",
        body: "Control placement via the position prop on the Toaster component.",
      },
    ],
    dependencies: ["sonner", "next-themes"],
  },
  {
    id: "stack",
    name: "Stack",
    description:
      "A flexbox layout component for stacking children vertically or horizontally with consistent gap.",
    category: "Layout",
    badges: [],
    props: [
      {
        name: "direction",
        type: '"vertical" | "horizontal"',
        default: '"vertical"',
        description: "Stack direction.",
      },
      {
        name: "gap",
        type: '"0" | "1" | "2" | "3" | "4" | "5" | "6" | "8" | "10"',
        default: '"4"',
        description: "Gap between children.",
      },
    ],
    usage: `<Stack gap="4">
  <div>Item 1</div>
  <div>Item 2</div>
</Stack>`,
    examples: [
      {
        title: "Form fields",
        description: "Vertically stacked form inputs.",
        code: `<Stack gap="4">
  <div className="space-y-2"><Label>Name</Label><Input /></div>
  <div className="space-y-2"><Label>Email</Label><Input type="email" /></div>
  <Button>Submit</Button>
</Stack>`,
      },
      {
        title: "Horizontal buttons",
        description: "Horizontally stacked action buttons.",
        code: `<Stack direction="horizontal" gap="2">
  <Button>Save</Button>
  <Button variant="outline">Cancel</Button>
  <Button variant="ghost">Delete</Button>
</Stack>`,
      },
      {
        title: "Card content",
        description: "Stacked content inside a card.",
        code: `<Card>
  <CardHeader><CardTitle>Profile</CardTitle></CardHeader>
  <CardContent>
    <Stack gap="3">
      <div className="flex items-center gap-3"><Avatar /><span>John Doe</span></div>
      <p className="text-sm text-muted-foreground">Senior Developer at Acme Corp</p>
      <div className="flex gap-1"><Badge>React</Badge><Badge>TypeScript</Badge></div>
    </Stack>
  </CardContent>
</Card>`,
      },
    ],
    useCases: ["Form layouts", "Button groups", "Card content"],
    tips: [
      {
        title: "Direction",
        body: "Use direction='horizontal' for inline layout, 'vertical' (default) for stacked.",
      },
    ],
    dependencies: [],
  },
  {
    id: "status-dot",
    name: "StatusDot",
    description:
      "A small colored dot indicator for online/offline/away/busy status with configurable size.",
    category: "Data Display",
    badges: [],
    props: [
      {
        name: "status",
        type: '"online" | "offline" | "away" | "busy"',
        default: "-",
        description: "Status state.",
      },
      { name: "size", type: "number", default: "8", description: "Dot diameter in pixels." },
    ],
    usage: `<StatusDot status="online" />`,
    examples: [
      {
        title: "User status",
        description: "Status dot next to a user avatar.",
        code: `<div className="relative inline-flex">
  <Avatar><AvatarImage src="/alice.png" /><AvatarFallback>AL</AvatarFallback></Avatar>
  <StatusDot status="online" size={10} className="absolute -bottom-0.5 -right-0.5 ring-2 ring-background" />
</div>`,
      },
      {
        title: "Status list",
        description: "A list of team members with status.",
        code: `<div className="space-y-2">
  {team.map((member) => (
    <div key={member.id} className="flex items-center gap-2">
      <StatusDot status={member.status} />
      <span className="text-sm">{member.name}</span>
    </div>
  ))}
</div>`,
      },
      {
        title: "Server status",
        description: "Monitoring dashboard with status dots.",
        code: `<div className="space-y-2">
  <div className="flex items-center gap-2"><StatusDot status="online" /><span className="text-sm">API Server</span></div>
  <div className="flex items-center gap-2"><StatusDot status="busy" /><span className="text-sm">Database</span></div>
  <div className="flex items-center gap-2"><StatusDot status="away" /><span className="text-sm">Cache Server</span></div>
  <div className="flex items-center gap-2"><StatusDot status="offline" /><span className="text-sm">Legacy Service</span></div>
</div>`,
      },
    ],
    useCases: ["User presence indicators", "Server monitoring", "Status lists"],
    tips: [
      {
        title: "Accessibility",
        body: "Includes an aria-label attribute matching the status value for screen readers.",
      },
    ],
    dependencies: [],
  },
  {
    id: "stepper",
    name: "Stepper",
    description:
      "A horizontal step indicator with numbered circles and connecting lines for multi-step flows.",
    category: "Navigation",
    badges: [],
    props: [
      {
        name: "steps",
        type: "StepperStep[]",
        default: "-",
        description: "Array of { label, description? } steps.",
      },
      {
        name: "currentStep",
        type: "number",
        default: "-",
        description: "Current active step index (0-based).",
      },
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<Stepper steps={[{ label: "Cart" }, { label: "Shipping" }, { label: "Payment" }]} currentStep={1} />`,
    examples: [
      {
        title: "Checkout stepper",
        description: "Horizontal step progress for a checkout flow.",
        code: `<Stepper
  steps={[
    { label: "Cart" },
    { label: "Shipping" },
    { label: "Payment" },
    { label: "Confirm" },
  ]}
  currentStep={1}
/>`,
      },
      {
        title: "Form wizard",
        description: "Stepper for a multi-step form.",
        code: `<div className="space-y-6">
  <Stepper steps={formSteps} currentStep={currentStep} />
  <div>{renderStep()}</div>
  <div className="flex justify-between">
    <Button variant="outline" onClick={prev} disabled={currentStep === 0}>Back</Button>
    <Button onClick={next}>{currentStep === formSteps.length - 1 ? "Finish" : "Next"}</Button>
  </div>
</div>`,
      },
      {
        title: "With descriptions",
        description: "Stepper with step descriptions.",
        code: `<Stepper
  steps={[
    { label: "Account", description: "Create your account" },
    { label: "Profile", description: "Set up your profile" },
    { label: "Done", description: "All set!" },
  ]}
  currentStep={0}
/>`,
      },
    ],
    useCases: ["Checkout flows", "Multi-step forms", "Setup wizards"],
    tips: [
      {
        title: "Step indexing",
        body: "currentStep is 0-based. Steps prior to current show a check icon.",
      },
    ],
    dependencies: [],
  },
  {
    id: "text",
    name: "Text",
    description:
      "A versatile text component with size, weight, and color variants, supporting multiple HTML tags.",
    category: "Typography",
    badges: [],
    props: [
      {
        name: "size",
        type: '"xs" | "sm" | "md" | "lg" | "xl" | "2xl"',
        default: '"md"',
        description: "Text size.",
      },
      {
        name: "weight",
        type: '"normal" | "medium" | "semibold" | "bold"',
        default: '"normal"',
        description: "Font weight.",
      },
      {
        name: "color",
        type: '"default" | "muted" | "primary" | "success" | "warning" | "danger"',
        default: '"default"',
        description: "Text color.",
      },
      {
        name: "as",
        type: '"p" | "span" | "div" | "label"',
        default: '"p"',
        description: "HTML tag to render.",
      },
    ],
    usage: `<Text size="md" weight="medium" color="muted">Hello World</Text>`,
    examples: [
      {
        title: "Paragraph text",
        description: "Standard body text.",
        code: `<Text>This is a standard paragraph of text for body content.</Text>`,
      },
      {
        title: "Colored text",
        description: "Text with semantic color.",
        code: `<Text color="success" weight="semibold">Transaction completed successfully</Text>`,
      },
      {
        title: "Span as label",
        description: "Text rendered as a span for inline use.",
        code: `<Text as="span" size="sm" color="muted">Posted 3 hours ago</Text>`,
      },
    ],
    useCases: ["Body text", "Labels", "Inline text styling"],
    tips: [
      {
        title: "Composition",
        body: "Combine Text with Muted, Lead, and Small for typographic hierarchy.",
      },
    ],
    dependencies: [],
  },
  {
    id: "timeline",
    name: "Timeline",
    description:
      "A vertical timeline component with dates, titles, and optional descriptions connected by a vertical line.",
    category: "Data Display",
    badges: [],
    props: [
      {
        name: "items",
        type: "TimelineItem[]",
        default: "-",
        description: "Array of { date, title, description? } items.",
      },
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<Timeline items={[
  { date: "2024-01-01", title: "Project started", description: "Initial planning phase" },
  { date: "2024-02-15", title: "Design completed" },
]} />`,
    examples: [
      {
        title: "Project history",
        description: "Timeline showing project milestones.",
        code: `<Timeline items={[
  { date: "Jan 2024", title: "Project Kickoff", description: "Initial team meeting and scope definition" },
  { date: "Mar 2024", title: "Design Phase", description: "UI/UX design and prototype reviews" },
  { date: "May 2024", title: "Development", description: "Core feature implementation" },
  { date: "Jul 2024", title: "Launch 🚀", description: "Production deployment" },
]} />`,
      },
      {
        title: "Order tracking",
        description: "Order status timeline.",
        code: `<Timeline items={[
  { date: "Dec 1", title: "Order Placed" },
  { date: "Dec 2", title: "Processing", description: "Payment verified" },
  { date: "Dec 3", title: "Shipped", description: "Tracking #1234567890" },
  { date: "Dec 5", title: "Delivered", description: "Package left at front door" },
]} />`,
      },
      {
        title: "Activity log",
        description: "System activity timeline.",
        code: `<Timeline items={activities.sort((a, b) => b.date - a.date)} />`,
      },
    ],
    useCases: ["Project milestones", "Order tracking", "Activity logs"],
    tips: [
      {
        title: "Date formatting",
        body: "Format dates client-side with date-fns before passing to Timeline.",
      },
    ],
    dependencies: [],
  },
  {
    id: "toast",
    name: "Toast",
    description:
      "A notification element displayed temporarily to provide feedback on user actions, with variants for default and destructive states.",
    category: "Feedback",
    badges: ["Radix"],
    props: [
      {
        name: "variant",
        type: '"default" | "destructive"',
        default: '"default"',
        description: "Visual variant.",
      },
      { name: "open", type: "boolean", default: "-", description: "Controlled open state." },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        default: "-",
        description: "Callback when open state changes.",
      },
    ],
    usage: `<Toast>
  <ToastTitle>Saved</ToastTitle>
  <ToastDescription>Your changes have been saved.</ToastDescription>
</Toast>`,
    examples: [
      {
        title: "Success notification",
        description: "A default toast for success feedback.",
        code: `<Toast>
  <ToastTitle>Success</ToastTitle>
  <ToastDescription>Your changes were saved successfully.</ToastDescription>
</Toast>`,
      },
      {
        title: "Error toast",
        description: "A destructive toast for errors.",
        code: `<Toast variant="destructive">
  <ToastTitle>Error</ToastTitle>
  <ToastDescription>Something went wrong. Please try again.</ToastDescription>
</Toast>`,
      },
      {
        title: "With action",
        description: "Toast with an action button.",
        code: `<Toast>
  <ToastTitle>Message sent</ToastTitle>
  <ToastAction altText="Undo" onClick={undo}>Undo</ToastAction>
</Toast>`,
      },
    ],
    useCases: ["Success notifications", "Error alerts", "Action feedback"],
    tips: [
      {
        title: "Use with Toaster",
        body: "Use the Toaster component with useToast hook to manage toast state globally.",
      },
    ],
    dependencies: ["@radix-ui/react-toast"],
  },
  {
    id: "toaster",
    name: "Toaster",
    description:
      "A toast container that renders active toasts from the useToast hook with automatic viewport positioning.",
    category: "Feedback",
    badges: [],
    props: [
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<Toaster />`,
    examples: [
      {
        title: "Root layout setup",
        description: "Place Toaster in the root layout.",
        code: `// In your root layout
<html>
  <body>
    {children}
    <Toaster />
  </body>
</html>

// Then in any component
const { toast } = useToast()
toast({ title: "Success", description: "Changes saved." })`,
      },
      {
        title: "Destructive toast",
        description: "Triggering a destructive toast.",
        code: `toast({
  variant: "destructive",
  title: "Error",
  description: "Failed to save changes.",
})`,
      },
      {
        title: "With action",
        description: "Toast with an undo action.",
        code: `toast({
  title: "Item deleted",
  description: "The item has been moved to trash.",
  action: { altText: "Undo", onClick: undoDelete, label: "Undo" },
})`,
      },
    ],
    useCases: ["Global toast management", "Form submission feedback", "Action confirmations"],
    tips: [
      {
        title: "Position",
        body: "The viewport is fixed to the top on mobile and bottom-right on desktop.",
      },
    ],
    dependencies: [],
  },
  {
    id: "toggle",
    name: "Toggle",
    description:
      "A two-state button that toggles between pressed and unpressed, commonly used for toolbars and feature flags.",
    category: "Forms",
    badges: ["Radix"],
    props: [
      {
        name: "variant",
        type: '"default" | "outline"',
        default: '"default"',
        description: "Toggle variant.",
      },
      {
        name: "size",
        type: '"default" | "sm" | "lg"',
        default: '"default"',
        description: "Button size.",
      },
      { name: "pressed", type: "boolean", default: "-", description: "Controlled pressed state." },
      {
        name: "onPressedChange",
        type: "(pressed: boolean) => void",
        default: "-",
        description: "Callback when pressed state changes.",
      },
    ],
    usage: `<Toggle aria-label="Toggle bold"><Bold /></Toggle>`,
    examples: [
      {
        title: "Formatting toolbar",
        description: "Toggle buttons for text formatting.",
        code: `<div className="flex items-center gap-1 rounded-lg border p-1">
  <Toggle aria-label="Bold"><Bold className="size-4" /></Toggle>
  <Toggle aria-label="Italic"><Italic className="size-4" /></Toggle>
  <Toggle aria-label="Underline"><Underline className="size-4" /></Toggle>
</div>`,
      },
      {
        title: "Outline variant",
        description: "Toggle with outline styling.",
        code: `<Toggle variant="outline" aria-label="Favorite">
  <Heart className="size-4" />
</Toggle>`,
      },
      {
        title: "With text label",
        description: "Toggle with visible text label.",
        code: `<Toggle aria-label="Dark mode" className="gap-2">
  <Moon className="size-4" /> Dark Mode
</Toggle>`,
      },
    ],
    useCases: ["Rich text toolbars", "Feature toggles", "View mode switchers"],
    tips: [{ title: "Accessibility", body: "Always provide aria-label for icon-only toggles." }],
    dependencies: ["@radix-ui/react-toggle"],
  },
  {
    id: "toggle-group",
    name: "ToggleGroup",
    description:
      "A group of toggle buttons where one or multiple options can be selected at a time.",
    category: "Forms",
    badges: ["Radix"],
    props: [
      {
        name: "type",
        type: '"single" | "multiple"',
        default: "single",
        description: "Selection mode.",
      },
      {
        name: "value",
        type: "string | string[]",
        default: "-",
        description: "Controlled selected value(s).",
      },
      {
        name: "onValueChange",
        type: "(value) => void",
        default: "-",
        description: "Callback when selection changes.",
      },
      {
        name: "variant",
        type: '"default" | "outline"',
        default: '"default"',
        description: "Toggle variant.",
      },
      {
        name: "size",
        type: '"default" | "sm" | "lg"',
        default: '"default"',
        description: "Toggle size.",
      },
    ],
    usage: `<ToggleGroup type="single" defaultValue="bold">
  <ToggleGroupItem value="bold"><Bold /></ToggleGroupItem>
  <ToggleGroupItem value="italic"><Italic /></ToggleGroupItem>
</ToggleGroup>`,
    examples: [
      {
        title: "Text alignment",
        description: "Single-select toggle group for alignment.",
        code: `<ToggleGroup type="single" defaultValue="left">
  <ToggleGroupItem value="left" aria-label="Left align"><AlignLeft className="size-4" /></ToggleGroupItem>
  <ToggleGroupItem value="center" aria-label="Center align"><AlignCenter className="size-4" /></ToggleGroupItem>
  <ToggleGroupItem value="right" aria-label="Right align"><AlignRight className="size-4" /></ToggleGroupItem>
</ToggleGroup>`,
      },
      {
        title: "Multi-select filters",
        description: "Multiple-select toggle group for filtering.",
        code: `<ToggleGroup type="multiple" value={filters} onValueChange={setFilters} variant="outline" size="sm">
  <ToggleGroupItem value="all">All</ToggleGroupItem>
  <ToggleGroupItem value="active">Active</ToggleGroupItem>
  <ToggleGroupItem value="draft">Draft</ToggleGroupItem>
  <ToggleGroupItem value="archived">Archived</ToggleGroupItem>
</ToggleGroup>`,
      },
      {
        title: "Size variant",
        description: "Small toggle group for compact spaces.",
        code: `<ToggleGroup type="single" defaultValue="day" size="sm">
  <ToggleGroupItem value="day">Day</ToggleGroupItem>
  <ToggleGroupItem value="week">Week</ToggleGroupItem>
  <ToggleGroupItem value="month">Month</ToggleGroupItem>
</ToggleGroup>`,
      },
    ],
    useCases: ["Text formatting toolbars", "Filter groups", "View mode selectors"],
    tips: [
      {
        title: "Single vs Multiple",
        body: "Use type='single' for mutually exclusive options, 'multiple' for toggles that can be combined.",
      },
    ],
    dependencies: ["@radix-ui/react-toggle-group"],
  },
  {
    id: "tree-view",
    name: "TreeView",
    description:
      "A hierarchical tree view component with expandable/collapsible nodes, custom icons, and selection callbacks.",
    category: "Navigation",
    badges: [],
    props: [
      {
        name: "nodes",
        type: "TreeNode[]",
        default: "-",
        description: "Array of { id, label, icon?, children? } nodes.",
      },
      {
        name: "onSelect",
        type: "(node: TreeNode) => void",
        default: "-",
        description: "Callback when a node is clicked.",
      },
      { name: "className", type: "string", default: "-", description: "Additional CSS classes." },
    ],
    usage: `<TreeView nodes={[
  { id: "1", label: "src", children: [{ id: "2", label: "index.ts" }] },
]} />`,
    examples: [
      {
        title: "File explorer",
        description: "A tree view for browsing files.",
        code: `<TreeView
  nodes={[
    { id: "src", label: "src", icon: Folder, children: [
      { id: "components", label: "components", icon: Folder, children: [
        { id: "button", label: "button.tsx", icon: File },
        { id: "card", label: "card.tsx", icon: File },
      ]},
      { id: "lib", label: "lib", icon: Folder, children: [
        { id: "utils", label: "utils.ts", icon: File },
      ]},
    ]},
    { id: "public", label: "public", icon: Folder },
  ]}
  onSelect={(node) => console.log("Selected:", node.label)}
/>`,
      },
      {
        title: "Navigation menu",
        description: "A tree view for sidebar navigation.",
        code: `<TreeView nodes={navItems} onSelect={(node) => router.push(node.id)} />`,
      },
      {
        title: "Category browser",
        description: "Product category hierarchy.",
        code: `<TreeView
  nodes={categories}
  onSelect={(node) => setSelectedCategory(node.id)}
  className="max-w-xs"
/>`,
      },
    ],
    useCases: ["File explorers", "Sidebar navigation", "Category trees"],
    tips: [
      {
        title: "Custom icons",
        body: "Pass icon (ComponentType) in TreeNode to override default Folder/File icons.",
      },
    ],
    dependencies: [],
  },
]

export const categoryGroups = [
  {
    name: "Layout",
    icon: "LayoutDashboard",
    components: componentRegistry.filter((c) => c.category === "Layout"),
  },
  {
    name: "Forms",
    icon: "FileInput",
    components: componentRegistry.filter((c) => c.category === "Forms"),
  },
  {
    name: "Data Display",
    icon: "Table",
    components: componentRegistry.filter((c) => c.category === "Data Display"),
  },
  {
    name: "Feedback",
    icon: "Bell",
    components: componentRegistry.filter((c) => c.category === "Feedback"),
  },
  {
    name: "Overlay",
    icon: "Sparkles",
    components: componentRegistry.filter((c) => c.category === "Overlay"),
  },
]

export function getComponentsByCategory() {
  const map: Record<string, ComponentEntry[]> = {}
  for (const comp of componentRegistry) {
    if (!map[comp.category]) map[comp.category] = []
    map[comp.category].push(comp)
  }
  return map
}

export function getComponentById(id: string): ComponentEntry | undefined {
  return componentRegistry.find((c) => c.id === id)
}
