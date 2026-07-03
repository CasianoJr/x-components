export interface ComponentProp {
  name: string
  type: string
  default: string
  description: string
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
  usage: string
  examples: RealWorldExample[]
  useCases: string[]
  tips: Tip[]
  dependencies: string[]
}

export const componentRegistry: ComponentEntry[] = [
  {
    id: "accordion",
    name: "Accordion",
    description: "A vertically stacked set of interactive headings that each reveal an associated section of content.",
    category: "Layout",
    badges: ["Radix"],
    props: [
      { name: "type", type: '"single" | "multiple"', default: '"multiple"', description: "Whether one or multiple items can be open at once." },
      { name: "collapsible", type: "boolean", default: "true", description: "Whether an accordion item can be collapsed after opening." },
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
    tips: [{ title: "Nested accordions", body: "Avoid nesting accordions for accessibility reasons. Use tree or tabs instead." }],
    dependencies: ["@radix-ui/react-accordion"],
  },
  {
    id: "alert",
    name: "Alert",
    description: "Displays a callout for user attention with optional icon, title, and description.",
    category: "Feedback",
    badges: [],
    props: [
      { name: "variant", type: '"default" | "destructive"', default: '"default"', description: "Visual variant of the alert." },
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
    tips: [{ title: "Dismissible alerts", body: "Use the AlertDialog component for dismissible alerts instead." }],
    dependencies: [],
  },
  {
    id: "avatar",
    name: "Avatar",
    description: "An image element with a fallback for displaying the user's profile picture or initials.",
    category: "Data Display",
    badges: ["Radix"],
    props: [
      { name: "src", type: "string", default: "-", description: "Image source URL." },
      { name: "alt", type: "string", default: '""', description: "Alt text for the image." },
      { name: "fallback", type: "ReactNode", default: "-", description: "Fallback content when image fails to load." },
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
    tips: [{ title: "Size", body: "Control size via className or wrap in a container with fixed dimensions." }],
    dependencies: ["@radix-ui/react-avatar"],
  },
  {
    id: "badge",
    name: "Badge",
    description: "A small label for statuses, categories, or counts.",
    category: "Data Display",
    badges: [],
    props: [
      { name: "variant", type: '"default" | "secondary" | "destructive" | "outline"', default: '"default"', description: "Visual variant." },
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
    tips: [{ title: "Clickable badges", body: "Wrap the badge in a button or link to make it interactive." }],
    dependencies: [],
  },
  {
    id: "button",
    name: "Button",
    description: "A styled button component with multiple variants and sizes, supporting asChild for polymorphic rendering.",
    category: "Forms",
    badges: ["Radix Slot"],
    props: [
      { name: "variant", type: '"default" | "destructive" | "outline" | "secondary" | "ghost" | "link"', default: '"default"', description: "Visual variant." },
      { name: "size", type: '"default" | "sm" | "lg" | "icon"', default: '"default"', description: "Button size." },
      { name: "asChild", type: "boolean", default: "false", description: "Merge props onto the child element." },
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
    tips: [{ title: "As Child", body: "Use asChild to render the button as a different element like Link." }],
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
    tips: [{ title: "Composition", body: "Use CardHeader, CardContent, and CardFooter for structured layouts." }],
    dependencies: [],
  },
  {
    id: "checkbox",
    name: "Checkbox",
    description: "A control that allows the user to toggle between checked and unchecked states.",
    category: "Forms",
    badges: ["Radix"],
    props: [
      { name: "checked", type: "boolean", default: "false", description: "Controlled checked state." },
      { name: "onCheckedChange", type: "(checked: boolean) => void", default: "-", description: "Callback when checked state changes." },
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
        description: "Parent checkbox with indeterminate state when children are partially checked.",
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
    tips: [{ title: "Indeterminate", body: "Set checked to 'indeterminate' for partial selection in tree views." }],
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
      { name: "onOpenChange", type: "(open: boolean) => void", default: "-", description: "Callback when open state changes." },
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
    tips: [{ title: "Animation", body: "Wrap CollapsibleContent with AnimatePresence for smooth transitions." }],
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
      { name: "onOpenChange", type: "(open: boolean) => void", default: "-", description: "Callback when open state changes." },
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
    tips: [{ title: "Accessibility", body: "Ensure focus is trapped inside the dialog and can be closed with Escape." }],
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
      { name: "onOpenChange", type: "(open: boolean) => void", default: "-", description: "Callback when open state changes." },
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
      { name: "schema", type: "ZodSchema", default: "-", description: "Zod schema for validation." },
      { name: "onSubmit", type: "(values) => void", default: "-", description: "Submit handler with validated values." },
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
    tips: [{ title: "Validation", body: "Use Zod schemas for type-safe validation with descriptive error messages." }],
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
    tips: [{ title: "File input", body: "Use type='file' for file uploads. Pair with FileUpload component for better UX." }],
    dependencies: [],
  },
  {
    id: "label",
    name: "Label",
    description: "A form label element that associates with form controls via htmlFor or radix id.",
    category: "Forms",
    badges: ["Radix"],
    props: [
      { name: "htmlFor", type: "string", default: "-", description: "ID of the associated form control." },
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
    tips: [{ title: "Clickable", body: "Clicking the label focuses the associated input automatically." }],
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
      { name: "onOpenChange", type: "(open: boolean) => void", default: "-", description: "Callback when open state changes." },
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
    tips: [{ title: "Indeterminate", body: "Omit the value prop for an indeterminate loading animation." }],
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
      { name: "onValueChange", type: "(value: string) => void", default: "-", description: "Callback when selection changes." },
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
    tips: [{ title: "Orientation", body: "Use flex layout to arrange items horizontally or vertically." }],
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
    tips: [{ title: "Height", body: "Always set a fixed or max height on ScrollArea for the scrollbar to appear." }],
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
      { name: "onValueChange", type: "(value: string) => void", default: "-", description: "Callback when selection changes." },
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
    tips: [{ title: "Searchable", body: "Use Combobox component for searchable select functionality." }],
    dependencies: ["@radix-ui/react-select"],
  },
  {
    id: "separator",
    name: "Separator",
    description: "A horizontal or vertical visual divider between sections.",
    category: "Layout",
    badges: ["Radix"],
    props: [
      { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Separator orientation." },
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
    tips: [{ title: "Decorative", body: "Separator is purely visual and does not affect layout semantics." }],
    dependencies: ["@radix-ui/react-separator"],
  },
  {
    id: "skeleton",
    name: "Skeleton",
    description: "A loading placeholder that mimics the shape of content before it loads.",
    category: "Feedback",
    badges: [],
    props: [
      { name: "className", type: "string", default: "-", description: "Additional CSS classes for shape." },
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
    tips: [{ title: "Animation", body: "Skeleton automatically includes a shimmer animation effect." }],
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
      { name: "onValueChange", type: "(value: number[]) => void", default: "-", description: "Callback when value changes." },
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
    tips: [{ title: "Range slider", body: "Provide two initial values for a range slider that selects a range." }],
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
      { name: "onCheckedChange", type: "(checked: boolean) => void", default: "-", description: "Callback when checked state changes." },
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
    tips: [{ title: "Responsive", body: "Wrap in a container with overflow-x for horizontal scroll on mobile." }],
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
      { name: "onValueChange", type: "(value: string) => void", default: "-", description: "Callback when tab changes." },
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
    tips: [{ title: "Keyboard", body: "Arrow keys navigate between tabs when a tab trigger is focused." }],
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
    tips: [{ title: "Resize", body: "Control resizing via CSS with resize-none, resize-y, or resize-both." }],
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
      { name: "delayDuration", type: "number", default: "700", description: "Delay in ms before tooltip appears." },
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
    tips: [{ title: "Delay", body: "Adjust delayDuration to control how quickly the tooltip appears." }],
    dependencies: ["@radix-ui/react-tooltip"],
  },
]

export const categoryGroups = [
  { name: "Layout", icon: "LayoutDashboard", components: componentRegistry.filter((c) => c.category === "Layout") },
  { name: "Forms", icon: "FileInput", components: componentRegistry.filter((c) => c.category === "Forms") },
  { name: "Data Display", icon: "Table", components: componentRegistry.filter((c) => c.category === "Data Display") },
  { name: "Feedback", icon: "Bell", components: componentRegistry.filter((c) => c.category === "Feedback") },
  { name: "Overlay", icon: "Sparkles", components: componentRegistry.filter((c) => c.category === "Overlay") },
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
