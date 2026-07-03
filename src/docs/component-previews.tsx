"use client"

import { useState } from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { ChevronDown, Search, Bell, HelpCircle } from "lucide-react"

type PreviewFn = () => React.ReactNode

export const componentPreviews: Record<string, PreviewFn[]> = {
  accordion: [
    () => (
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="faq-1">
          <AccordionTrigger>What is x-components?</AccordionTrigger>
          <AccordionContent>A React component library with 175+ components.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="faq-2">
          <AccordionTrigger>How do I install it?</AccordionTrigger>
          <AccordionContent>Run npm install x-components.</AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
    () => (
      <Accordion type="multiple" defaultValue={["notifications"]} className="w-full">
        <AccordionItem value="notifications">
          <AccordionTrigger>Notifications</AccordionTrigger>
          <AccordionContent>Configure email and push notification preferences.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="privacy">
          <AccordionTrigger>Privacy</AccordionTrigger>
          <AccordionContent>Manage your data sharing settings.</AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
    () => {
      const [value, setValue] = useState("item-1")
      return (
        <Accordion value={value} onValueChange={setValue} type="single" className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger>First Section</AccordionTrigger>
            <AccordionContent>Content A</AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Second Section</AccordionTrigger>
            <AccordionContent>Content B</AccordionContent>
          </AccordionItem>
        </Accordion>
      )
    },
  ],

  alert: [
    () => (
      <Alert variant="default">
        <AlertTitle>Heads up!</AlertTitle>
        <AlertDescription>Your account has been updated successfully.</AlertDescription>
      </Alert>
    ),
    () => (
      <Alert variant="destructive">
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>Something went wrong. Please try again later.</AlertDescription>
      </Alert>
    ),
    () => (
      <div className="space-y-2">
        <Alert variant="destructive">
          <AlertTitle>Invalid email</AlertTitle>
          <AlertDescription>Please enter a valid email address.</AlertDescription>
        </Alert>
      </div>
    ),
  ],

  avatar: [
    () => (
      <Avatar>
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
    ),
    () => (
      <div className="flex -space-x-2">
        <Avatar className="border-2 border-background">
          <AvatarImage src="https://github.com/shadcn.png" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <Avatar className="border-2 border-background">
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
        <Avatar className="border-2 border-background">
          <AvatarFallback>AK</AvatarFallback>
        </Avatar>
      </div>
    ),
    () => (
      <div className="flex items-center gap-3">
        <Avatar className="size-8">
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm font-medium">User Name</p>
          <p className="text-xs text-muted-foreground">user@example.com</p>
        </div>
      </div>
    ),
  ],

  badge: [
    () => (
      <div className="flex gap-2">
        <Badge>Active</Badge>
        <Badge variant="secondary">Pending</Badge>
        <Badge variant="destructive">Inactive</Badge>
      </div>
    ),
    () => (
      <div className="flex flex-wrap gap-1">
        <Badge variant="outline">React</Badge>
        <Badge variant="outline">TypeScript</Badge>
        <Badge variant="outline">Tailwind</Badge>
      </div>
    ),
    () => (
      <Button variant="ghost" size="icon" className="relative">
        <Bell className="size-5" />
        <Badge className="absolute -right-1 -top-1 size-4 p-0 text-[10px]">3</Badge>
      </Button>
    ),
  ],

  button: [
    () => (
      <div className="flex gap-3">
        <Button variant="outline">Cancel</Button>
        <Button>Save Changes</Button>
      </div>
    ),
    () => (
      <div className="flex gap-2">
        <Button variant="ghost" size="icon">
          <Search className="size-4" />
        </Button>
        <Button variant="ghost" size="icon">
          <Bell className="size-4" />
        </Button>
      </div>
    ),
    () => (
      <Button variant="link" className="h-auto p-0">
        Go to Dashboard
      </Button>
    ),
  ],

  card: [
    () => (
      <Card className="w-64">
        <CardHeader>
          <CardTitle className="text-base">Wireless Headphones</CardTitle>
          <CardDescription>Noise-canceling Bluetooth</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-lg font-bold">$79.99</p>
        </CardContent>
        <CardFooter>
          <Button className="w-full">Add to Cart</Button>
        </CardFooter>
      </Card>
    ),
    () => (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">$45,231.89</div>
          <p className="text-xs text-muted-foreground">+20.1% from last month</p>
        </CardContent>
      </Card>
    ),
    () => (
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Profile</CardTitle>
          <CardDescription>Manage your public profile</CardDescription>
        </CardHeader>
        <CardContent>
          <Input placeholder="Display name" />
        </CardContent>
      </Card>
    ),
  ],

  checkbox: [
    () => (
      <div className="flex items-center gap-2">
        <Checkbox id="terms" />
        <Label htmlFor="terms">I agree to the terms</Label>
      </div>
    ),
    () => (
      <div className="space-y-2">
        {["Electronics", "Clothing", "Books"].map((cat) => (
          <label key={cat} className="flex items-center gap-2 text-sm">
            <Checkbox /> {cat}
          </label>
        ))}
      </div>
    ),
    () => {
      const [checked, setChecked] = useState([false, false])
      const all = checked.every(Boolean)
      const indet = checked.some(Boolean) && !all
      return (
        <div className="space-y-1">
          <label className="flex items-center gap-2 text-sm">
            <Checkbox
              checked={all || (indet ? "indeterminate" : false)}
              onCheckedChange={(v) => setChecked([!!v, !!v])}
            />
            <span className="font-medium">All items</span>
          </label>
          {["Item A", "Item B"].map((item, i) => (
            <label key={item} className="ml-6 flex items-center gap-2 text-sm">
              <Checkbox
                checked={checked[i]}
                onCheckedChange={(v) => {
                  const n = [...checked]
                  n[i] = !!v
                  setChecked(n)
                }}
              />
              {item}
            </label>
          ))}
        </div>
      )
    },
  ],

  collapsible: [
    () => (
      <Collapsible className="w-full">
        <CollapsibleTrigger className="flex w-full items-center justify-between rounded-lg border p-3 text-sm">
          <span>How do I reset my password?</span>
          <ChevronDown className="size-4" />
        </CollapsibleTrigger>
        <CollapsibleContent className="p-3 text-sm text-muted-foreground">
          Go to Settings &gt; Security &gt; Reset Password.
        </CollapsibleContent>
      </Collapsible>
    ),
    () => (
      <div className="space-y-2">
        <Collapsible defaultOpen className="w-full">
          <CollapsibleTrigger className="flex w-full items-center justify-between text-sm font-medium">
            Price Range <ChevronDown className="size-4" />
          </CollapsibleTrigger>
          <CollapsibleContent className="pt-2">
            <Slider defaultValue={[50]} max={200} />
          </CollapsibleContent>
        </Collapsible>
      </div>
    ),
    () => (
      <Collapsible className="w-full">
        <CollapsibleTrigger className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-accent">
          Projects <ChevronDown className="ml-auto size-4" />
        </CollapsibleTrigger>
        <CollapsibleContent className="ml-4 space-y-1">
          <div className="rounded-md px-3 py-1.5 text-sm hover:bg-accent">Project Alpha</div>
          <div className="rounded-md px-3 py-1.5 text-sm hover:bg-accent">Project Beta</div>
        </CollapsibleContent>
      </Collapsible>
    ),
  ],

  dialog: [
    () => (
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="destructive" size="sm">
            Delete
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you sure?</DialogTitle>
            <DialogDescription>This action cannot be undone.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline">Cancel</Button>
            <Button variant="destructive">Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    ),
    () => (
      <Dialog>
        <DialogTrigger asChild>
          <Button size="sm">Sign In</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Sign In</DialogTitle>
            <DialogDescription>Enter your credentials.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Input placeholder="Email" />
            <Input placeholder="Password" type="password" />
            <Button className="w-full">Sign In</Button>
          </div>
        </DialogContent>
      </Dialog>
    ),
    () => {
      const [open, setOpen] = useState(false)
      return (
        <div>
          <Button size="sm" onClick={() => setOpen(true)}>
            Open Modal
          </Button>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Controlled Dialog</DialogTitle>
              </DialogHeader>
              <p className="text-sm text-muted-foreground">This dialog is controlled via state.</p>
            </DialogContent>
          </Dialog>
        </div>
      )
    },
  ],

  "dropdown-menu": [
    () => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm">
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
      </DropdownMenu>
    ),
    () => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon">
            <Search className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>Edit</DropdownMenuItem>
          <DropdownMenuItem>Duplicate</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
    () => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm">
            Share
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Copy Link</DropdownMenuItem>
          <DropdownMenuItem>Email</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Manage Access</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  ],

  input: [
    () => (
      <div className="space-y-2">
        <Label htmlFor="name">Full Name</Label>
        <Input id="name" placeholder="Enter your name" />
      </div>
    ),
    () => (
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search..." className="pl-9" />
      </div>
    ),
    () => (
      <div className="space-y-2">
        <Label htmlFor="resume">Upload Resume</Label>
        <Input id="resume" type="file" accept=".pdf,.docx" />
      </div>
    ),
  ],

  label: [
    () => (
      <div className="grid gap-2">
        <Label htmlFor="email">Email Address</Label>
        <Input id="email" type="email" placeholder="you@example.com" />
      </div>
    ),
    () => (
      <div className="flex items-center gap-2">
        <Checkbox id="newsletter" />
        <Label htmlFor="newsletter">Subscribe to newsletter</Label>
      </div>
    ),
    () => (
      <RadioGroup defaultValue="monthly">
        <div className="flex items-center gap-2">
          <RadioGroupItem value="monthly" id="monthly" />
          <Label htmlFor="monthly">Monthly ($9.99/mo)</Label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem value="yearly" id="yearly" />
          <Label htmlFor="yearly">Yearly ($99.99/yr)</Label>
        </div>
      </RadioGroup>
    ),
  ],

  popover: [
    () => (
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="ghost" size="icon">
            <HelpCircle className="size-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent side="right" className="w-64 text-sm">
          <p className="font-medium">API Key</p>
          <p className="text-muted-foreground">Your API key is used to authenticate requests.</p>
        </PopoverContent>
      </Popover>
    ),
    () => (
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" size="sm">
            Pick a date
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-4 text-sm">Calendar would render here</PopoverContent>
      </Popover>
    ),
    () => (
      <Popover>
        <PopoverTrigger asChild>
          <Button size="sm">Add Member</Button>
        </PopoverTrigger>
        <PopoverContent className="w-72">
          <div className="grid gap-3">
            <h4 className="text-sm font-medium">Invite Member</h4>
            <Input placeholder="Email address" />
            <Button size="sm">Send Invite</Button>
          </div>
        </PopoverContent>
      </Popover>
    ),
  ],

  progress: [
    () => (
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span>Uploading...</span>
          <span>60%</span>
        </div>
        <Progress value={60} />
      </div>
    ),
    () => (
      <div className="space-y-2">
        <Progress value={75} />
        <p className="text-center text-sm text-muted-foreground">Step 3 of 4</p>
      </div>
    ),
    () => (
      <div className="space-y-3">
        <Progress />
        <p className="text-center text-sm text-muted-foreground">Processing your request...</p>
      </div>
    ),
  ],

  "radio-group": [
    () => (
      <RadioGroup defaultValue="card">
        <div className="flex items-center gap-2 text-sm">
          <RadioGroupItem value="card" id="card" />
          <Label htmlFor="card">Credit Card</Label>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <RadioGroupItem value="paypal" id="paypal" />
          <Label htmlFor="paypal">PayPal</Label>
        </div>
      </RadioGroup>
    ),
    () => (
      <RadioGroup defaultValue="system">
        <div className="flex items-center gap-2 text-sm">
          <RadioGroupItem value="light" id="r-light" />
          <Label htmlFor="r-light">Light</Label>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <RadioGroupItem value="dark" id="r-dark" />
          <Label htmlFor="r-dark">Dark</Label>
        </div>
      </RadioGroup>
    ),
    () => (
      <div className="space-y-2">
        <p className="text-sm font-medium">What is React?</p>
        <RadioGroup defaultValue="lib">
          <div className="flex items-center gap-2 rounded-lg border p-2 text-sm">
            <RadioGroupItem value="lib" id="lib" />
            <Label htmlFor="lib">A library</Label>
          </div>
          <div className="flex items-center gap-2 rounded-lg border p-2 text-sm">
            <RadioGroupItem value="framework" id="framework" />
            <Label htmlFor="framework">A framework</Label>
          </div>
        </RadioGroup>
      </div>
    ),
  ],

  "scroll-area": [
    () => (
      <ScrollArea className="h-24 w-64 rounded-lg border p-2">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="py-1 text-sm">
            Message {i}
          </div>
        ))}
      </ScrollArea>
    ),
    () => (
      <ScrollArea className="h-24 w-64 rounded-lg border">
        <pre className="p-3 text-xs">
          Line 1: const x = 1{"\n"}Line 2: const y = 2{"\n"}Line 3: const z = 3{"\n"}Line 4:
          console.log(x){"\n"}Line 5: console.log(y)
        </pre>
      </ScrollArea>
    ),
    () => (
      <ScrollArea className="h-24 rounded-lg border p-2 text-sm">
        {["Dashboard", "Settings", "Profile", "Analytics", "Reports", "Billing"].map((item) => (
          <div key={item} className="rounded-md px-3 py-1.5 hover:bg-accent">
            {item}
          </div>
        ))}
      </ScrollArea>
    ),
  ],

  select: [
    () => (
      <Select>
        <SelectTrigger className="w-48">
          <SelectValue placeholder="Select a country" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="us">United States</SelectItem>
          <SelectItem value="ca">Canada</SelectItem>
          <SelectItem value="uk">United Kingdom</SelectItem>
        </SelectContent>
      </Select>
    ),
    () => (
      <div className="flex items-center gap-2">
        <Label className="text-sm">Sort by</Label>
        <Select defaultValue="name">
          <SelectTrigger className="w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name">Name</SelectItem>
            <SelectItem value="date">Date</SelectItem>
            <SelectItem value="price">Price</SelectItem>
          </SelectContent>
        </Select>
      </div>
    ),
    () => (
      <Select>
        <SelectTrigger className="w-48">
          <SelectValue placeholder="Select a role" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="admin">Admin</SelectItem>
          <SelectItem value="editor">Editor</SelectItem>
          <SelectItem value="viewer">Viewer</SelectItem>
        </SelectContent>
      </Select>
    ),
  ],

  separator: [
    () => (
      <div className="space-y-2">
        <p className="text-sm font-medium">Profile</p>
        <p className="text-xs text-muted-foreground">Manage settings.</p>
        <Separator />
        <p className="text-sm font-medium">Notifications</p>
        <p className="text-xs text-muted-foreground">Configure preferences.</p>
      </div>
    ),
    () => (
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="size-7">
          <Search className="size-3.5" />
        </Button>
        <Button variant="ghost" size="icon" className="size-7">
          <Bell className="size-3.5" />
        </Button>
        <Separator orientation="vertical" className="h-5" />
        <Button variant="ghost" size="icon" className="size-7">
          <Search className="size-3.5" />
        </Button>
      </div>
    ),
    () => (
      <div className="space-y-2 text-sm">
        <Input placeholder="First name" />
        <Input placeholder="Last name" />
        <Separator />
        <Input placeholder="Card number" />
      </div>
    ),
  ],

  skeleton: [
    () => (
      <div className="space-y-3 rounded-lg border p-4">
        <Skeleton className="h-32 w-full rounded-lg" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
        <Skeleton className="h-8 w-full" />
      </div>
    ),
    () => (
      <div className="space-y-3">
        <Skeleton className="h-5 w-2/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    ),
    () => (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-3">
            <Skeleton className="size-8 rounded-full" />
            <div className="flex-1 space-y-1">
              <Skeleton className="h-3 w-1/4" />
              <Skeleton className="h-2 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    ),
  ],

  slider: [
    () => (
      <div className="flex items-center gap-3">
        <span className="text-xs text-muted-foreground">0</span>
        <Slider defaultValue={[50]} max={100} className="flex-1" />
        <span className="text-xs text-muted-foreground">100</span>
      </div>
    ),
    () => (
      <div className="space-y-3">
        <span className="text-sm">Price Range: $0 — $500</span>
        <Slider defaultValue={[100, 400]} min={0} max={500} step={10} />
      </div>
    ),
    () => (
      <div className="flex items-center gap-3">
        <span className="text-xs">🌙</span>
        <Slider defaultValue={[100]} min={0} max={200} className="flex-1" />
        <span className="text-xs">☀️</span>
      </div>
    ),
  ],

  switch: [
    () => (
      <div className="flex items-center justify-between rounded-lg border p-3">
        <div>
          <p className="text-sm font-medium">Dark Mode</p>
          <p className="text-xs text-muted-foreground">Toggle theme</p>
        </div>
        <Switch />
      </div>
    ),
    () => (
      <div className="space-y-3">
        {["Email", "Push", "SMS"].map((type) => (
          <div key={type} className="flex items-center justify-between">
            <Label htmlFor={`s-${type}`} className="text-sm">
              {type} Notifications
            </Label>
            <Switch id={`s-${type}`} />
          </div>
        ))}
      </div>
    ),
    () => (
      <div className="flex items-center justify-between rounded-lg border p-3">
        <div>
          <p className="text-sm font-medium">Beta Features</p>
          <p className="text-xs text-muted-foreground">Access upcoming features</p>
        </div>
        <Switch disabled />
      </div>
    ),
  ],

  table: [
    () => (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-medium">John</TableCell>
            <TableCell>john@example.com</TableCell>
            <TableCell>Admin</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">Jane</TableCell>
            <TableCell>jane@example.com</TableCell>
            <TableCell>Editor</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">Bob</TableCell>
            <TableCell>bob@example.com</TableCell>
            <TableCell>Viewer</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    ),
    () => (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Product</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Stock</TableHead>
            <TableHead className="w-10" />
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Widget</TableCell>
            <TableCell>$19.99</TableCell>
            <TableCell>42</TableCell>
            <TableCell>
              <Button variant="ghost" size="icon" className="size-6">
                <Search className="size-3" />
              </Button>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Gadget</TableCell>
            <TableCell>$29.99</TableCell>
            <TableCell>18</TableCell>
            <TableCell>
              <Button variant="ghost" size="icon" className="size-6">
                <Search className="size-3" />
              </Button>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    ),
    () => (
      <Table>
        <TableHeader>
          <TableRow>
            {["Name", "Value"].map((h) => (
              <TableHead key={h} className="cursor-pointer">
                {h}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Alpha</TableCell>
            <TableCell>100</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Beta</TableCell>
            <TableCell>200</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    ),
  ],

  tabs: [
    () => (
      <Tabs defaultValue="profile" className="w-full">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>
        <TabsContent value="profile" className="space-y-3 pt-2">
          <Input placeholder="Display name" />
        </TabsContent>
        <TabsContent value="security" className="space-y-3 pt-2">
          <Input type="password" placeholder="New password" />
        </TabsContent>
      </Tabs>
    ),
    () => (
      <Tabs defaultValue="preview" className="w-full">
        <TabsList>
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
        </TabsList>
        <TabsContent value="preview" className="pt-2">
          <div className="rounded-lg bg-muted p-4 text-center text-sm">Preview Content</div>
        </TabsContent>
        <TabsContent value="code" className="pt-2">
          <div className="rounded-lg bg-muted p-4 font-mono text-xs">{"<div>Code here</div>"}</div>
        </TabsContent>
      </Tabs>
    ),
    () => {
      const [tab, setTab] = useState("overview")
      return (
        <div className="w-full">
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="details">Details</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="pt-2 text-sm">
              Overview content
            </TabsContent>
            <TabsContent value="details" className="pt-2 text-sm">
              Details content
            </TabsContent>
          </Tabs>
          <Button size="sm" variant="outline" onClick={() => setTab("details")} className="mt-2">
            Go to Details
          </Button>
        </div>
      )
    },
  ],

  textarea: [
    () => (
      <div className="space-y-2">
        <Label htmlFor="msg">Message</Label>
        <Textarea id="msg" placeholder="Write your message..." className="min-h-20" />
      </div>
    ),
    () => (
      <Textarea placeholder="Describe your product in detail..." className="min-h-24 resize-y" />
    ),
    () => (
      <Textarea placeholder="// Paste your code here..." className="min-h-24 font-mono text-xs" />
    ),
  ],

  tooltip: [
    () => (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon">
              <Search className="size-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Search</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    ),
    () => (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="inline-block max-w-32 truncate text-sm">
              Very long product name that gets truncated
            </span>
          </TooltipTrigger>
          <TooltipContent>
            <p>Very long product name that gets truncated</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    ),
    () => (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline" size="sm">
              Save
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Save (Ctrl+S)</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    ),
  ],
}
